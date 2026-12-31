import {SAMPLES} from '../core/samples'
import {analyze} from '../core/analyze'
export function Tests({onBack,onOpen}:{onBack:()=>void,onOpen:(text:string)=>void,canRun:boolean}){
 return <main className="hero"><h1>Example checks</h1><p>These fictional messages use saved evidence pointers. The verdict below is computed locally. Select a message to test it yourself. These examples do not measure live AI accuracy.</p>
 {SAMPLES.map(s=><article className="card" key={s.id}><h2>{s.label}</h2><p>{s.text}</p><strong>{analyze({...s,mode:'sample'}).verdict.headline}</strong> <button className="ghost" onClick={()=>onOpen(s.text)}>Try this message</button></article>)}
 <button className="primary" onClick={onBack}>Return</button></main>
}
