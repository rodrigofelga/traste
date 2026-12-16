const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const js=fs.readFileSync(process.argv[2]||'docs/index.html','utf8').split('<script>')[1].split('</script>')[0]
let played=0,paused=0
const stub={},button={setAttribute(){}}
const state={assert,button,window:{addEventListener(){}},innerWidth:390,navigator:{},document:{querySelector:()=>stub,getElementById:()=>stub,body:{classList:{toggle(){}}}},Audio:class{play(){played++}pause(){paused++}},Blob,URL}
vm.runInNewContext(js+`
let builds=0,calls=0
const orig=makeWave,origBuild=buildPositions
makeWave=events=>{calls++;return orig(events)}
buildPositions=()=>{builds++;return origBuild()}
for(let i=0;i<1000;i++){hit(0,3);listen();tone(69)}
assert.equal(calls,0)
assert.equal(player,undefined)
for(let i=0;i<100;i++)positions()
assert.equal(builds,0)
toggleSound(button);hit(0,3);hit(0,3);assert.equal(calls,1)
listen();assert.equal(calls,2)
toggleSound(button);tone(69);listen();assert.equal(calls,2)
assert.equal(clipUrl,null)
assert.equal(soundEnabled,false)
`,state)
assert.equal(played,3);assert.equal(paused,3)
console.log('PASS: silent default, 1000 muted cycles, toggle, playback mock, stop and caching')
