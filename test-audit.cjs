const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=fs.readFileSync(process.argv[2]||'docs/index.html','utf8').split('<script>')[1].split('</script>')[0]
const main={},stub={querySelectorAll:()=>[],classList:{toggle(){}}}
function audit(){
 const dictionary=['047','037','047a','047b','037a','036','048','027','057','0479','0379','036a','07','057a','0369','037b','0472','0372','04792','047a2','047b2','037a2','047a1','047a3','046a','048a','0475','045','0471','04a','03a','04b','0375','037a25','047a25','047a29','04a2','03a2','04b2','057a2','0476','03792','047b6']
 assert.equal(finderTypes.length,dictionary.length)
 const ref=[]
 dictionary.forEach((formula,k)=>{
  const steps=[...formula].map(n=>parseInt(n,16))
  assert.deepEqual(finderTypes[k].slice(2),steps)
  for(let r=0;r<12;r++)ref.push({k,r,ns:steps.map(d=>(r+d)%12)})
 })
 // Independent distribution over minimum MIDI and pitch set, including repeated notes.
 let states=new Map([[100*4096,1]])
 for(const base of [40,45,50,55,59,64]){
  const next=new Map(states)
  for(const [state,count] of states){
   for(let f=0;f<=24;f++){
    const m=base+f,id=Math.min(m,Math.floor(state/4096))*4096+((state%4096)|2**(m%12))
    next.set(id,(next.get(id)||0)+count)
   }
  }
  states=next
 }
 const grouped=new Map()
 for(const [state,count] of states){
  const k=Math.floor(state/4096)%12*4096+state%4096
  grouped.set(k,(grouped.get(k)||0)+count)
 }
 let total=0,exact=0,partial=0,unlisted=0
 const coverage=new Set()
 for(const [state,count] of grouped){
  const mask=state%4096,bass=Math.floor(state/4096)
  total+=count
  if(!mask)continue
  const ns=Array.from({length:12},(_,n)=>n).filter(n=>mask&2**n)
  const pitches=[...ns.map(n=>60+n),48+bass]
  const expected=ref.filter(x=>ns.every(n=>x.ns.includes(n)))
  const same=expected.filter(x=>x.ns.length===ns.length)
  const options=finderOptions(mask,bass),found=identifyChord(pitches)
  function check(list,want){
   assert.equal(list.length,want.length)
   for(const x of want)assert(list.some(a=>a.kind===x.k&&a.root===x.r))
  }
  check(options,expected);check(found,same)
  for(const x of found){
   assert.equal(x.bass,bass)
   assert.equal(x.symbol,names[x.root]+finderTypes[x.kind][1]+(bass===x.root?'':'/'+names[bass]))
   coverage.add(x.root+':'+x.kind)
  }
  if(found.length)exact+=count
  else if(options.length)partial+=count
  else unlisted+=count
 }
 assert.equal(total,26**6);assert.equal(exact+partial+unlisted,total-1)
 assert.equal(coverage.size,ref.length)
 console.log({total,states:grouped.size,exact,partial,unlisted,empty:1,formulas:coverage.size})
 go(4)
 for(let i=0;i<6;i++)for(let f=0;f<=24;f++){
  clearFinder();finderTap(i,f)
  assert(finderContent().includes('Sugestão · '+pt[(strings[i]+f)%12]+' maior'))
 }
 let shapes=0,subsets=0
 for(key=0;key<12;key++)for(c=0;c<chords.length;c++)for(const {a} of positions()){
  shapes++
  const mid=sounding(a)
  for(let bits=1;bits<2**mid.length;bits++){
   const sub=mid.filter((_,i)=>bits&2**i)
   assert(finderOptions(pitchMask(sub),Math.min(...sub)%12).some(x=>x.root===key&&x.kind===c))
   subsets++
  }
 }
 function tap(s){
  clearFinder()
  ;[...s].forEach((n,i)=>{if(n!=='x')finderTap(i,+n)})
  return finderContent()
 }
 for(const [s,t] of [['32xxx3','G'],['x32x1x','C'],['x32x11','Cadd11'],['1342x1','F(add♭9)'],['133211','F'],['x3231x','C7(no5)'],['xx0232','D'],['x221xx','E'],['xx222x','A'],['x24442','B'],['xx221x','Am'],['x22xxx','Em'],['xx0231','Dm']]){
  assert(tap(s).includes('<strong class="">'+t+'</strong>'),s)
 }
 assert(tap('x3xxxx').includes('Tente E na 4ª corda, casa 2.'))
 assert(tap('x32xxx').includes('Falta G.'))
 assert(finderContent().includes('Tente G na 3ª corda solta.'))
 assert(finderContent().includes('finderGhost'))
 autoOpen=false
 assert(tap('x32x11').includes('Cadd11(no5)'))
 assert(tap('32xxx3').includes('Sugestão · Sol maior'))
 autoOpen=true
 tap('x3xxxx');chooseFinder(finderBank.findIndex(x=>x.root===0&&x.kind===1));finderTap(2,1);assert(finderContent().includes('Sugestão · Dó menor'));finderTap(3,0);assert(finderContent().includes('Dó menor'));clearFinder();assert.equal(finderChoice,-1)
 console.log({shapes,subsets,firstTaps:150,openPatterns:finderPatterns.length})
}
vm.runInNewContext(src+'\n('+audit.toString()+')()',{main,assert,console,window:{addEventListener(){}},document:{querySelector:q=>q==='main'?main:stub},navigator:{},innerWidth:375})
