const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const dir=process.argv[2]||'docs'
const html=fs.readFileSync(dir+'/index.html','utf8')
const src=fs.readFileSync(dir+'/acoustic.js','utf8')+'\n'+html.split('<script>')[1].split('</script>')[0]
const stub={setAttribute(){},classList:{toggle(){}},querySelectorAll:()=>[]}
vm.runInNewContext(src+`
;(async()=>{
tab=2;jamming=true;useSequence(true)
assert.equal(progression.map(slotName).join(' '),'C G D A')
const original=progression
assert.deepEqual(commonPitches(),[4,9])
progression=[9,4].map(root=>({root,kind:0,scale:4}))
assert.deepEqual(commonPitches(),[11,1,4,6])
for(const i of [0,1]){
 loadSlot(i)
 for(start of [0,6,12])for(reversed of [false,true]){
  const html=map()
  assert.equal((html.match(/class="dot shared/g)||[]).length,24)
  assert.equal((html.match(/class="openName shared/g)||[]).length,start?0:3)
  assert.equal((html.match(/class="dot shared root/g)||[]).length,i?6:0)
  assert.equal((sharedGuide().match(/<button/g)||[]).length,4)
 }
}
progression.push({root:0,kind:0,scale:4})
assert.deepEqual(commonPitches(),[4])
progression.push({root:1,kind:0,scale:4})
assert.equal(commonPitches().length,0)
assert(sharedGuide().includes('Nenhuma nota'))
progression=original;start=0;loadSlot(0)
editSlot('root',9);editSlot('kind',1);editSlot('scale',1)
assert.equal(slotName(progression[0]),'Am')
assert.equal(JSON.parse(localStorage.getItem()).list[0].scale,1)
resizeSequence(1);editSlot('scale',5)
assert.equal(progression[0].scale,1)
assert.equal(progression[4].scale,5)
for(const n of [1,2]){
 measures=n
 const v=sequenceVoicings()
 assert.equal(v.length,5*n)
 const expected=progression.map((_,i)=>{loadSlot(i);return notes()})
 for(const f of Object.keys(feels)){
  const events=humanStrums(v,80,f)
  for(const [m,t] of events){const i=Math.floor(t/(3*n)),x=progression[i];assert(expected[i].includes(m%12)||(f==="blues"&&x.kind===0&&m%12===(x.root+9)%12&&Math.floor(t*80/60)%2===1))}
 }
 jamBpm=60;await strum()
 assert.equal(backing.duration,20*n)
 for(let i=0;i<12;i++){
  backing.audio.currentTime=(i%5)*4*n+.02;syncBacking(backing)
  assert.equal(slot,i%5);assert.equal(overlay,progression[slot].scale);assert.equal(key,progression[slot].root)
 }
 stopBacking()
}
for(let i=0;i<10;i++)resizeSequence(1)
assert.equal(sequenceVoicings().length,16)
for(let i=0;i<10;i++)resizeSequence(-1)
assert.equal(progression.length,2)
useSequence(false);key=0;c=0;overlay=4;change();jamBpm=60
await strum()
backing.audio.currentTime=5;syncBacking(backing)
openEdit(true);draftEdit('root',5);applyEdit()
assert.equal(backing.queued.at,8)
assert(!seqOn())
backing.audio.currentTime=8.01;syncBacking(backing)
assert(seqOn());assert.equal(progression.map(slotName).join(' '),'C F')
backing.audio.currentTime=4.4;syncBacking(backing)
openEdit(true);draftEdit('root',7);applyEdit()
assert.equal(progression.length,2)
backing.audio.currentTime=.02;syncBacking(backing)
assert.equal(progression.map(slotName).join(' '),'C F G')
assert.equal(slot,0);stopBacking()
console.log('PASS editable chords, scales, bar lengths, styles and wrap')
})()
`,{localStorage:{getItem(){return this.v},setItem(k,v){this.v=v}},assert,console,atob,Blob,URL,innerWidth:390,window:{addEventListener(){}},navigator:{},setInterval,clearInterval,document:{querySelector:()=>stub,body:stub,getElementById:()=>stub},Audio:class{currentTime=0;play(){}pause(){}}}).catch(e=>{console.error(e);process.exit(1)})
