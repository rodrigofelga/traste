const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
tab=0;for(key=0;key<12;key++)for(c=0;c<12;c++){const body=map();assert.equal((body.match(/class="openName"/g)||[]).length,6)}
tab=1
for(key=0;key<12;key++)for(s=0;s<8;s++)for(pathMode=0;pathMode<3;pathMode++){
 const cells=Array.from(map().matchAll(/class="cell open"[^>]*>(.*?)<[/]button>/g),m=>m[1])
 if(pathMode&&offsetFor(route())){assert.equal(cells.length,0);continue}
 assert.equal(cells.length,6)
 cells.forEach((v,r)=>{assert(v.includes("openName"));assert(!v.includes('class="dot'));assert(v.includes(names[strings[5-r]%12]))})
}
`,{assert,window:{addEventListener(){}},navigator:{},innerWidth:390,document:{querySelector:()=>({})}})
