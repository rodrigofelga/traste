const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const stub={scrollIntoView(){},classList:{remove(){},add(){}},querySelectorAll:()=>Array(36).fill(stub)}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
tab=1;s=5;key=7;setPath(3)
assert.equal(route().map(p=>p.f).join(','),'3,6,3,5,3,5,3,5,3,6,3,6')
pickShape(1);assert.equal(key,7);assert.equal(firstFret,6)
let count=0
for(s=0;s<8;s++)for(shapeIndex=0;shapeIndex<notes().length;shapeIndex++)for(let f=0;f<=24;f++){
 pickFret(f)
 const r=route(),shift=offsetFor(r),h=pathBoard()
 assert.equal(r[0].f,f);assert.equal(r[0].i,0);assert.equal(r.at(-1).i,5)
 assert.equal(notes()[shapeIndex],r[0].m%12)
 assert(!h.includes('undefined')&&!h.includes('NaN'))
 assert.equal(h.includes('class="zero"'),r.some(p=>!p.f))
 for(const [j,p] of r.entries()){
  assert(p.f>=shift&&p.f<shift+6&&p.f<=24)
  assert.equal(strings[p.i]+p.f,p.m)
  assert(notes().includes(p.m%12))
  if(j){let m=r[j-1].m+1;while(!notes().includes(m%12))m++;assert.equal(p.m,m)}
 }
 count++
}
console.log(count+' positions verified')
s=5;key=7;fitKey()
for(let j=0;j<5;j++){
 pickShape(j);assert.equal(key,7);assert.equal(route().length,12)
 beginGuide();for(const p of guide.steps)hit(p.i,p.f)
 assert.equal(guide.index,23);finishGuide()
}
`,{console,assert,innerWidth:390,window:{addEventListener(){}},navigator:{},document:{querySelector:()=>stub}})
