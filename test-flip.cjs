const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const main={},scroll={scrollWidth:790,clientWidth:330},stub={scrollIntoView(){},classList:{remove(){},add(){}},querySelectorAll:()=>Array(78).fill(stub)}
const context={assert,main,scroll,localStorage:{getItem(){return this.value},setItem(k,v){this.value=v}},window:{addEventListener(){}},navigator:{},innerWidth:390,document:{querySelector:s=>s==='main'?main:s==='.scroll'?scroll:stub}}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
assert.equal(main.className,'reversed');assert.equal(scroll.scrollLeft,460)
const before=map();flipBoard();assert.equal(scroll.scrollLeft,0);assert.equal(map(),before)
assert.equal(localStorage.value,'standard')
go(1);discover(1);assert(puzzle.ask.includes('direita'));flipBoard();assert(puzzle.ask.includes('esquerda'))
change();beginGuide();const p=guide.steps[0];hit(p.i,p.f);flipBoard();assert.equal(guide.index,1)
go(2);const saved=task;flipBoard();assert.equal(task,saved)
`,context)
console.log('PASS orientation controls, scroll, guide and training')
