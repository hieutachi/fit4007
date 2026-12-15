import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const ids=new Set();let count=0
for(let n=1;n<=11;n++){
 const read=f=>readFileSync(`src/w${n}/${f}`,'utf8').replace(/^\uFEFF/,'');const w=JSON.parse(read('data.json'))
 for(const k of 'title outcome open recall recallAnswer caption simpler challenge independent criteria exit exitAnswer wrong fix'.split(' '))assert(w[k]?.trim(),`${n}.${k}`)
 for(const [k,m] of Object.entries({explain:1,diagram:3,order:2,goals:3,names:3,outputs:3,hints:3,errors:2,lab:1}))assert(w[k].length>=m&&w[k].every(x=>x.trim()),`${n}.${k}`)
 for(const i of [1,2,3]){assert(read(i+'.java').includes('public class Main'));ids.add(`${n}/${i}`)}
 assert(w.quiz.length>=5&&w.slides.length>=12&&w.sources.length>=2&&w.outputs[2]!==w.wrong)
 for(const s of w.sources)assert(new URL(s.url).protocol==='https:'&&s.title&&s.org&&s.date&&s.question)
 for(const q of w.quiz)assert(q.q&&q.choices[q.correct]&&q.choices.length===q.why.length&&q.why.every(Boolean))
 for(const s of w.slides)assert(s.q&&s.a&&s.note&&s.line>=0&&s.line<=read('1.java').split('\n').length)
 count+=w.slides.length
}
assert.equal(ids.size,33);console.log('11 weeks, 33 examples, slides:',count)
