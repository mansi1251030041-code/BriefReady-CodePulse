import {useRef,useState,useContext,createContext} from 'react'
import {Paperclip,Languages} from 'lucide-react'
import {textForAI} from '../core/sent'
export const Private=createContext(true)
const scripts:Record<string,RegExp>={Gujarati:/[\u0a80-\u0aff]/,Tamil:/[\u0b80-\u0bff]/,Telugu:/[\u0c00-\u0c7f]/,Bengali:/[\u0980-\u09ff]/,Kannada:/[\u0c80-\u0cff]/,Malayalam:/[\u0d00-\u0d7f]/,Punjabi:/[\u0a00-\u0a7f]/,Marathi:/आहे|पाहिजे|मला/,Hindi:/[\u0900-\u097f]/,Hinglish:/\b(chahiye|jaldi|nahi|mujhe)\b/i,English:/[a-z]/i}
export function detect(text:string){return Object.keys(scripts).find(k=>scripts[k].test(text))||'Auto-detect'}
async function assist(task:string,text:string,language:string,audio?:string,mime?:string){
 const r=await fetch('/api/point',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task,text,language,audio,mime}),signal:AbortSignal.timeout(26000)})
 if(!r.ok)throw Error('AI unavailable. Check the server key or try again.')
 return String((await r.json()).result||'')
}
async function extract(f:File,local:boolean,language:string){
 if(f.size>10*1024*1024)throw Error('Choose a file under 10 MB.')
 if(/\.txt$/i.test(f.name))return f.text()
 if(/\.docx$/i.test(f.name))return (await (await import('mammoth')).extractRawText({arrayBuffer:await f.arrayBuffer()})).value
 if(/\.pdf$/i.test(f.name)){
 const pdf=await import('pdfjs-dist')
 pdf.GlobalWorkerOptions.workerSrc=(await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
 const doc=await pdf.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise
 let out=''
 try{if(doc.numPages>40) throw Error('Choose a PDF with 40 pages or fewer.')
 for(let i=1;i<=doc.numPages;i++)out+=(await (await doc.getPage(i)).getTextContent()).items.map(x=>'str' in x?x.str:'').join(' ')+'\n'
 return out}finally{await doc.destroy()}
 }
 if(/\.(png|jpe?g|webp)$/i.test(f.name)){
 if(!confirm('Download OCR language files from a CDN? The image stays in this browser.'))return ''
 const worker=await (await import('tesseract.js')).createWorker(({Hindi:'hin',Marathi:'mar',Tamil:'tam',Gujarati:'guj'} as Record<string,string>)[language]||'eng')
 try{return (await worker.recognize(f)).data.text}finally{await worker.terminate()}
 }
 if(!/\.(mp3|wav|m4a|ogg)$/i.test(f.name))throw Error('Unsupported file type.')
 if(local)throw Error('Audio requires AI mode. Switch off Private mode first.')
 if(f.size>3000000)throw Error('Select audio under 3 MB.')
 if(!confirm('Send this complete audio file to Gemini for transcription? Audio cannot be masked.'))return ''
 const data=await new Promise<string>((resolve,reject)=>{let reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=reject;reader.readAsDataURL(f)})
 return assist('audio','Transcribe',language,data,/\.m4a$/i.test(f.name)?'audio/mp4':f.type)
}
export function ImportBox({value,set,hidden=[]}:{value:string,set:(text:string)=>void,hidden?:{start:number,end:number}[]}){
 const local=useContext(Private),file=useRef<HTMLInputElement>(null)
 const [lang,L]=useState(''),[msg,M]=useState(''),[preview,P]=useState(''),[busy,B]=useState(false)
 const run=async(fn:()=>Promise<string>)=>{B(true);M('Reading…');P('');try{let result=(await fn()).trim();P(result);M(result?'Check the text before inserting it.':'No text extracted. For scans, use an image.')}catch(e){M(e instanceof Error?e.message:'Could not read this input.')}finally{B(false)}}
 const load=(f?:File)=>{if(f&&!busy)void run(()=>extract(f,local,lang||'Auto'))}
 return <div className="imports" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();load(e.dataTransfer.files[0])}}>
 <input hidden ref={file} type="file" accept=".pdf,.txt,.docx,.png,.jpg,.jpeg,.webp,.wav,.mp3,.m4a,.ogg" onChange={e=>{load(e.target.files?.[0]);e.target.value=''}}/>
 <button type="button" disabled={busy} onClick={()=>file.current?.click()}><Paperclip size={16}/> Upload</button>
 <Languages size={17}/><select aria-label="Input language" value={lang} onChange={e=>L(e.target.value)}><option value="">{value?'Detected · '+detect(value):'Auto-detect'}</option>{Object.keys(scripts).map(k=><option key={k}>{k}</option>)}</select>
 {!local&&value&&<button type="button" disabled={busy} onClick={()=>{const masked=textForAI(value,hidden);if(confirm('Send this text to Gemini for an English working translation? Check names and sensitive details.\n'+masked))void run(()=>assist('translate',masked,lang||detect(value)))}}>Translate to English</button>}
 <small role="status">{msg||'Drop a document, screenshot or audio here'}</small>
 {preview&&<div className="preview"><textarea aria-label="Review extracted text" value={preview} onChange={e=>P(e.target.value)}/><button onClick={()=>{set(preview);P('');M('')}}>Use as input</button> <button onClick={()=>{set([value,preview].filter(Boolean).join('\n'));P('');M('')}}>Append</button> <button onClick={()=>{P('');M('')}}>Discard</button></div>}
 </div>
}
