const assert=require('node:assert/strict')
const script=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={},document={getElementById:id=>elements[id]??={getContext:()=>({isPointInPath:()=>true}),setPointerCapture(){}},querySelectorAll:()=>[],addEventListener(){}}
const setInterval=()=>{};let requestAnimationFrame=f=>f(performance.now()+200)
eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
draw=()=>{};vibrate=false;orient();init()
const state=()=>JSON.stringify(pieces),initial=state()
for(let i=0;i<3;i++)for(let l of range){
 let m={i,l,a:1};turn(m);assert(!solved());for(let j=0;j<3;j++)turn(m);assert.equal(state(),initial)
}
for(let j=0;j<100;j++){
 $('mix').onclick();let puzzle=state()
 finish({i:0,l:0,a:1});$('undo').onclick();assert.equal(state(),puzzle)
 finish({i:1,l:1,a:-1});$('reset').onclick();assert.equal(state(),puzzle)
 base.slice().reverse().forEach(m=>turn({...m,a:-m.a}));assert.equal(state(),initial);assert(solved())
}
S=75;W=400;canvas.width=400;base=[];restart()
function swipe(d){let e={button:0,pointerId:1,clientX:30,clientY:40};canvas.onpointerdown(e);canvas.onpointermove({...e,clientY:40+d});release(e)}
for(lock of [0,1,2]){
 let cam=JSON.stringify(camera);faces=[];swipe(80);assert.equal(cam===JSON.stringify(camera),lock!==0)
 orient();faces=[{n:axes[2],b:{p:[1,0,1]}}];swipe(8);assert.equal(state(),initial);swipe(100);assert.equal(state()===initial,lock===2);restart()
}
lock=0;lite=true;restart()
let frames=[],now=performance.now(),step=ms=>{now+=ms;frames.splice(0).forEach(f=>f(now))}
requestAnimationFrame=f=>frames.push(f)
function finger(y,type='pointermove',id=1){canvas['on'+type]({pointerType:'touch',button:0,pointerId:id,clientX:30,clientY:y,type})}
finger(40,'pointerdown');finger(55);finger(70);finger(90)
assert.equal(frames.length,1)
step(16);assert(active.angle>0&&active.angle<active.target)
finger(150,'pointerup');assert(busy)
finger(40,'pointerdown');assert.equal(moves.length,1)
finger(-70);finger(-70,'pointerup');step(220)
assert.equal(moves.length,2);assert.equal(state(),initial);assert(done)
restart();finger(40,'pointerdown');finger(150);finger(150,'pointercancel');step(220)
assert.equal(moves.length,0);assert.equal(state(),initial)
finger(40,'pointerdown');finger(100);finger(175,'pointerdown',2)
finger(195,'pointermove',2);finger(195,'pointerup',2);finger(100,'pointerup');step(220)
assert(!active&&!busy&&zoom>1);assert.equal(moves.length,0)
console.log('OK: touch frame batching, consecutive turns, cancellation, pinch')
console.log('OK: nine layers, 100 scrambles with undo, restart and inverse, lock modes and short swipes')
`)
const devicePixelRatio=2.5
let paths=0,grads=0
class Path2D{constructor(){paths++}moveTo(){}lineTo(){}quadraticCurveTo(){}closePath(){}}
eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
Object.assign(ctx,{clearRect(){},fill(){},stroke(){},createLinearGradient(){grads++;return {addColorStop(){}}}})
W=400;H=800;C=[200,400];S=70;orient();init()
for(lite of [false,true]){
 assert.equal(density(false),lite?1.5:2.5)
 assert.equal(density(true),lite?1:2.5)
 for(view of [0,1,2,3])for(let i=0;i<3;i++)for(let l of range){
   active={i,l,angle:.1};paths=grads=0;draw()
   let total=paths;paths=0;active.angle=.62;draw()
   let reused=paths
   const snapshot=()=>JSON.stringify(faces.map(f=>[f.o,f.color,f.u,f.v,f.depth]))
   const cached=snapshot();active.origin=null;draw()
   assert.equal(cached,snapshot());assert(reused<total)
   if(lite)assert.equal(grads,0)
   if(i===0&&l===0&&view===0) console.log({lite,firstFrame:total,nextFrame:reused})
   active=null;draw()
   assert.equal(faces.length,view===3?54:27)
 }
}
`)
eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
draw=()=>{};vibrate=false;orient();init()
assert.equal(sequence([0,1,2].flatMap(i=>range.map(l=>({i,l,a:1})))),"L M R' D E U' B S' F'")
const seq=[{i:0,l:1,a:-1},{i:1,l:1,a:-1},{i:0,l:1,a:1},{i:1,l:1,a:1}]
for(let n=0;n<6;n++)seq.forEach(m=>finish(m))
update()
assert(solved());assert.equal(moves.length,24)
assert.equal(sequence(moves),Array(6).fill("R U R' U'").join(' '))
assert.equal($('recent').textContent,"U' R U R' U'")
finish({...seq[3],a:-1},true);update();assert.equal(moves.length,23)
assert.equal($('recent').textContent,"R' U' R U R'")
restart();assert.equal($('recent').textContent,'')
console.log('OK: notation, six repetitions, undo and restart')
`)
