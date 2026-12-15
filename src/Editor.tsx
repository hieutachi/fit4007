import { useEffect, useRef, useState } from 'react'
import { Braces, Copy, Download, Maximize2, Minimize2, Play, RotateCcw, Square, Terminal, TestTube2 } from 'lucide-react'
import type { Week } from './course'
import { get, put } from './course'
import './Editor.css'

type Props = {w: Week, i: number, tab: number, setTab: (t: number) => void}
type Result = {code: string, input: string, test: boolean, out: string, err: string}
const limit = 16384
const clip = (text: string) => text.length <= limit ? text : text.slice(0, limit) + '\n… Đã cắt bớt đầu ra.'
const normalize = (text: string) => text.replace(/\r\n?/g, '\n').replace(/\n$/, '')

function compare(out: string, expected: string) {
  const actual = normalize(out).split('\n')
  const goal = normalize(expected).split('\n')
  const quote = (value?: string) => value === undefined ? '(thiếu dòng)' : JSON.stringify(value.slice(0, 100))
  for (let k = 0; k < Math.max(actual.length, goal.length); k++) {
    if (actual[k] !== goal[k]) return `Chưa đạt ở dòng đầu ra ${k+1}: cần ${quote(goal[k])}, nhận ${quote(actual[k])}.`
  }
  return ''
}

function explain(err: string) {
  const line = err.match(/Main\.java:(\d+)/)?.[1]
  const prefix = line ? `Dòng ${line}: ` : ''
  if (/';' expected/.test(err)) return prefix + 'Kiểm tra dấu ; cuối câu lệnh.'
  if (/cannot find symbol/i.test(err)) return prefix + 'Không tìm thấy tên này. Kiểm tra chữ hoa, chữ thường, khai báo và import.'
  if (/incompatible types/i.test(err)) return prefix + 'Kiểu dữ liệu chưa khớp. Đối chiếu giá trị với kiểu đã khai báo.'
  if (/reached end|expected|illegal start/i.test(err)) return prefix + 'Kiểm tra dấu ngoặc và cú pháp của câu lệnh ngay trước vị trí báo lỗi.'
  if (/NullPointerException/.test(err)) return 'Biến đang là null. Kiểm tra trước khi truy cập đối tượng.'
  if (/failed to fetch|WebAssembly|importScripts/i.test(err)) return 'Kiểm tra kết nối và thử trình duyệt mới hỗ trợ WebAssembly. Em vẫn có thể tải mã để chạy trên JDK.'
  return prefix + (line ? 'Kiểm tra khai báo và cú pháp tại đây và dòng trước.' : 'Xem thông báo bên dưới. Nếu API không được hỗ trợ, hãy tải mã để thử trên JDK.')
}

export default function Editor({w,i,tab,setTab}: Props) {
  return <Session key={`${w.n}-${i}`} w={w} i={i} tab={tab} setTab={setTab}/>
}

function Session({w,i,tab,setTab}: Props) {
  const key = `draft-${w.n}-${i}`
  const sample = w.code[i].replace(/\r\n?/g, '\n')
  const [code, setCode] = useState(() => get(key) || sample)
  const [input, setInput] = useState('')
  const [status, setStatus] = useState('')
  const [notice, setNotice] = useState('')
  const [result, setResult] = useState<Result>()
  const [expanded, setExpanded] = useState(false)
  const worker = useRef<Worker | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const gutter = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  const expected = w.outputs[i]
  const stale = result && (result.code !== code || result.input !== input)
  const diff = result?.test && !result.err ? compare(result.out, expected) : ''
  const expandLabel = expanded ? 'Thu nhỏ' : 'Mở rộng'

  function dispose() {
    window.clearTimeout(timer.current)
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => dispose, [])
  useEffect(() => {
    if (!expanded) return
    function close(e: KeyboardEvent) { if (e.key === 'Escape') setExpanded(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [expanded])

  function edit(value: string) {
    setNotice('')
    setCode(value)
    put(key, value)
  }
  function restore() {
    if (code !== sample && !confirm('Thay bản nháp hiện tại bằng mã mẫu?')) return
    edit(sample)
    setInput('')
    area.current?.focus()
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setNotice('Đã sao chép mã.')
    } catch {
      area.current?.select()
      setNotice('Đã chọn mã. Dùng lệnh Sao chép của thiết bị.')
    }
  }
  function download() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([code], {type:'text/plain;charset=utf-8'}))
    link.download = 'Main.java'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
  function stop(message: string) {
    dispose()
    setStatus('')
    setNotice(message)
  }
  function run(test: boolean) {
    if (status || !code.trim()) return
    if (!expanded && window.matchMedia('(max-width: 850px)').matches) setTab(2)
    setNotice('')
    setResult(undefined)
    setStatus('Đang chuẩn bị Java…')
    const failed = () => stop('Không thể khởi động Java. Kiểm tra kết nối hoặc tải mã để chạy với JDK.')
    try {
      const job = worker.current ?? new Worker(new URL('runner.js', document.baseURI))
      worker.current = job
      timer.current = window.setTimeout(failed, 90000)
      job.onerror = job.onmessageerror = () => { if (worker.current === job) failed() }
      job.onmessage = ({data}) => {
        if (worker.current !== job) return
        if (data.status) {
          setStatus(data.status)
          if (data.status.includes('và chạy')) {
            window.clearTimeout(timer.current)
            timer.current = window.setTimeout(() => stop('Đã dừng sau 15 giây. Kiểm tra điều kiện kết thúc vòng lặp rồi chạy lại.'), 15000)
          }
          return
        }
        window.clearTimeout(timer.current)
        setStatus('')
        setResult({code, input, test, out:clip(data.out), err:clip(data.err)})
      }
      job.postMessage({code, input})
    } catch { failed() }
  }

  return <div className={`editor${expanded ? ' ed-wide' : ''}`} data-tab={tab}
    onKeyDown={event => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault()
        if (!event.repeat) run(false)
      }
    }}>
    <div className="ed-code">
      <div className="ed-tools">
        <strong><Braces/> Main.java</strong>
        <button title="Khôi phục" aria-label="Khôi phục" onClick={restore}><RotateCcw/></button>
        <button title="Sao chép" aria-label="Sao chép" onClick={copy}><Copy/></button>
        <button title="Tải Main.java" aria-label="Tải Main.java" onClick={download}><Download/></button>
        <button title={expandLabel} aria-label={expandLabel} aria-pressed={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? <Minimize2/> : <Maximize2/>}</button>
      </div>
      <div className="ed-source">
        <div aria-hidden="true" className="ed-gutter"><div ref={gutter}>{code.split('\n').map((_,j) => j+1).join('\n')}</div></div>
        <textarea ref={area} aria-label="Mã Java" spellCheck={false} autoComplete="off" autoCapitalize="off" autoCorrect="off" wrap="off"
          value={code} onChange={e => edit(e.target.value)} onScroll={e => {
            if (gutter.current) gutter.current.style.transform = `translateY(${-e.currentTarget.scrollTop}px)`
          }}/>
      </div>
      <details><summary>Đầu vào (stdin)</summary>
        <textarea aria-label="Đầu vào" rows={3} value={input} placeholder="Nhập dữ liệu cho System.in trước khi chạy" onChange={e => setInput(e.target.value)}/>
      </details>
    </div>
    <div className="ed-actions">
      {status ? <button className="ed-run" onClick={() => stop('Đã dừng. Có thể sửa mã và chạy lại.')}><Square fill="currentColor"/>Dừng</button> :
        <button className="ed-run" disabled={!code.trim()} title="Ctrl hoặc Command + Enter" onClick={() => run(false)}><Play fill="currentColor"/>Chạy</button>}
      <button disabled={!!status || !code.trim()} onClick={() => run(true)}><TestTube2/>Chạy test</button>
      <small>Ctrl / ⌘ + Enter</small>
    </div>
    <div role="status" className="ed-notice">{status || notice}</div>
    <div className="ed-results">
      <strong><Terminal/>Kết quả chạy {stale && <span className="ed-warn">Cũ · Cần chạy lại</span>}</strong>
      <div aria-live="polite">
        {!status && !result && !notice && <div className="ed-empty">Nhấn Chạy để xem đầu ra.</div>}
        {result && <>
          {result.test && <div className={result.err || diff ? 'ed-warn' : 'ed-pass'}>{result.err ? 'Chưa đạt: có thông báo trên stderr.' : diff || 'Đạt · Đầu ra khớp mẫu.'}</div>}
          {(result.out || !result.err) && <pre aria-label="stdout">{result.out || '(Không có đầu ra)'}</pre>}
          {result.err && <div className="ed-warn">{explain(result.err)}<pre aria-label="stderr">{result.err}</pre></div>}
        </>}
      </div>
      <details><summary>Đầu ra dự kiến{i === 2 ? ' sau khi sửa' : ' của mã mẫu'}</summary><pre>{expected}</pre></details>
    </div>
  </div>
}
