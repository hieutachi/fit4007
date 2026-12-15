import {useState} from 'react'
import {ArrowDown, ArrowUp, ExternalLink} from 'lucide-react'
import type {Week} from './course'
import {get, put} from './course'
import './Reading.css'

type Props = {w: Week, i: number}
const review = [
  [2,4,5,6,3], [5,1,5,7,4], [5,4,1,6,2], [2,4,3,5,6], [5,4,5,6,7],
  [3,3,5,6,4], [3,2,3,6,7], [1,4,7,6,8], [3,1,4,5,5], [1,3,5,4,7], [2,5,2,6,3]
]

function Prediction({w,i}:Props){
  const key = `predict-${w.n}-${i}`
  const [value,setValue] = useState(()=>get(key))
  function change(v:string){ setValue(v); put(key,v) }
  return <div className="rd-predict">
    <strong>Dự đoán trước khi chạy · Ví dụ {i+1}</strong>
    {w.n===4 && i===0 ? <><p>{w.explain[0]}</p>
      {w.quiz[0].choices.map(x=><button type="button" className="rd-choice" key={x} aria-pressed={value===x} onClick={()=>change(x)}>{x}</button>)}
    </> : <label>{w.names[i]}
      <textarea rows={2} maxLength={600} placeholder={i===2?'Lỗi sẽ xuất hiện ở đâu? Vì sao?':'Chương trình sẽ in gì? Vì sao?'} value={value} onChange={e=>change(e.target.value)}/>
    </label>}
    <small>Chạy mã rồi đối chiếu với dự đoán của em.</small>
    {i===2 && <details><summary>Phân tích cách sửa</summary><p>{w.fix}</p></details>}
  </div>
}

function References(){
  const [two,setTwo] = useState(false)
  const [step,setStep] = useState(0)
  return <div className="rd-refs">
    {['b = a;', 'b = new BookCopy();'].map((line,k)=><button type="button" aria-pressed={two===!!k} key={line} onClick={()=>setTwo(!!k)}><code>{line}</code></button>)}
    <svg viewBox="0 0 290 138" aria-hidden="true" textAnchor="middle">
      <defs><marker id="rd-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#5545dc" d="M0 0L10 5L0 10Z"/></marker></defs>
      {['a','b'].map((x,k)=><g key={x} transform={`translate(0 ${k*68})`}>
        <circle cx="24" cy="35" r="17" fill="#5545dc"/><text x="24" y="40" fill="white">{x}</text>
        <path d={`M44 35 L108 ${two?35:k?13:57}`} markerEnd="url(#rd-head)" stroke="#5545dc" strokeWidth="2"/>
      </g>)}
      {(two?[1,2]:[1]).map(n=><g key={n} transform={`translate(112 ${two?5+(n-1)*68:39})`}>
        <rect width="174" height="60" rx="8" fill="#fff" stroke="#5545dc"/>
        <text x="87" y="23" fontWeight="bold">BookCopy số {n}</text>
        <text x="87" y="45" fontFamily="monospace">borrowed = {String(step>=n)}</text>
      </g>)}
    </svg>
    {['Ban đầu','a.borrow()','b.borrow()'].map((s,k)=><button type="button" key={s} aria-pressed={step===k} onClick={()=>setStep(k)}>{s}</button>)}
    <p role="status">{two?'a trỏ tới số 1, b trỏ tới số 2.':'a và b cùng trỏ tới số 1.'} {step===0?'Chưa có lượt mượn.':step===1?'a trả true. Bản số 1 đã được mượn.':two?'b trả true. Cả hai bản đều đã được mượn.':'b trả false. Bản số 1 vẫn đang được mượn.'}</p>
  </div>
}

function Diagram({w}:{w:Week}){
  return <figure>
    <strong>Sơ đồ minh họa · Không phải kết quả chạy</strong>
    {w.n===4 && <References/>}
    <div className="rd-flow">{w.diagram.map((s,k)=><div key={k}>
      {k>0 && <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M1 10H18M12 4L18 10L12 16" stroke="currentColor" strokeWidth="2" fill="none"/></svg>}
      <span>{s}</span></div>)}</div>
    <figcaption>{w.caption}</figcaption>
  </figure>
}

function Ordering({w}:{w:Week}){
  const [rows,setRows] = useState(()=>w.order.map((_,k)=>k).reverse())
  const [message,setMessage] = useState('')
  function move(from:number,to:number){
    if(to<0 || to>=rows.length) return
    const next=rows.slice()
    next.splice(to,0,...next.splice(from,1))
    setRows(next)
    setMessage(`Đã chuyển bước ${from+1} đến vị trí ${to+1}.`)
  }
  function check(){
    const error = rows.findIndex((id,k)=>id!==k)
    setMessage(error<0 ? 'Đúng thứ tự. Chạy ví dụ Java để kiểm chứng luồng vừa xếp.' : `Chưa khớp ở bước ${error+1}. Tìm thao tác phải xảy ra trước “${w.order[rows[error]]}”.`)
  }
  return <div className="rd-order">
    <h2>{w.n===11?'UML · Xếp thông điệp lượt đầu':w.n===10?'UML · Xếp luồng mượn thành công':'Xếp thứ tự xử lý'}</h2>
    <p>Dùng nút lên, xuống hoặc phím ↑ ↓ khi nút có tiêu điểm. Đối chiếu từng bước với mã Java.</p>
    <ol>{rows.map((id,k)=><li key={id}><span>{w.order[id]}</span>
      {[-1,1].map(d=><button type="button" key={d} aria-label={`Chuyển bước ${k+1} ${d<0?'lên':'xuống'}`} aria-disabled={k+d<0||k+d>=rows.length} onClick={()=>move(k,k+d)} onKeyDown={e=>{
        if(e.key==='ArrowUp'||e.key==='ArrowDown'){ e.preventDefault();move(k,k+(e.key==='ArrowUp'?-1:1)) }
      }}>{d<0?<ArrowUp size={17}/>:<ArrowDown size={17}/>}</button>)}
    </li>)}</ol>
    <button type="button" className="rd-check" onClick={check}>Kiểm tra thứ tự</button>
    <p role="status">{message}</p>
    {w.n>=10 && <details><summary>Kiểm chứng bằng ví dụ 1</summary><pre>{w.code[0]}</pre>
      <p>{w.n===11?'Đổi thứ tự gọi hai quầy, rồi chạy lại. Quầy nào nhận được OK? Vẽ lại mũi tên trả về khi bản sách đã được mượn.':'Chạy với thẻ hợp lệ rồi thử khóa thẻ. Đặt một lệnh in ngay trước khi ghi mượn: nhánh bị từ chối có đi qua đó không?'}</p></details>}
  </div>
}

function Quiz({w,i}:Props){
  const key=`quiz-${w.n}-${i}`
  const [answer,setAnswer]=useState(()=>get(key))
  const q=w.quiz[i]
  const selected=q.choices.findIndex((_,k)=>String(k)===answer)
  const correct=selected===q.correct
  return <fieldset className="rd-question">
    <legend>{i+1}. {q.q}</legend>
    {q.choices.map((x,k)=><button type="button" className="rd-choice" key={k} aria-pressed={selected===k} onClick={()=>{put(key,String(k));setAnswer(String(k))}}><b>{String.fromCharCode(65+k)}</b><span>{x}</span></button>)}
    <div role="status">{selected>=0 && <p><strong>{correct?'Đúng.':'Chưa đúng.'}</strong> {q.why[selected]} {!correct && <>Chọn lại hoặc <button type="button" className="rd-review" onClick={()=>{
      const target=document.getElementById(`rd-${w.n}-${review[w.n-1][i]}`)
      target?.focus({preventScroll:true});target?.scrollIntoView({block:'center'})
    }}>đọc lại đoạn liên quan</button>.</>}</p>}</div>
    {correct && <details><summary>Giải thích từng phương án</summary>{q.why.map((why,k)=><p key={k}><strong>{String.fromCharCode(65+k)}.</strong> {why}</p>)}</details>}
  </fieldset>
}

export default function Reading({w,i}:Props){
  return <div className="rd" key={w.n}>
    <p className="rd-open">{w.open}</p>
    <p><strong>Nhớ lại:</strong> {w.recall}</p>
    <details><summary>Đối chiếu câu trả lời</summary><p>{w.recallAnswer}</p></details>
    <details><summary>Sau bài này, em có thể…</summary><ul>{w.goals.map(g=><li key={g}>{g}</li>)}</ul><small>{w.lo}</small></details>
    <Prediction key={i} w={w} i={i}/>
    <h2>Lần theo chương trình</h2>
    {w.explain.map((p,k)=><div key={k}>
      {!(w.n===4&&i===0&&k===0) && <p id={`rd-${w.n}-${k}`} tabIndex={-1}>{p}</p>}
      {k===2 && <Diagram w={w}/>}
    </div>)}
    <details><summary>Em chưa hiểu</summary><p>{w.simpler}</p>{w.errors.map(e=><p key={e}>{e}</p>)}</details>
    <details><summary>Đọc sâu · Tài liệu bổ sung</summary>{w.sources.map(s=><p key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title} <ExternalLink size={14}/></a><br/>{s.question}<small>{s.org} · {s.date}</small></p>)}</details>
    <Ordering w={w}/>
    <h2>Thực hành có hướng dẫn</h2>
    <ol>{w.lab.map(s=><li key={s}>{s}</li>)}</ol>
    {w.hints.map((s,k)=><details key={k}><summary>{['Gợi ý 1 · Hướng suy nghĩ','Gợi ý 2 · Khung mã','Gợi ý 3 · Lời giải và phân tích'][k]}</summary><p>{s}</p></details>)}
    <h2>Bài tự làm</h2><p>{w.independent}</p>
    <details><summary>Thử thách</summary><p>{w.challenge}</p></details>
    <p><strong>Tiêu chí đạt:</strong> {w.criteria}</p>
    <h2>Tự kiểm tra</h2><small>Chỉ để luyện tập, không tính điểm học phần.</small>
    {w.quiz.map((_,k)=><Quiz key={k} w={w} i={k}/>)}
    <h2>Câu hỏi cuối buổi</h2><p>{w.exit}</p>
    <details><summary>Đối chiếu và tự đánh giá</summary><p>{w.exitAnswer}</p><p>Nếu chưa giải thích được, hãy chạy lại ví dụ và ghi vào nhật ký dòng khiến em đổi dự đoán.</p></details>
  </div>
}
