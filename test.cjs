const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const read=f=>fs.readFileSync(__dirname+'/docs/'+f,'utf8')
const html=read('index.html'),worker=read('sw.js')
new vm.Script(worker)
for(const i of JSON.parse(read('manifest.webmanifest')).icons)assert(read(i.src).length>0)
for(const f of worker.matchAll(/'\.\/([^']*)'/g))assert(read(f[1]||'index.html').length>0)
const main={}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
for(key=0;key<12;key++){
 tab=0
 for(c=0;c<chords.length;c++){
 const all=positions()
 assert(all.length)
 for(const {a} of all){
 const actual=a.flatMap((f,i)=>f<0?[]:[(strings[i]+f)%12])
 assert(notes().every(n=>actual.includes(n))&&actual.every(n=>notes().includes(n)))
 }
 }
 c=0;tab=1
 for(s=0;s<scales.length;s++){pathMode=0;render();assert.equal((main.innerHTML.match(/class="cell /g)||[]).length,78)}
 s=0
}
key=0
for(tab=0;tab<4;tab++){render();assert(main.innerHTML.includes('<h1>'))}
for(const m of strings){
 const f=440*2**((m-69)/12)
 assert(Math.abs(detect(Float32Array.from(arr(8192,i=>Math.sin(2*Math.PI*f*i/48000))),48000)-f)<0.2)
}
`,{assert,main,document:{querySelector:s=>s==='main'?main:{}},innerWidth:390,window:{addEventListener(){}},navigator:{}})
console.log('OK: acordes, escalas, telas, sinais simulados e arquivos offline.')
