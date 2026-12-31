import {Check, CircleHelp, Clock3} from 'lucide-react'

export function Mark(){
 return <svg width="35" height="35" viewBox="0 0 40 40" aria-hidden="true">
 <rect width="40" height="40" rx="12" fill="#6345ed"/>
 <path d="M10 11h15l5 5v14H10z" fill="#c3afff" transform="rotate(-12 20 20)"/>
 <path d="M12 9h12l5 5v16H12Z" fill="white"/><path d="M24 9v6h5" fill="#ab97ff"/>
 <path d="m16 21 3 3 6-7" stroke="#6140de" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
export function Paper(){
 return <div className="paperScene" aria-hidden="true">
 <svg viewBox="0 0 400 215" fill="none">
 <defs>
 <linearGradient id="slip" x2=".8" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#ede8ff"/></linearGradient>
 <linearGradient id="fold" x2=".7" y2="1"><stop stopColor="#a68cff"/><stop offset="1" stopColor="#623bea"/></linearGradient>
 </defs>
 <ellipse cx="208" cy="112" rx="186" ry="58" transform="rotate(-19 208 112)" stroke="#a898e7" strokeDasharray="4 6"/>
 <g transform="translate(130 27) rotate(12 70 81)">
 <rect x="8" y="7" width="140" height="164" rx="12" fill="#a891fe"/>
 <rect x="3" y="3" width="140" height="164" rx="12" fill="#d3caff"/>
 <path d="M0 12Q0 0 12 0H102L140 38V152Q140 164 128 164H12Q0 164 0 152Z" fill="url(#slip)" stroke="#d4c9ff"/>
 <path d="M102 0v27q0 11 11 11h27" fill="url(#fold)"/>
 <g strokeLinecap="round" strokeWidth="6"><path d="M20 27h51" stroke="#6951de"/><path d="M20 40h33M45 68h69M45 99h50M45 130h62" stroke="#ccc2f1"/></g>
 {[62,93,124].map((y,i)=><g key={y}><rect x="18" y={y} width="14" height="14" rx="4" fill={i===2?'#dcd4f9':'#7451e9'}/>{i<2&&<path d={`M21 ${y+7}l3 3 5-6`} stroke="white" strokeWidth="2"/>}</g>)}
 </g>
 <path fill="#805cf5" d="M98 18q2 16 16 18-14 1-16 16-2-15-16-16 14-2 16-18ZM316 128q2 10 12 12-10 2-12 12-2-10-12-12 10-2 12-12Z"/>
 </svg>
 <span><Check/> Confirmed</span><span><CircleHelp/> Unclear</span><span><Clock3/> Missing</span></div>
}
