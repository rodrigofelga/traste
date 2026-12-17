const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'docs/index.html','utf8')
const main={}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
tab=1
let played
playNotes=ev=>played=ev
for(s=0;s<8;s++)for(key=0;key<12;key++){
 change()
 assert(main.innerHTML.includes('Qual escala usar no solo?'))
 const {phrase,chords}=soloExample()
 assert.equal(chords[0],chords.at(-1))
 assert.equal(phrase.at(-1)%12,0)
 assert(phrase.every(n=>type().slice(2).includes(n%12)))
 soundEnabled=false;played=null;hearSolo();assert.equal(played,null)
 soundEnabled=true;hearSolo();assert.deepEqual(played.map(([m])=>m-played[0][0]+phrase[0]),phrase)
}
key=7;s=5;setPath(3);assert(soloTip().includes('Sol menor'));pickFret(5);assert(soloTip().includes('Lá menor'))
pickShape(1);assert(soloTip().includes('Lá menor'))
`,{main,assert,innerWidth:390,window:{addEventListener(){}},navigator:{},document:{querySelector:sel=>sel==='main'?main:{}}})
console.log('PASS solo hints, transposition, mute and phrase pitches')
