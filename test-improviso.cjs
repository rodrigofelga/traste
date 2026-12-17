const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const main={},stub={scrollIntoView(){},style:{setProperty(){}}}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
go(2);switchJam(true)
for(key=0;key<12;key++)for(c=0;c<12;c++){
 change()
 for(const id of choices[c]){
  setLayer(id)
  assert(!main.innerHTML.includes('undefined'))
  assert(main.innerHTML.includes('Escala ao fundo'))
  for(const n of layerNotes()){
   const label=jamName(n),base=[0,2,4,5,7,9,11]['CDEFGAB'.indexOf(label[0])]
   assert.equal((base+12+(label.length-1)*(label.includes('♭')?-1:1))%12,n)
  }
  for(start of [0,6,12]){
   const h=map()
   assert.equal((h.match(/class="dot ghost"/g)||[]).length,6*layerNotes().filter(n=>!notes().includes(n)).length)
   assert.equal(h.includes('Solta'),start===0)
  }
 }
}
key=7;c=1
for(s=0;s<8;s++){
 go(1);launchJam();assert.equal(overlay,s);assert(choices[c].includes(s))
}
key=7;c=1;change();setLayer(5)
assert.deepEqual(layerNotes().map(jamName),['G','B♭','C','D','F'])
hit(0,3);assert(stub.textContent.includes('Acorde'));hit(0,8);assert(stub.textContent.includes('Escala'))
switchJam(false);assert(!main.innerHTML.includes('dot ghost'));assert(task)
go(0);setLayer(5);assert(main.innerHTML.includes('dot ghost'));choose(0);assert(main.innerHTML.includes('dot ghost'))
`,{main,stub,assert,innerWidth:390,window:{addEventListener(){}},navigator:{},document:{querySelector:sel=>sel==='main'?main:stub}})
console.log('PASS scale overlays, note spelling, solo links and memory isolation')
