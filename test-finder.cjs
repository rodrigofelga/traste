const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=fs.readFileSync(process.argv[2]||'docs/index.html','utf8').split('<script>')[1].split('</script>')[0]
const main={},stub={querySelectorAll:()=>[],classList:{toggle(){}}}
vm.runInNewContext(src+`
go(4)
assert(main.innerHTML.includes('Qual é o acorde?'))
assert.equal((main.innerHTML.match(/class="cell /g)||[]).length,36)
for(let root=0;root<12;root++)for(let kind=0;kind<finderTypes.length;kind++){
 const midi=finderTypes[kind].slice(2).map(d=>48+root+d)
 assert(identifyChord(midi).some(x=>x.kind===kind&&x.root===root))
}
for(key=0;key<12;key++)for(c=0;c<chords.length;c++)for(const p of positions()){
 assert(identifyChord(sounding(p.a)).some(x=>x.kind===c&&x.root===key))
}
for(const a of finderPatterns){
 clearFinder()
 a.forEach((f,i)=>{if(f>0)finderTap(i,f)})
 assert.deepEqual(finderShape(),a)
 assert(identifyChord(sounding(a)).length,a.join(','))
}
clearFinder()
finderTap(0,3);finderTap(1,2);finderTap(5,3)
assert.equal(finderShape().join(''),'320003')
assert(finderContent().includes('Sol maior'))
assert(finderContent().includes('4ª (D), 3ª (G), 2ª (B)'))
autoOpen=false
assert.equal(identifyChord(sounding(finderShape())).length,0)
autoOpen=true
finderTap(2,0)
assert.equal(finderShape()[2],-1)
assert.equal(identifyChord(sounding(finderShape())).length,0)
finderTap(2,0)
assert.equal(identifyChord(sounding(finderShape()))[0].symbol,'G')
finderDictionary();assert.equal(key,7);go(4)
clearFinder()
finderTap(1,3);finderTap(3,5)
assert.equal(sounding(finderShape()).length,2)
finderExample()
assert.equal(identifyChord(sounding(fingering))[0].symbol,'C')
finderTap(0,0)
assert.equal(identifyChord(sounding(fingering))[0].symbol,'C/E')
assert.equal(identifyChord(sounding([0,2,2,0,0,0]))[0].symbol,'Em')
assert.equal(identifyChord(sounding([3,2,0,0,0,1]))[0].symbol,'G7')
assert.equal(identifyChord([48,52,55,57]).map(x=>x.symbol).join(' '),'C6 Am7/C')
assert.equal(identifyChord([55,48,52])[0].symbol,'C')
assert.equal(identifyChord([48,49,50]).length,0)
finderTap(0,24);assert.equal(fingering[0],24)
finderTap(0,24);assert.equal(fingering[0],-1)
for(finderStart=0;finderStart<20;finderStart++)assert.equal((finderContent().match(/class="cell /g)||[]).length,36)
clearFinder();assert.equal(sounding(fingering).length,0)
finderExample();finderDictionary();assert.equal(tab,0);assert.equal(key,0);assert.equal(c,0)
console.log('PASS all chord shapes, '+finderBank.length+' formulas, bass, alternate names, open, mute and fret 24')
`,{main,assert,console,window:{addEventListener(){}},document:{querySelector:q=>q==='main'?main:stub},navigator:{},innerWidth:375})
