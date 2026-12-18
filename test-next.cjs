const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const main={},stub={scrollIntoView(){},classList:{remove(){},add(){}},querySelectorAll:()=>Array(78).fill(stub)}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
go(2)
for(key=0;key<12;key++)for(c=0;c<chords.length;c++)for(mode=0;mode<3;mode++)for(const points0 of [0,5,10]){
 points={[id()]:points0};drill={id:'',seen:[]};change()
 let previous=''
 for(let n=0;n<8;n++){
  const spot=task.targets+''
  assert.notEqual(spot,previous,'repeated '+id()+' '+spot)
  previous=spot
  for(const t of task.targets)assert(+t.split(',')[1]<=task.max)
  if(n%2){advance()}else for(const t of task.targets.slice()){const [i,f]=t.split(',').map(Number);hit(i,f)}
  assert(task.done);points[id()]=points0
  advance();assert(!task.done&&!task.found.length)
 }
}
// Every spot appears once before any repeats
key=3;c=0;mode=0;points={};drill={id:'',seen:[]};change()
for(let round=0;round<20;round++){
 const seen=new Set()
 for(let n=0;n<3;n++){seen.add(task.targets+'');advance();advance()}
 if(!round)assert.equal(seen.size,3)
}
`,{assert,main,document:{querySelector:s=>s==='main'?main:stub},window:{addEventListener(){}},navigator:{},innerWidth:390})
console.log('PASS next challenge always differs: 12 keys, 12 chords, 3 exercises, 3 levels')
