import { useEffect, useState } from 'react'
import type { Week } from './course'
import './Teach.css'

const prerequisites = [
  'Đọc một bảng dữ liệu theo hàng, phân biệt đúng và sai. Không yêu cầu biết Java.',
  'Duyệt mảng và dùng if để kiểm tra số lượng trước khi trừ.',
  'Phân biệt dữ liệu với thao tác làm thay đổi dữ liệu.',
  'Vẽ biến tham chiếu sau phép gán và phân biệt hai lần new.',
  'Đọc constructor, phạm vi private và quan hệ chứa giữa hai lớp.',
  'Nhận diện quan hệ kế thừa và chữ ký phương thức ghi đè.',
  'Phân biệt kiểu khai báo và kiểu thực, đọc vòng lặp qua mảng.',
  'Tra cứu bằng khóa và nhận diện trường hợp không tìm thấy.',
  'Lần theo throw, throws và catch khi một thao tác thất bại.',
  'Đọc điều kiện từ chối và kiểm tra trạng thái sau giao dịch.',
  'Mô tả tác nhân, luồng chính và nhánh từ chối của một ca sử dụng.'
]
const revisit = [
  'Đếm trên ba trạng thái false, true, false rồi trên mảng rỗng.',
  'Kho còn hai bản, nhận yêu cầu 3 rồi 2. Ai kiểm tra trước khi trừ?',
  'Tạo hai bản mã 21 và 22 rồi cho biến thứ ba trỏ lần lượt tới từng bản.',
  'Thêm c = b. Sau khi a mượn, cho c trả rồi b mượn. Vẽ lại các mũi tên.',
  'Thêm luận văn có mã LV7. Chọn lớp cha và giải thích phần nhãn cần ghi đè.',
  'Đổi đối tượng qua biến Item thành tạp chí. So sánh days() và label khi giữ nguyên kiểu biến.',
  'Quét C3, C3, Z với duy nhất C3 hợp lệ. Vẽ riêng nhật ký và tập mã đã nhận.',
  'Quét hai mã sai liên tiếp trước mã hợp lệ. Ghi số lượt còn lại sau từng lần.',
  'Đọc lại “Đất rừng” bằng UTF-8 và thử cặp số 9, 2 để phát hiện đảo trường.',
  'Thẻ hết hạn và bản đã bận. Nhánh nào được xét trước? Viết test kiểm tra thứ tự.',
  'Đổi thứ tự hai quầy nhận yêu cầu trên cùng một bản. Vẽ thông điệp và kết quả mới.'
]

function Plan({w}: {w: Week}) {
  const [minutes, setMinutes] = useState('')
  const duration = (units: number) => `${units.toLocaleString('vi-VN')} tiết` +
    (Number.isInteger(+minutes) && +minutes > 0 && +minutes <= 180 ? ` (${+(units * +minutes).toFixed(2)} phút)` : '')
  const at = (n: number) => <a href={`${w.url}/slide/${n}`}>Slide {n}</a>
  const lab = <a href={`${w.url}/lab/muon-sach/2`}>Playground</a>
  const lesson = <a href={w.url}>Bài học</a>
  const [first, second, third] = w.slides
  const demo = w.slides[6]
  const rows = [
    ...(w.n === 1 ? [[1, 'Giới thiệu', 'Thử sửa một giá trị rồi chạy lại. Phân biệt tự kiểm với đánh giá học phần: chuyên cần 10%, hai thuyết trình mỗi lần 15%, bài tập lớn 60%.', 'Mở bài, tìm nơi lưu nháp và nêu một đề tài muốn làm.', lesson, 'Mỗi cặp chỉ được cách tìm lại ví dụ và nói rõ quiz không tính điểm.'] as const] : []),
    [0.25, 'Nhớ lại', w.recall, 'Viết nhanh, so với bạn bên cạnh.', lesson, w.recallAnswer],
    [0.25, 'Dự đoán', `“${w.open}” ${first.note}`, 'Chọn cá nhân trước khi chạy. Giải thích lựa chọn cho một bạn có ý kiến khác.', at(1), first.a],
    [0.5, 'Chạy thử', `${second.q} ${second.note}`, `Ghi dự đoán, chạy “${w.names[0]}”, khoanh dòng đầu tiên khác dự đoán.`, lab, <>{second.a}<br/>Đầu ra mẫu: <samp>{w.outputs[0]}</samp></>],
    [0.5, 'Giải thích', `${third.q} ${third.note}`, 'Vẽ lại sơ đồ, nối mỗi thay đổi với dòng Java tương ứng.', at(3), <>{third.a} {w.caption}</>],
    [0.5, 'Biến đổi', `${demo.q} ${demo.note}`, w.lab[0], at(7), demo.a],
    [0.75, 'Thực hành', `Đối chiếu “${w.names[1]}” rồi sửa “${w.names[2]}”. Nếu nhóm bí, hỏi: ${w.hints[0]}`, <ol>{w.lab.map(step => <li key={step}>{step}</li>)}</ol>, lab, <>{w.fix}<br/>Sau sửa: <samp>{w.outputs[2]}</samp></>],
    [1, 'Tạo mới', 'Đổi bối cảnh. Em giữ lại quy tắc nào? Yêu cầu đổi bài cho bạn thử một ca biên.', w.independent, lesson, w.criteria],
    [0.25, 'Chốt bài', w.exit, 'Nộp một câu trả lời kèm lý do, không mở mã.', at(w.slides.length), w.exitAnswer]
  ] as const
  const total = rows.reduce((sum, row) => sum + row[0], 0)
  return <article className="ft-plan">
    <div className="ft-actions">{lesson}<a className="ft-primary" href={`${w.url}/slide/1`}>Trình chiếu</a><button onClick={() => window.print()}>In giáo án A4</button></div>
    <strong className="ft-tag">FIT4007 / GIÁO ÁN · TUẦN {w.n}</strong>
    <h1>{w.title}</h1>
    <p><b>Tiên quyết:</b> {prerequisites[w.n-1]}</p>
    <p><b>Chuẩn học phần liên quan (đề xuất):</b> {w.lo}</p>
    <h2>Sau bài này, em có thể…</h2>
    <ol>{w.goals.map(g => <li key={g}>{g}</li>)}</ol>
    <p className="ft-band"><b>Minh chứng đạt:</b> {w.criteria}</p>
    <p>Thời lượng đề xuất, chưa đối chiếu đề cương: trên lớp {duration(total)}, tự học {duration(4)}.</p>
    <label className="ft-config">Quy đổi phút/tiết (tuỳ chọn) <input type="number" min="1" max="180" value={minutes} onChange={e => setMinutes(e.target.value)}/></label>
    <h2>Trước giờ học · {duration(1)} tự học</h2>
    <p>Giảng viên chuẩn bị ba tệp mã riêng, phiếu dự đoán và bản in slide. Sinh viên đọc tình huống, viết dự đoán cho “{w.names[0]}” và ghi một điểm chưa chắc.</p>
    <ul>{w.sources.map(s => <li key={s.url}><a href={s.url}>{s.title}</a> · {s.org} — {s.question}</li>)}</ul>
    <h2>Trong giờ học · {duration(total)}</h2>
    <table><thead><tr><th>Hoạt động</th><th>Giảng viên</th><th>Sinh viên</th><th>Sản phẩm và cách kiểm tra</th></tr></thead>
      <tbody>{rows.map(([time,name,teacher,student,resource,check]) => <tr key={name}>
        <th scope="row">{name}<br/>{duration(time)}<br/>{resource}</th><td>{teacher}</td><td>{student}</td><td>{check}</td>
      </tr>)}</tbody>
    </table>
    {w.n === 9 && <p><b>Trong phần Tạo mới:</b> dành {duration(0.5)} cho báo cáo tiến độ bài tập lớn. Các nhóm ghép đôi, demo chức năng đã chạy, ghi một vướng mắc, người xử lý và ca thử cần bổ sung.</p>}
    <h2>Khi lớp cần hỗ trợ</h2>
    <ul>{w.errors.map(error => <li key={error}>{error}</li>)}</ul>
    <p><b>Nếu nhiều phiếu chưa đúng:</b> {w.simpler} Cho từng cặp lần theo {w.diagram.join(' → ')} rồi hỏi lại câu chốt.</p>
    <p><b>Nếu hoàn thành sớm:</b> {w.challenge}</p>
    <p><b>Mất mạng:</b> che đáp án trên bản in. Một bạn đóng vai máy, một bạn ghi dòng lệnh, dữ liệu trước/sau và đầu ra. Đổi vai khi sửa lỗi. So với mẫu sai <samp>{w.wrong}</samp>, rồi đối chiếu bản đúng trong bảng.</p>
    <h2>Sau giờ học · {duration(3)} tự học</h2>
    <ul><li>{duration(1.5)} — Hoàn thiện bài độc lập, lưu mã và hai ca thử có kết quả dự kiến lẫn thực tế.</li>
    <li>{duration(1)} — Giải thích một quyết định cho bạn, nhận góp ý và ghi nhật ký lỗi → nguyên nhân → sửa → kiểm tra lại.</li>
    <li>{duration(0.5)} — Sau một tuần, không mở lời giải: {revisit[w.n-1]} Nộp dự đoán và giải thích sau khi kiểm tra.</li></ul>
    <h2>Điểm dừng khi trình chiếu</h2>
    {w.slides.map((s,i) => <div className="ft-stop" key={i}>{at(i+1)} · <b>{s.q}</b><br/>{s.note}<br/><b>Dự kiến:</b> {s.a}</div>)}
  </article>
}

function Frame({w, n, shown}: {w: Week, n: number, shown: boolean}) {
  const {line,q,a} = w.slides[n-1]
  const lines = w.code[0].split(/\r?\n/)
  const start = Math.max(0, line - 3)
  const shared = w.n === 4 && n === 3
  return <section className="ft-frame">
    <div className="ft-folio"><span>FIT4007　/　Tuần {w.n}　·　{w.title}</span><b>{n} / {w.slides.length}</b></div>
    <div className="ft-main">
      <h1>{q}</h1>
      {line > 0 && <pre aria-label={`Ví dụ 1, chú ý dòng ${line}`}>{lines.slice(start,start+5).map((text,i) => {
        const k = start+i+1
        return <span key={k} className={k===line ? 'ft-line' : ''}><b>{k===line?'›':' '} {k}</b>{text}</span>
      })}</pre>}
      {shown && w.n===4 && n===6 && <table className="ft-trace"><thead><tr><th>Lượt</th><th>borrowed trước → sau</th><th>Kết quả</th></tr></thead><tbody><tr><td>An · a</td><td>false → true</td><td>{w.outputs[0].split('\n')[0]}</td></tr><tr><td>Bình · b</td><td>true → true</td><td>{w.outputs[0].split('\n')[1]}</td></tr></tbody></table>}
      {shown && shared && <svg role="img" aria-label={a} viewBox="0 0 600 65"><path d="M90 32H210l-12 -9m12 9-12 9 M510 32H390l12 -9m-12 9 12 9" stroke="currentColor" strokeWidth="2" fill="none"/><rect x="220" y="5" width="160" height="54" rx="6" fill="#e3f3ff"/><g textAnchor="middle" fill="currentColor" fontSize="21"><text x="65" y="39">a</text><text x="300" y="39">BookCopy #1</text><text x="535" y="39">b</text></g></svg>}
      {shown && w.n!==4 && n===1 && <div className="ft-flow" aria-label={w.caption}>{w.diagram.map((label,i) => <span key={i}>{label}</span>)}</div>}
    </div>
    <div className="ft-answer">{shown ? a : 'Dự đoán cá nhân · Em dựa vào đâu để kết luận?'}</div>
    <div className="ft-progress" style={{width:`${100*n/w.slides.length}%`}}/>
  </section>
}

function Deck({w, slide}: {w:Week, slide:number}) {
  const [answer,setAnswer] = useState(0)
  const [notes,setNotes] = useState(false)
  const [warning,setWarning] = useState('')
  const count = w.slides.length
  const shown = answer === slide
  const toggle = () => setAnswer(shown ? 0 : slide)
  const go = (n:number) => {
    if(n>=1 && n<=count) {
      setAnswer(0)
      location.hash = `${w.url}/slide/${n}`
    }
  }
  useEffect(() => {
    function key(e:KeyboardEvent) {
      if(e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented || e.target instanceof HTMLSelectElement) return
      switch(e.key) {
        case 'ArrowRight': case 'ArrowDown': go(slide+1); break
        case 'ArrowLeft': case 'ArrowUp': go(slide-1); break
        case ' ': if((e.target as Element)?.closest?.('button,a')) return; toggle(); break
        case 'Escape': if(notes) setNotes(false); else if(document.fullscreenElement) void document.exitFullscreen(); else location.hash=w.url; break
        default: return
      }
      e.preventDefault()
    }
    window.addEventListener('keydown',key)
    return () => window.removeEventListener('keydown',key)
  })
  async function fullscreen() {
    try {
      if(document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
      setWarning('')
    } catch { setWarning('Không bật được toàn màn hình. Thử phím F11 trên máy tính.') }
  }
  return <div className="ft-deck">
    <div className="ft-stage" aria-live="polite"><Frame w={w} n={slide} shown={shown}/></div>
    <div className="ft-actions">
      <a href={w.url}>Bài học</a>
      <button disabled={slide===1} onClick={() => go(slide-1)}>← Trước</button>
      <select aria-label="Chọn slide" value={slide} onChange={e => go(+e.target.value)}>{w.slides.map((_,i) => <option key={i} value={i+1}>{i+1} / {count}</option>)}</select>
      <button disabled={slide===count} onClick={() => go(slide+1)}>Tiếp →</button>
      <button className="ft-primary" aria-pressed={shown} onClick={toggle}>{shown?'Ẩn':'Hiện'} đáp án</button>
      <a href={`${w.url}/lab/muon-sach/${slide}`}>Mở Playground</a>
      <button aria-expanded={notes} onClick={() => setNotes(!notes)}>Ghi chú</button>
      <button onClick={fullscreen}>Toàn màn hình</button>
      <button onClick={() => window.print()}>In / PDF</button>
    </div>
    {warning && <div role="alert">{warning}</div>}
    {notes && <div className="ft-notes"><b>Ghi chú giảng viên · hiển thị trên màn hình này</b><br/>{w.slides[slide-1].note}</div>}
    <div className="ft-paper">{w.slides.map((_,i) => <Frame key={i} w={w} n={i+1} shown/>)}</div>
  </div>
}

export function Teach({w,slide}:{w:Week,slide:number}) {
  return slide === 0 ? <Plan w={w}/> : <Deck key={w.n} w={w} slide={w.slides[slide-1]?slide:1}/>
}
