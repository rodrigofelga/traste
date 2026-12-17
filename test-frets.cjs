const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
for(const w of [320,375,390,414,768,1078,1440]){
 for(const first of [1,7,13]){
  const {centers}=fretLayout(first,12,true)
  assert(fretLayout(0,6).attr.includes("--frets:42px "))
  const width=Math.max(790,w*.93-54)-fretLayout(first,12,true).lane
  for(let j=0;j<12;j++){
   const edge=n=>width*(1-2**(-n/12))/.5
   assert(Math.abs(width*centers[j]/100-(edge(j)+edge(j+1))/2)<.001)
   assert(edge(j+1)-edge(j)>40)
  }
 }
}
tab=1
for(key=0;key<12;key++)for(s=0;s<8;s++)for(pathMode=1;pathMode<=2;pathMode++){
 const r=route(),shift=offsetFor(r),h=pathBoard()
 const coords=h.match(/path d="M([^"]+)/)[1].split(/ [QC]/).map(t=>t.split(' ').at(-1))
 assert.equal(coords.length,r.length)
 r.forEach((p,i)=>{
 const [x,y]=coords[i].split(',').map(Number)
 assert.equal(x,fretLayout(shift,6).centers[p.f-shift])
 assert.equal(y,(5.5-p.i)*100/6)
 })
 assert.equal(h.includes('class="zero"'),shift===0)
}
`,{assert,innerWidth:390,window:{addEventListener(){}},navigator:{},document:{querySelector:()=>({})}})
console.log('PASS proportional fret boundaries and 192 routes')
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
tab=1;key=0;s=0;pathMode=1
for(const width of [288,330,390,780]){
 const cells=arr(36,j=>({offsetLeft:j%6?42+(j%6-1)*(width-42)/5:0,offsetWidth:j%6?(width-42)/5:42}))
 let output
 alignTrace({clientWidth:width,isConnected:true,querySelectorAll:q=>q==='.cell'?cells:[{setAttribute:(k,v)=>output=v}]})
 assert(Math.abs(parseFloat(output.split(/ [QC]/)[1].split(' ').at(-1))*width/100-21)<.01)
}
`,{assert,innerWidth:390,window:{addEventListener(){}},navigator:{},document:{querySelector:()=>({})}})
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
pathMode=0;task={found:[]}
for(reversed of [true,false])for(tab of [0,1,2])for(start of [0,6,12,0]){
 const h=map(),open=start===0
 assert.equal(h.includes('Solta'),open)
 assert.equal(h.includes('--frets:42px'),open)
 assert.equal((h.match(/class="cell open"/g)||[]).length,open?6:0)
 const cellNames=Array.from(h.matchAll(/corda, casa ([0-9]+)"/g),m=>+m[1])
 const numbers=arr(12,j=>start+j+1)
 if(open)numbers.unshift(0)
 assert.deepEqual(cellNames,arr(6,()=>numbers).flat())
 assert.equal(h.includes('left:calc(0px'),!open)
}
`,{assert,innerWidth:390,window:{addEventListener(){}},navigator:{},document:{querySelector:()=>({})}})
console.log('PASS open lane and fret labels across neck pages')
