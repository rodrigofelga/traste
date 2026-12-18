const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const js=fs.readFileSync((process.argv[2]||'docs')+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
async function scenario(fullscreen,lock){
 const main={},calls=[],classes=new Set(),listeners={}
 const stub={setAttribute(){},focus(){},scrollIntoView(){},classList:{add(){},remove(){},toggle(){}},querySelectorAll:()=>Array(78).fill(stub)}
 const document={querySelector:s=>s==='main'?main:stub,getElementById:()=>stub,addEventListener:(n,f)=>listeners[n]=f,
  body:{classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),toggle(){}}},
  documentElement:fullscreen?{async requestFullscreen(){calls.push('full');document.fullscreenElement={}}}:{},
  async exitFullscreen(){calls.push('exit');document.fullscreenElement=null;listeners.fullscreenchange()}}
 const context={assert,main,calls,classes,listeners,document,window:{addEventListener(){}},navigator:{},innerWidth:390,setTimeout,clearTimeout,screen:{orientation:{async lock(x){calls.push(x);if(!lock)throw Error('unsupported')}}}}
 await vm.runInNewContext(js+`
;(async()=>{
 tab=0;change();assert(!main.innerHTML.includes('stageOpen'));await enterStage();assert(!staged)
 tab=1
 for(const mode of [1,2,3]){
  setPath(mode);assert(main.innerHTML.includes('Tela cheia'))
  await enterStage();assert(staged&&classes.has('stage'))
  // The guide, its rerender and the sound switch keep the view open
  beginGuide();const p=guide.steps[0];hit(p.i,p.f,document.querySelector('x'));assert.equal(guide.index,1)
  assert(staged&&main.innerHTML.includes('stageLeave'))
  stageSound(document.querySelector('x'));assert(soundEnabled);stageSound(document.querySelector('x'));assert(!soundEnabled)
  leaveStage();assert(!staged&&!classes.has('stage'));assert.equal(guide.index,1)
 }
 setPath(0);assert(!main.innerHTML.includes('stageOpen'))
 // System back gesture or Escape
 setPath(1);await enterStage();document.fullscreenElement=null;listeners.fullscreenchange();assert(!staged)
 await enterStage();listeners.keydown({key:'Escape'});assert(!staged)
})()`,context)
 return calls
}
;(async()=>{
 assert.deepEqual(await scenario(false,false),[])
 for(const lock of [true,false])assert.deepEqual((await scenario(true,lock)).slice(0,3),['full','landscape','exit'])
 console.log('PASS sideways full screen on three paths, with and without browser fullscreen and orientation lock')
})().catch(e=>{console.error(e);process.exit(1)})
