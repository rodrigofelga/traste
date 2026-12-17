const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const stub={scrollIntoView(){},classList:{remove(){},add(){}},querySelectorAll:()=>Array(78).fill(stub)}
const main={}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
for(key=0;key<12;key++){
 tab=0
 for(c=0;c<12;c++){
 change();assert(main.innerHTML.includes('Entenda na prática'));assert(!main.innerHTML.includes('undefined'))
 }
 tab=1
 for(s=0;s<8;s++){
 change();assert(!main.innerHTML.includes('undefined'))
 const r=route()
 if(key===2&&s===0){
 assert.equal(r.map(p=>p.n).join(' '),'D E F♯ G A B C♯ D')
 assert.equal(r.map(p=>[6-p.i,p.f].join(':')).join(' '),'4:0 4:2 4:4 3:0 3:2 2:0 2:2 2:3')
 }
 assert.equal(r.at(-1).m-r[0].m,12)
 for(const p of r){
 assert.equal(strings[p.i]+p.f,p.m);assert(p.f>=0&&p.f<=4)
 const natural=[0,2,4,5,7,9,11]['CDEFGAB'.indexOf(p.n[0])]
 assert.equal((natural+12+(p.n.length-1)*(p.n.includes('♭')?-1:1))%12,p.m%12)
 }
 beginGuide();assert(main.innerHTML.includes('id=guided'))
 hit(0,11);assert.equal(guide.index,0)
 for(const p of guide.steps)hit(p.i,p.f)
 assert.equal(guide.index,2*r.length-1)
 finishGuide();assert.equal(guide,null)
 }
 s=0;c=0
}
`,{assert,main,document:{querySelector:s=>s==='main'?main:stub},window:{addEventListener(){}},navigator:{},innerWidth:390})
console.log('PASS 96 scale paths, 144 chord lessons, guide, D major, spellings')
