const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const stub={setAttribute(){},classList:{toggle(){}},querySelectorAll:()=>[]}
const state={assert,Blob,URL,console,innerWidth:390,window:{addEventListener(){}},navigator:{},document:{querySelector:()=>stub,getElementById:()=>stub,body:stub},setInterval,clearInterval,Audio:class{currentTime=0;play(){this.running=true}pause(){this.running=false}}}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
;(async()=>{
tab=2;jamming=true;c=0;key=0;overlay=0;change()
assert.equal(firstSolo().map(p=>p.f).join(','),'3,5,7')
const events=strumEvents([-1,3,2,0,1,0])
assert.deepEqual(events.filter(e=>e[1]*2%1===0).map(e=>e[1]),[0,1,1.5,2.5,3,3.5])
for(const k of [0,2,3,5,6,7]){
 const group=events.filter(e=>Math.floor(2*e[1])===k)
 assert.equal(Math.sign(group.at(-1)[0]-group[0][0]),k%2?-1:1)
}
assert.equal((rhythmStrip().match(/id="stroke/g)||[]).length,8)
const buf=backingWave(shapes[0].a)
assert.equal(buf.byteLength,44+60*24000*2)
const pcm=new Int16Array(buf,44)
for(let i=0;i<60;i++){
 const chunk=pcm.slice(i*24000,(i+1)*24000)
 assert(chunk.some(v=>Math.abs(v)>300))
 if(i>=4)assert(chunk.every((v,j)=>v===pcm[(i-4)*24000+j]))
}
await strum();const a=backing.audio
assert(a.loop&&a.running&&soundEnabled)
assert.equal(jamBpm,60);assert(a.preservesPitch)
a.currentTime=10;setJamBpm(120);assert.equal(backing.elapsed,10);assert.equal(a.playbackRate,2)
a.currentTime=58;syncBacking(backing);assert.equal(backing.elapsed,34)
a.currentTime=2;syncBacking(backing);assert.equal(backing.elapsed,36)
setJamBpm(5);assert.equal(jamBpm,40)
a.currentTime=18;syncBacking(backing);assert.equal(backing.elapsed,60)
setJamBpm(190);assert.equal(jamBpm,160)
for(let bpm=40;bpm<=160;bpm+=5){
 setJamBpm(bpm);assert.equal(a.playbackRate,bpm/60);assert.equal(a.currentTime,18);assert(a.running)
}
hit(1,3);assert(a.running)
await strum();assert(!a.running&&!backing)
await strum();toggleSound(stub);assert(!backing&&!soundEnabled)
await strum();go(0);assert(!backing)
tab=2;jamming=true
for(key=0;key<12;key++)for(c=0;c<12;c++)for(overlay of choices[c])for(start of [0,6,12]){
 const r=firstSolo()
 assert.equal(r.length,3)
 assert.equal(r[0].n,key)
 assert(notes().includes(r[2].n))
 assert(r.every(p=>p.f>start&&p.f<=start+12&&layerNotes().includes(p.n)&&(strings[p.i]+p.f)%12===p.n))
 assert(!notes().includes(r[1].n))
}
console.log('PASS 60 s audio, loop and note independence, stop/mute, 3-note guides')
})()
`,{...state,stub}).catch(e=>{console.error(e);process.exit(1)})
