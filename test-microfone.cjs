const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const html=fs.readFileSync('docs/index.html','utf8')
const engine=html.slice(html.indexOf('function scaleInput'),html.indexOf('let listening='))
const ctx={atob,names:'C C# D Eb E F F# G Ab A Bb B'.split(' '),AudioWorkletProcessor:class{constructor(){this.port={}}},registerProcessor:(id,C)=>ctx.C=C}
vm.runInNewContext(fs.readFileSync('docs/acoustic.js','utf8')+'\nconst decoded=new Map();\n'+html.slice(html.indexOf('function pickSample'),html.indexOf('\n}',html.indexOf('function pickSample'))+2)+'\n'+engine+'\nscaleInput();this.keys=Object.keys(guitarBank).map(Number)',ctx)
function read(rate,seconds,fn){
 ctx.sampleRate=rate
 const events=[],reader=new ctx.C()
 reader.port.postMessage=e=>events.push(e)
 for(let k=0;k<rate*seconds;k+=128){
  ctx.currentTime=k/rate
  reader.process([[Float32Array.from({length:128},(_,i)=>fn((k+i)/rate))]])
 }
 return events
}
for(const rate of [44100,48000]){
 let times=[],wrong=[]
 for(let m=40;m<=88;m++){
  const f=440*2**((m-69)/12)
  const e=read(rate,.2,t=>.1*Math.sin(t*f*2*Math.PI)+.05*Math.sin(t*f*4*Math.PI))
  if(e[0]?.m!==m)wrong.push([m,e[0]?.m])
  else times.push(e[0].detected)
 }
 console.log(rate,'synthetic',times.length,'bad',wrong,'first block ms',1000*Math.max(...times))
 assert.equal(wrong.length,0)
 const fail=[]
 for(const m of ctx.keys){
  const [wave,ratio]=ctx.pickSample(m)
  const e=read(rate,.3,t=>wave[Math.floor(t*24000*ratio)]||0)
  if(e[0]?.m!==m)fail.push([m,e.map(x=>x.m)])
 }
 assert.equal(fail.length,0) // Includes low A, once heard an octave above.
 console.log('guitar first detections',ctx.keys.length-fail.length,'/',ctx.keys.length,fail)
 assert.equal(read(rate,.3,()=>0).length,0)
 const notes=[48,50,52,53,55,57,59,60,59,57,55,53,52,50,48]
 for(const bpm of [60,100,200]){
  const s={path:notes.map(m=>({m})),period:60/bpm,zero:0,hits:new Set(),good:0}
  const waves=notes.map(m=>ctx.pickSample(m))
  const events=read(rate,notes.length*s.period,t=>{
   const i=Math.floor(t/s.period)
   if(!waves[i])return 0
   const [w,r]=waves[i]
   return w[Math.floor((t-i*s.period)*24000*r)]||0
  })
  for(const e of events)ctx.ratePluck(s,e.m,e.t)
  console.log('scale',bpm,s.hits.size,s.good)
  assert.equal(s.good,15)
 }
}
const s={path:[{m:52},{m:53}],period:1,zero:4,hits:new Set(),good:0}
for(const [m,t] of [[52,2],[64,4],[52,4.01],[52,4.02],[53,5.2]])ctx.ratePluck(s,m,t)
assert.equal(s.hits.size,2);assert.equal(s.good,1)

const guitar=m=>{const [w,r]=ctx.pickSample(m);return t=>t<0?0:w[Math.floor(t*24000*r)]||0}
// Low strings: a strong second harmonic must not move the note an octave up, wherever the note starts.
for(let m=40;m<=52;m++)for(let k=0;k<4;k++){
 const g=guitar(m),e=read(48000,.5,t=>g(t-.1-k*.0015))
 assert.deepEqual(e.map(x=>x.m),[m]);assert(Math.abs(e[0].t-.1-k*.0015)<.02);assert(e[0].detected<.2)
}
// One long note counts once. The same note plucked again counts again.
for(const m of [40,45,52,57,64,71]){
 const g=guitar(m)
 assert.equal(read(48000,1.2,t=>g(t-.1)).length,1)
 assert.deepEqual(read(48000,1.2,t=>g(t-.1)*(t<.6?1:.25)+g(t-.6)).map(x=>x.m),[m,m])
}
// Wrong octave and wrong note never score. Delays are kept for the rhythm adjustment.
const o={path:[{m:45,n:'A'},{m:47,n:'B'}],period:1,zero:0,hits:new Set(),good:0,late:[]}
assert.match(ctx.ratePluck(o,57,0),/oitava diferente/);assert.match(ctx.ratePluck(o,46,0),/tente A2/);assert.equal(o.hits.size,0)
assert.match(ctx.ratePluck(o,45,.05),/No tempo/);assert.match(ctx.ratePluck(o,47,1.3),/atrasou/)
assert.deepEqual([...o.late],[50,300]);assert.equal(o.good,1)
// Audio stays on the device: nothing is recorded or sent, and the microphone is always released.
const ui=html.slice(html.indexOf('let listening='),html.indexOf('function pathTools'))
assert(!/fetch\(|XMLHttpRequest|WebSocket|sendBeacon|MediaRecorder/.test(engine+ui))
assert(/track\.stop\(\)/.test(ui)&&/visibilitychange/.test(ui)&&/pagehide/.test(ui)&&/NotAllowedError/.test(ui))
// Beginner: only the right note moves on. Rounds repeat without playing the shared note twice.
const w={path:[45,47,48,47,45].map(m=>({m,n:''})),at:0,right:0,laps:0}
assert.equal([47,57,45,45,48,47,48,47,45,47].map(m=>ctx.followPluck(w,m)).join(),'wrong,octave,right,ringing,wrong,right,right,right,right,right')
assert.equal(w.laps,1);assert.equal(w.at,2);assert.equal(w.right,6)
// Advanced: the previous note still ringing is not a mistake.
const z={path:[{m:45,n:'A'},{m:47,n:'B'}],period:1,zero:0,hits:new Set(),good:0}
ctx.ratePluck(z,45,0);assert.equal(ctx.ratePluck(z,45,.7),undefined);assert.match(ctx.ratePluck(z,46,.8),/tente/)
console.log('microphone practice ok')
