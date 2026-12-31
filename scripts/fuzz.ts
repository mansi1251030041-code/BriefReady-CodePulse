import {analyze} from '../src/core/analyze'
import {localPointers} from '../src/core/localPointer'
const words=['website','ASAP','?','launch','form','5 pages','not','maybe','by','Jan','⚠','आहे','quickly','modern','do not','logo','if','app','20','schedule']
let seed=1024
for(let n=0;n<200;n++){
 const text=Array.from({length:n%42+1},()=>words[(seed=seed*16807%2147483647)%words.length]).join(' ')
 const result=analyze({text,pointers:localPointers(text),mode:'rules'})
 if(result.text!==text) throw Error('Source changed on generated input '+n)
}
console.log('200 generated inputs completed without losing the source.')
