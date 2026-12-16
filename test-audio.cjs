const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const fn=html.slice(html.indexOf('function makeWave'),html.indexOf('function silence()'))
const wave=new Function(fn+';return makeWave')()
for(const events of [[[69,0]],[[40,0],[47,.05],[52,.1]],Array.from({length:15},(_,i)=>[48+i,i*.32])]){
 const buf=wave(events),a=new Int16Array(buf,44)
 assert.equal(new DataView(buf).getUint32(40,true),a.length*2)
 assert.equal(a.reduce((max,x)=>Math.max(max,Math.abs(x)),0),28000)
 for(const [,t] of events)assert(a.slice(t*24000,t*24000+2000).some(x=>Math.abs(x)>1000))
 if(events.length===1){
 const power=f=>Math.abs(a.slice(0,12000).reduce((v,x,i)=>v+x*Math.sin(2*Math.PI*f*i/24000),0))
 assert(power(440)>30*power(400))
 }
}
console.log('PASS: 440 Hz, chord, scale, PCM levels, WAV lengths')
