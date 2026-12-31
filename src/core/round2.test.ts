import {it,expect} from 'vitest'
import {analyze} from './analyze'
import {localPointers} from './localPointer'
import {SAMPLES} from './samples'
import {checklistRows} from './output'
const event=SAMPLES.find(s=>s.id==='event')!
for(const mode of ['rules','sample'] as const)it('separates launch and handoff in '+mode,()=>{
 const a=analyze({text:event.text,mode,pointers:mode==='sample'?event.pointers:localPointers(event.text)})
 expect(a.decisions.find(d=>d.id==='deadline')?.status).toBe('unclear')
 expect(a.questions[0].text).toMatch(/15 Jan.*20 Jan/)
 expect(a.questions[1].text).toContain('fields')
 expect(checklistRows(a).some(r=>r.group==='limit'&&/payment/.test(r.text))).toBe(true)
})
it('flags competing launches',()=>{
 const text='Build a website. Launch by 20 Jan. Launch by 25 Jan.'
 expect(analyze({text,pointers:localPointers(text),mode:'rules'}).decisions.find(d=>d.id==='deadline')?.conflict).toBeTruthy()
})
