const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/docs/index.html','utf8').split('<script data-traste-tour>')[1].split('</script>')[0]
assert(!/FIM DA PRÉVIA|Rever apresentação →/.test(src))
function visit(data={},controller=null,search='',blocked=false,blend=true){
let dialog,replay,frame,t=0
const pages=[],root={append(p){pages.push(p)},get firstChild(){return pages[0]}}
const help={showModal(){},querySelector(){return {after(b){replay=b}}}}
const document={body:{append(d){dialog=d}},getElementById:k=>k==='help'?help:k==='traste-tour'?dialog:null,
createElement:tag=>({tag,style:{},setAttribute(){},focus(){},showModal(){},close(){},append(){},querySelector(){return {focus(){}}},attachShadow(){return {querySelector:()=>root}},remove(){if(tag==='dialog')dialog=null;else pages.shift()}})}
const storage={getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v}
vm.runInNewContext(src,{document,window:{get localStorage(){if(blocked)throw Error();return storage},sessionStorage:storage,CSS:{supports:()=>blend}},navigator:{serviceWorker:{controller}},location:{search},URLSearchParams,performance:{now:()=>t},requestAnimationFrame:f=>{frame=f},cancelAnimationFrame(){}})
function click(n,header=false){root.onclick({target:{closest:()=>({dataset:{go:n},closest:()=>header})}})}
function move(n){
 click(n); click(6)
 assert(dialog);assert.equal(pages.length,2)
 frame(t+1000);assert.equal(pages[1].style.opacity,.5);if(blend)assert.equal(pages[0].style.opacity,.5)
 frame(t+1999);assert.equal(pages.length,2)
 t+=2000;frame(t);assert.equal(pages.length,1);assert.equal(pages[0].style.opacity,1)
}
return {visible:()=>!!dialog,move,click,replay:()=>replay.onclick(),pages}
}
const data={},first=visit(data)
assert(first.visible())
first.move(1);first.move(0)
for(let i=1;i<=5;i++)first.move(i)
assert(first.pages[0].innerHTML.includes('Começar a tocar'))
first.click(6);assert(!first.visible());assert(!visit(data).visible())
const skip={},s=visit(skip);s.click(6,true);assert(!s.visible());assert(!visit(skip).visible())
for(const key of ['traste','traste.feel','traste.seenVersion','traste.jamBpm','traste.orientation','traste.progression']){
 const old={[key]:'saved'},u=visit(old);assert(!u.visible());u.replay();assert(u.visible());u.click(6,true);assert.equal(old[key],'saved')
}
assert(!visit({},{}).visible())
const link={};assert(!visit(link,null,'?view=acompanhar').visible());assert(visit(link,{}).visible())
visit({},null,'',true,false).move(1)
console.log('PASS onboarding, 2 s dissolve, duplicate clicks, skip, completion, replay, legacy state, PWA, deep links and fallback')
