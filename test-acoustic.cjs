const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const dir=process.argv[2]||'docs'
const html=fs.readFileSync(dir+'/index.html','utf8')
const src=fs.readFileSync(dir+'/acoustic.js','utf8')+'\n'+html.split('<script>')[1].split('</script>')[0]
const stub={setAttribute(){},classList:{toggle(){}},querySelectorAll:()=>[]}
vm.runInNewContext(src+`
;(async()=>{
assert.equal(Object.keys(guitarBank).length,20)
assert.equal(decoded.size,0)
for(let root=0;root<12;root++)for(let kind=0;kind<chords.length;kind++){
 const v=Object.assign([],{root,kind})
 for(const speed of [40,80,160]){
  const group=humanStrums(v,speed,'blues')
  assert(group.every(e=>Number.isFinite(e[0])&&e[3]>0))
  const bass=group.filter(e=>e[6]===0)
  assert.equal(bass.length,32)
  bass.forEach(([m,t,g,d],k)=>{
   assert.equal(m%12,root)
   assert(Math.abs(t*speed/60-Math.floor(k/2)-(k%2)*2/3)<.02)
   if(k%2)assert(d<bass[k-1][3]&&g<bass[k-1][2])
  })
  const upper=group.filter(e=>e[6]===1)
  upper.forEach(([m],k)=>{
   const interval=m-bass[k][0]
   if([0,2].includes(kind))assert.equal(interval,k%4<2?7:9)
   else assert(chords[kind].slice(2).includes(interval))
  })
 }
}
tab=2;jamming=true;c=0;key=0;overlay=0;change()
for(const f of Object.keys(feels)){
 feel=f;assert.equal((rhythmStrip().match(/id="stroke/g)||[]).length,8)
 for(const speed of [40,80,160]){
  const events=humanStrums(shapes[0].a,speed,f)
  for(const [m,t,g,hold] of events){
   assert(notes().includes(m%12)||(f==='blues'&&m%12===9&&Math.floor(t*speed/60)%2===1));assert(t>=0&&t<960/speed&&g>0&&hold>0)
  }
  const wav=acousticWave(events,960/speed,f)
  const samples=new Int16Array(wav,44)
  assert.equal(samples.length,2*24000*960/speed)
  assert(samples.some(x=>Math.abs(x)>14000))
  assert(samples.every(x=>Math.abs(x)<24000))
  assert(!samples.slice(0,24000).every((v,i)=>v===samples[i+samples.length/4]))
  assert(Math.abs(samples[0]-samples.at(-2))<3000)
 }
 jamBpm=80;await strum();assert(backing&&backing.base===80&&backing.audio.playbackRate===1)
 backing.audio.currentTime=.4;syncBacking(backing);assert.equal(backing.tick,f==='pop'?1:0)
 backing.audio.currentTime=11.9;syncBacking(backing)
 backing.audio.currentTime=.1;syncBacking(backing)
 assert(Math.abs(backing.elapsed-12.1)<.001)
 setJamBpm(100);assert.equal(backing.audio.playbackRate,1.25)
 stopBacking()
}
console.log('PASS recorded acoustic guitar, three styles, timing, swing, dynamics and wrap')
})()
`,{assert,console,atob,Blob,URL,innerWidth:390,window:{addEventListener(){}},navigator:{},setInterval,clearInterval,document:{querySelector:()=>stub,body:stub,getElementById:()=>stub},Audio:class{currentTime=0;play(){}pause(){}}}).catch(e=>{console.error(e);process.exit(1)})
