const assert=require('node:assert/strict')
const script=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={},document={getElementById:id=>elements[id]??={getContext:()=>({isPointInPath:()=>true}),setPointerCapture(){}},querySelectorAll:()=>[],addEventListener(){}}
const setInterval=()=>{},requestAnimationFrame=f=>f(performance.now()+200)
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
console.log('OK: nine layers, 100 scrambles with undo, restart and inverse, lock modes and short swipes')
`)
