const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const dir=process.argv[2]||'docs'
const src=fs.readFileSync(dir+'/acoustic.js','utf8')+'\n'+fs.readFileSync(dir+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const stub={setAttribute(){},scrollIntoView(){},classList:{toggle(){},remove(){},add(){}},querySelectorAll:()=>Array(36).fill(stub)}
let tick,now=0,starts=0,buffers=0,contexts=0
class Context{
 constructor(){contexts++;this.state='running';this.currentTime=0}
 createBuffer(c,len){buffers++;return {getChannelData:()=>new Float32Array(len)}}
 createBufferSource(){return {connect(){},playbackRate:{},start(){starts++},stop(){}}}
 createGain(){return {connect(){},gain:{setValueAtTime(){},setTargetAtTime(){}}}}
}
vm.runInNewContext(src+`
tab=1
for(const mode of [1,2,3]){
 setPath(mode);setBeat(200);autoPath()
 const tap=p=>{
  pathPress({type:'pointerdown',button:0,timeStamp:0},p.i,p.f,stub)
  pathPress({type:'click',detail:1},p.i,p.f,stub)
 }
 tap(guide.steps[0]);assert.equal(guide.index,0);assert.equal(guide.taps.size,1)
 tap({i:0,f:23});assert(clock!==null)
 advanceTime(245);tap(guide.steps[1]);assert.equal(guide.taps.size,2)
 advanceTime(55);execute();assert.equal(guide.index,1)
 for(let j=2;j<guide.steps.length;j++){advanceTime(300);execute();tap(guide.steps[j])}
 assert.equal(guide.taps.size,guide.steps.length);execute();assert.equal(clock,null)
 beginGuide();tap(guide.steps[0]);assert.equal(guide.index,1)
 finishGuide()
 autoPath();tap({i:0,f:23});while(clock!==null)execute();assert(stub.innerHTML.includes("Você acompanhou 0 de "));finishGuide()
}
assert.equal(stats().contexts,0)
toggleSound(stub);beginGuide()
const p=guide.steps[0]
for(let j=0;j<100;j++)pathTone(p.m)
assert.deepEqual([stats().starts,stats().buffers,stats().contexts],[100,1,1])
assert(voices.size<=6)
toggleSound(stub);assert.equal(voices.size,0)
console.log('PASS touch timing, no pause, click suppression, 100 taps reuse one sample, mute')
`,{stub,assert,console,atob,innerWidth:390,document:{querySelector:()=>stub,getElementById:()=>stub,body:stub},navigator:{},window:{addEventListener(){},AudioContext:Context},stats:()=>({starts,buffers,contexts}),performance:{now:()=>now},advanceTime:t=>now+=t,setInterval:fn=>{tick=fn;return 1},clearInterval:()=>tick=null,execute:()=>tick(),setTimeout,clearTimeout})
