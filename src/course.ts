import type sample from './w4/data.json'
export type Week=typeof sample & {n:number,url:string,code:string[],lo:string,chapter:number}
const files=import.meta.glob('./w*/*.java',{query:'?raw',import:'default',eager:true}) as Record<string,string>
const data=import.meta.glob('./w*/data.json',{import:'default',eager:true}) as Record<string,typeof sample>
export const pad=(n:number)=>String(n).padStart(2,'0')
export const weeks:Week[]=Array.from({length:11},(_,j)=>{const n=j+1;return {...data[`./w${n}/data.json`],n,url:`#/tuan/${pad(n)}`,chapter:[1,2,3,3,4,5,6,7,8,9,9][j],lo:'Chưa đối chiếu ánh xạ LO trong đề cương',code:[1,2,3].map(k=>files[`./w${n}/${k}.java`].trimEnd())}})
const key='fit4007-v1'
export let state:Record<string,string>={}
export let temporary=false
try{state=JSON.parse(localStorage.getItem(key)||'{}')}catch{temporary=true}
export const get=(k:string)=>state[k]??''
export function save(s:typeof state){state=s;try{localStorage.setItem(key,JSON.stringify(s))}catch{temporary=true}}
export function put(k:string,v:string){state[k]=v;save(state)}
