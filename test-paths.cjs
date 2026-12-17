const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const stub={scrollIntoView(){},classList:{remove(){},add(){}},querySelectorAll:()=>Array(36).fill(stub)}
const main={}
let tick
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
tab=1
for(key=0;key<12;key++)for(s=0;s<8;s++){
 change();setPath(1)
 const a=route()
 assert.equal((main.innerHTML.match(/<sup>/g)||[]).length,a.length)
 setPath(2)
 const b=route()
 assert(b.every((p,j)=>p.f>0&&p.f-offsetFor(b)<=5&&p.f>=offsetFor(b)&&p.f+strings[p.i]===a[j].m))
 assert(b.some((p,j)=>p.i!==a[j].i))
 if(key===0&&s===0)assert.equal(b.map(p=>(6-p.i)+'/'+p.f).join(' '),'5/3 5/5 4/2 4/3 4/5 3/2 3/4 3/5')
 beginGuide()
 for(const p of guide.steps)hit(p.i,p.f)
 assert.equal(guide.index,2*b.length-1)
 finishGuide()
 for(let level=0;level<4;level++){
  discover(level)
  assert(main.innerHTML.includes('Descubra o segredo'))
  const {root,answer,choices}=puzzle
  assert.equal(answer.m-root.m,[0,1,2,12][level])
  assert(choices.every(p=>p.f>=root.f&&p.f<=root.f+5))
  tryChoice(choices.findIndex(p=>p!==answer));assert(!puzzle.done)
  tryChoice(choices.indexOf(answer));assert(puzzle.done)
 }
 change();autoPath();assert(clock!==null)
 for(let j=0;j<a.length*2-1;j++)execute()
 assert(clock===null);assert.equal(guide.index,guide.steps.length)
 finishGuide()
}
`,{assert,main,document:{querySelector:s=>s==='main'?main:stub},window:{addEventListener(){}},navigator:{},innerWidth:375,setInterval:fn=>{tick=fn;return 1},clearInterval:()=>{tick=null},execute:()=>tick()})
console.log('PASS: 96 paired routes, 384 challenges and guided playback sequences')
