const assert=require('node:assert/strict')
const script=require('fs').readFileSync('app/src/main/assets/index.html','utf8').split('<script>')[1].split('</script>')[0]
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
// v0.5 · Testes com relógio e elementos de interface simulados.
eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
draw=resize=()=>{};vibrate=false;orient();init()
const snapshot=()=>JSON.stringify(pieces),initial=snapshot()
const run=s=>{init();parseAlg(s).forEach(turn);return snapshot()}
for(const letter of 'RLUDFBMESxyz'.split('').concat(['Rw','Lw','Fw','Bw','Uw','Dw'])){
 for(const suffix of ['',"'",'2']){
   const list=parseAlg(letter+suffix)
   init();list.forEach(turn);assert.notEqual(snapshot(),initial)
   inverse(list).forEach(turn);assert.equal(snapshot(),initial)
 }
}
for(const [symbol,expr] of Object.entries({Rw:"R M'",Lw:'L M',Uw:"U E'",Dw:'D E',Fw:'F S',Bw:"B S'",x:"R M' L'",y:"U E' D'",z:"F S B'"}))assert.equal(run(symbol),run(expr))
assert.equal(run("r2U’F"),run("Rw Rw U' F"))
for(const bad of ['','XQ','F3','U22','R??','U M w'])assert.throws(()=>parseAlg(bad))
for(let j=0;j<100;j++){
 const list=Array.from({length:22},()=>parseAlg("R U2 L' Fw E S x y2 z' M2 Bw'")[Math.floor(Math.random()*11)])
 init();list.forEach(turn);inverse(list).forEach(turn);assert.equal(snapshot(),initial)
}
const strip=$('strip')
Object.assign(strip,{children:[],replaceChildren(){this.children=[]},append(el){this.children.push(el)}})
document.createElement=()=>({})
for(let id of ['play','repeat','origin'])$(id).setAttribute=()=>{}
$('player').parentElement={classList:{add(){},remove(){}}}
let queue=new Map(),id=0
requestAnimationFrame=f=>{queue.set(++id,f);return id}
const cancelAnimationFrame=id=>queue.delete(id)
function tick(){for(const [id,f] of [...queue]){queue.delete(id);f(anim.last+99)}}
function drain(){for(let i=0;i<500&&queue.size;i++)tick();assert(!queue.size)}
$('rate').value=1;$('alg').value="R U R' U'"
restart();finish({i:2,l:-1,a:1},false);const prior=snapshot()
openPlayer();assert.equal(started,null)
singleStep(1);drain();assert.equal(cursor,1)
singleStep(-1);drain();assert.equal(snapshot(),prior)
playPause();tick();playPause();assert(!playing&&anim&&queue.size===0)
playPause();drain();assert.equal(cursor,4)
$('origin').onclick();const preparedStart=snapshot();playPause();drain();assert.equal(snapshot(),initial)
$('rewind').onclick();assert.equal(snapshot(),preparedStart)
$('repeat').onclick();playPause();for(let n=0;n<31;n++)tick()
assert(playing&&cursor===0)
leavePlayer(false);assert.equal(snapshot(),prior);assert.equal(moves.length,1);assert(started!==null)
restart();openPlayer();$('invert').onclick();assert.equal($('alg').value,"U R U' R'")
$('invert').onclick();leavePlayer(true);assert.equal(snapshot(),preparedStart)
program.forEach(m=>finish(m,false));assert(done&&solved());restart();assert.equal(snapshot(),preparedStart)
base=[];restart()
for(const c of ollCases){
 const priorState=snapshot(), priorInput=$('alg').value
 openPlayer(c)
 assert.equal(topCount(),[5,5,7,7,7,6,6][c.id-21]);assert.equal(identifyOLL(),c);assert(bottomSolved());assert(!ollSolved())
 for(let i=0;i<4;i++){
  turn(parseAlg('U')[0]);assert.equal(identifyOLL(),c)
 }
 $('origin').onclick();assert.match($('note').textContent,/Preparação/);$('origin').onclick()
 playPause();drain();assert(ollSolved())
 leavePlayer(false);assert.equal(snapshot(),priorState);assert.equal($('alg').value,priorInput)
 openPlayer(c);$('practice').onclick()
 assert.equal(ollTraining,c)
 parseAlg(c.alg+' U').forEach(m=>finish(m,false))
 assert(done&&!solved()&&ollSolved());assert.equal(ollLevel(c),1);setOLL(c,3)
 restart();assert(!done&&identifyOLL()===c)
 parseAlg(c.alg+' D').forEach(m=>finish(m,false))
 assert.equal(topCount(),9);assert(!done&&!bottomSolved())
 restart();parseAlg(c.alg+' x y').forEach(m=>finish(m,false));assert(done)
}
assert.equal(ollTotal(),7);ollTraining=null;base=[];restart()
console.log('OK: OLL 21-27, recognition, progress, playback, restore, U, D and cube rotations')
$('hint').replaceChildren=()=>{}
for(const c of edgeCases){
 openPlayer(c)
 assert.equal(edgePattern(),c)
 assert.equal(edgeCount(),c.id==='dot'?0:2)
 assert(bottomSolved())
 playPause();drain();assert.equal(edgeCount(),4);assert(!ollSolved())
 leavePlayer(true)
 parseAlg(c.alg).forEach(m=>finish({i:m.i,l:m.l,a:m.a},false))
 assert(done&&bottomSolved());assert.equal(identifyOLL().id,c.next)
 for(let u=0;u<4;u++){
  const before=snapshot(),lesson=cornerLesson()
  assert.equal(lesson.id,c.next)
  openPlayer(lesson);assert.equal(snapshot(),before)
  $('origin').onclick();assert(!$('note').textContent.includes('undefined'))
  playPause();drain();assert(ollSolved())
  leavePlayer(false);assert.equal(snapshot(),before)
  finish(parseAlg('U')[0],false)
 }
 finish(parseAlg('D')[0],false);assert(!done)
}
ollTraining=null;base=[];restart()
console.log('OK: 2-look OLL, edge patterns, continuation, all four U alignments and F2L guard')
for(const c of pllCases){
 const before=snapshot()
 assert.equal((diagramPLL(c).match(/<rect/g)||[]).length,21)
 assert.equal(snapshot(),before)
 openPlayer(c);assert(ollSolved()&&!solved())
 assert.equal(cornersAligned(),!c.corners)
 playPause();drain();assert(cornersAligned());assert.equal(solved(),!c.corners)
 leavePlayer(true)
 parseAlg(c.alg).forEach(m=>finish(m,false))
 assert(done&&ollLevel(c)===1)
 if(c.corners){
  for(let i=0;i<4;i++){
   const originalState=snapshot(),next=followPLL()
   assert.equal(next.name,c.next)
   openPlayer(next);assert.equal(snapshot(),originalState)
   playPause();drain();assert(solved())
   leavePlayer(false);assert.equal(snapshot(),originalState)
   finish(parseAlg('U')[0],false)
  }
 }else{
  finish(parseAlg('U')[0],false);assert(!done)
  finish(parseAlg("U'")[0],false);assert(done)
 }
 finish(parseAlg('D')[0],false);assert(!done)
}
ollTraining=null;base=[];restart()
for(const c of [null,...pllEdges])for(const a of ['', 'U','U2',"U'"])for(const b of ['', 'U','U2',"U'"]){
 init();base=[];moves=[]
 const seq=[a,c?.alg,b].filter(Boolean).join(' ')
 if(!seq)continue
 base=inverse(parseAlg(seq));base.forEach(turn)
 if(!solved()){
  const next=followPLL();assert(next,seq)
  parseAlg(next.alg).forEach(turn);assert(solved(),seq)
 }
}
base=[];restart()
console.log('OK: 2-look PLL, 6 cases, corner handoff, pre/post U adjustments and final alignment')
for(const c of pllCases){
 const trace=[]
 const blocks=guideBlocks(c)
 assert.equal(blocks.flat().join(' '),c.alg)
 for(const [i,row] of blocks.entries())for(const token of row){
  assert.equal(guideStep(c,trace).block,i)
  assert.equal(guideStep(c,trace).token,token)
  trace.push(parseAlg('B')[0])
  assert.equal(guideStep(c,trace).errors,1)
  trace.pop()
  if(token.endsWith('2')){
   const m=parseAlg(token[0]+"'")[0]
   trace.push(m)
   assert(guideStep(c,trace).half)
   trace.push({...m,a:-m.a})
   assert.equal(guideStep(c,trace).errors,1)
   trace.pop();trace.push(m)
  }else trace.push(parseAlg(token)[0])
 }
 assert.equal(guideStep(c,trace),null)
 const adjusted={...c,alg:"U' "+c.alg+" U2"}
 assert.equal(guideBlocks(adjusted).flat().join(' '),adjusted.alg)
}
console.log('OK: PLL blocks, wrong turns, undo, half turns and U adjustments')
function verifyGuide(lesson){
 const tokens=guideBlocks(lesson)
 assert.equal(tokens.flat().join(' '),lesson.alg)
 assert(tokens.every(row=>row.length>0&&row.length<=5))
 const trace=[]
 for(const token of tokens.flat()){
  assert.equal(guideStep(lesson,trace).token,token)
  const touch=token==='r'?"R M'":token==="r'"?"M R'":token
  for(const m of parseAlg(touch)){
   const step=guideStep(lesson,trace)
   assert(!step.errors)
   if(Math.abs(m.a)===2){
    trace.push({...m,a:1})
    assert(guideStep(lesson,trace).half)
    trace.push({...m,a:1})
   }else trace.push(m)
  }
 }
 assert.equal(guideStep(lesson,trace),null)
 trace.forEach(turn)
}
// Leia o anel superior a partir do canto traseiro esquerdo, em sentido horário.
// Cada par de ajustes U roda a origem e o destino por um número par de posições.
const pllSignatures={"T": "01472563", "Y": "01634725", "Ua": "01254763", "Ub": "01274365", "H": "05274163", "Z": "03214765", "Aa": "01632547", "Ab": "01436527", "E": "03654721", "Ga": "01652743", "Gb": "01476325", "Gc": "05276341", "Gd": "03472165", "Ra": "03216547", "Rb": "01432765", "Ja": "01256347", "Jb": "01236745", "F": "01276543", "V": "01654327", "Na": "01674523", "Nb": "05634127"}
const permutations14=new Set()
assert.equal(fullPLL.length,21)
assert.equal(new Set(fullPLL.map(c=>c.name)).size,21)
assert(pllEdges.every(c=>fullPLL.includes(c)))
for(const c of fullPLL){
 const before=snapshot()
 assert.equal((diagramPLL(c).match(/<rect/g)||[]).length,21)
 assert(c.tip.length>0)
 assert.equal(snapshot(),before)
 init()
 const position=b=>[-4,-3,-2,1,4,3,2,-1].indexOf(3*b.p[2]+b.p[0])
 const ring=pieces.filter(b=>b.p[1]===1&&b.stick.length>1).sort((a,b)=>position(a)-position(b))
 prepareOLL(c).forEach(turn)
 assert(ollSolved()&&!solved())
 const perm=ring.map(position),variants=new Set()
 for(let pre=0;pre<8;pre+=2)for(let post=0;post<8;post+=2){
  variants.add(perm.map((_,i)=>(perm[(i+pre)%8]+post)%8).join(''))
 }
 assert.equal([...variants].sort()[0],pllSignatures[c.name])
 for(const key of variants){assert(!permutations14.has(key));permutations14.add(key)}
 openPlayer(c);playPause();drain();assert(solved())
 leavePlayer(true);verifyGuide(c);assert(solved())
}
assert.equal(permutations14.size,284)
for(let offset=0;offset<8;offset+=2)assert(!permutations14.has(Array.from({length:8},(_,i)=>(i+offset)%8).join('')))
ollTraining=null;training=null;base=[];restart()
console.log('OK: Full PLL, 21 distinct classes, 284 permutations, playback and guides')
for(let i=0;i<casesF.length;i++)for(const variant of [1,2]){
 study=i;openPlayer()
 if(variant===2)$('invert').onclick()
 leavePlayer(true)
 const lesson=f2lGuides.get(base)
 assert.equal(lesson.alg,casesF[i][variant])
 assert.equal($('pllGuide').hidden,false)
 verifyGuide(lesson);assert(bottomSolved())
}
for(const c of allOLL){
 openPlayer(c);leavePlayer(true)
 assert.equal($('pllGuide').hidden,false)
 verifyGuide(c)
 assert(c.edge?bottomSolved()&&edgeCount()===4:ollSolved())
}
const wideT=ollCases.find(c=>c.id===24)
assert.equal(guideStep(wideT,parseAlg("M'")).next,'R')
assert.equal(guideStep(wideT,parseAlg("R")).next,"M'")
assert.equal(guideStep(wideT,parseAlg("r")).token,'U')
assert.equal(guideStep(wideT,parseAlg("R F")).errors,1)
ollTraining=null;training=null;base=[];restart()
assert($('pllGuide').hidden&&$('guideDock').hidden)
console.log('OK: guides for 82 F2L solutions and 10 OLL lessons, wide turns and free mode')
// Máscara mínima entre os quatro giros U, por número de OLL (1 a 57).
// Referência fixa para detectar trocas entre casos mesmo se o algoritmo mudar.
const knownOLL=[4773412,4772878,4511238,4805676,439814,743468,449030,734252,2765900,4512386,4503170,2512940,448130,742568,4504070,2512040,4510796,4511012,4544036,4543812,703136,702602,440736,473760,440520,735400,440962,472388,710980,701764,472612,481828,480928,2512258,2504260,734470,439372,448588,447688,742786,448804,734788,472078,439588,480394,447904,4774026,2766342,701454,710670,709770,2774658,701988,711204,710304,4766244,480704]
for(const c of fullOLL){
 const other=fullOLL[c.id%57],deck=pairDeck(c,other)
 assert.equal(deck.length,6)
 for(const target of [c,other]){
  const angles=deck.filter(item=>item.c===target).map(item=>item.angle)
  assert.equal(angles.length,3)
  assert.equal(new Set(angles).size,3)
  assert(angles.every(i=>[0,1,2,3].includes(i)))
 }
}
console.log('OK: 57 visual pairs, balanced rounds and distinct angles')
for(const c of fullOLL)for(const other of fullOLL){
 if(c===other)continue
 for(let angle=0;angle<4;angle++){
  const [x,y]=alignPair(c,angle,other)
  const diff=(a,b)=>[...a].filter(n=>!b.has(n)).length
  assert.equal(x.size,9);assert.equal(y.size,9)
  assert(diff(x,y)>0)
  assert.equal(diff(x,y),Math.min(...[0,1,2,3].map(i=>diff(x,pairMask(other,i)))))
  assert.equal((contrastPair(x,y).match(/<circle/g)||[]).length,diff(x,y))
  assert(pairClue(x,y))
 }
}
console.log('OK: 12768 visual comparisons')
const patterns13=new Set()
assert.deepEqual(fullOLL.map(c=>c.id),Array.from({length:57},(_,i)=>i+1))
assert.equal(new Set(lastLayerCases.map(c=>c.id)).size,lastLayerCases.length)
assert(ollCases.every(c=>fullOLL.includes(c)))
for(const c of fullOLL){
 openPlayer(c);leavePlayer(true)
 assert(bottomSolved()&&!ollSolved())
 const variants=[]
 for(let i=0;i<4;i++){
  assert.equal(identifyOLL()?.id,c.id)
  const bits=[...ollMask()].reduce((s,n)=>s+(1<<n),0)
  patterns13.add(bits);variants.push(bits)
  turn(parseAlg('U')[0])
 }
 assert.equal(Math.min(...variants),knownOLL[c.id-1])
 assert.equal((diagramOLL(c).match(/<rect/g)||[]).length,21)
 verifyGuide(c);assert(ollSolved())
 assert.equal(identifyOLL(),null)
}
assert.equal(patterns13.size,215)
ollTraining=null;training=null;base=[];restart()
console.log('OK: Full OLL, 57 cases, 228 rotations, 215 unique masks and all guides')
// Repetir, trocar o caso e alternar cores sem depender de window.confirm.
base=[];restart()
const openCase=i=>{study=i;openPlayer()}
openCase(0);$('focusF').onclick();$('practice').onclick()
assert.equal(training,0);assert.equal(view,1)
const firstCase=snapshot()
parseAlg(casesF[0][1]).forEach(m=>finish(m,false));assert(done)
openCase(0);$('practice').onclick()
assert.equal(view,0);assert.equal(snapshot(),firstCase);assert(!done)
openCase(1);playPause();tick();$('practice').onclick()
assert.equal(queue.size,0);assert.equal(training,1);assert.notEqual(snapshot(),firstCase)
finish(parseAlg('U')[0],false);const pending=snapshot()
modal.close=()=>modal.open=false
modal.showModal=()=>modal.open=true
modal.querySelector=()=>({})
openCase(2);$('practice').onclick();assert(modal.open)
$('cancelAttempt').onclick();assert(!modal.open);assert(session)
$('practice').onclick();$('replaceAttempt').onclick()
assert.equal(training,2);assert(!session);assert.equal(moves.length,0);assert.equal(elapsed,0)
assert.notEqual(snapshot(),pending)
openCase(3);$('focusF').onclick();$('focusF').onclick();playPause();drain();$('practice').onclick()
assert.equal(training,3);assert.equal(view,0);assert(!bottomSolved())
console.log('OK: F2L repeat, full colors, switch during playback, cancel and replace')
console.log('OK: executor, inverse, wide turns, rotations, step, pause, loop, session and practice')
`)
eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
vibrate=false
const seen=new Set()
assert.equal(casesF.length,41)
for(const [i,[group,a,b]] of casesF.entries()){
 study=i;training=i
 assert.notEqual(a,b)
 init()
 const protectedState=()=>JSON.stringify(pieces.filter(p=>p.structure&&!p.pair))
 const fixed=protectedState()
 setupF().forEach(turn)
 assert.equal(protectedState(),fixed)
 assert(!bottomSolved())
 const signatures=[]
 for(let j=0;j<4;j++){
  signatures.push(JSON.stringify(pieces.filter(p=>p.pair)))
  parseAlg('U').forEach(turn)
 }
 seen.add(signatures.sort()[0])
 for(const alg of [a,b]){
  init();setupF().forEach(turn);moves=[]
  parseAlg(alg).forEach(m=>finish(m,false))
  assert(done,alg);assert.equal(statusF(i),1)
  parseAlg('x y').forEach(turn);assert(bottomSolved())
  parseAlg('D').forEach(turn);assert(!bottomSolved())
 }
}
assert.equal(seen.size,41)
console.log('OK: 41 distinct F2L cases, protected pieces, 82 solutions, rotations and progress')
`)
// v0.7 · Relógio e armazenamento isolados do navegador.
{
let clock=0,saved={}
const performance={now:()=>clock}
const localStorage={getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v}
eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
draw=resize=()=>{};vibrate=false;orient();init()
library.close=()=>{};showF=()=>{}
$('stage').classList={add(){},remove(){}}
assert.equal(metrics([2,1,3,4]).median,2.5)
assert.equal(metrics([1,3]).sd,1)
assert.equal(metrics([]).mean,undefined)
assert.deepEqual(difficult(),[])
const oldPieces=pieces
const tableX=buildCrossTable()
console.log('Cross BFS',tableX.size,tableX.offsets)
assert.equal(tableX.size,190080)
assert.equal(tableX.offsets.length,10)
assert.deepEqual(tableX.offsets.slice(1).map((end,i)=>end-tableX.offsets[i]),[1,15,158,1394,9809,46381,97254,34966,102])
const origPalette=palette
$('ollLibrary').close=()=>{}
for(let d=1;d<=8;d++){
 const color=(d+1)%6
 startCross(faceColors(color,0)||faceColors(color,2),d)
 assert.equal(started,null)
 assert.equal(tableX.read().key,rec.key)
 assert.equal(rec.path.length,d)
 const originalKey=rec.key
 for(const m of rec.path){
  const move={i:m.i,l:m.l,a:m.a===2?1:m.a}
  finish(move,false)
  if(m.a===2)finish(move,false)
 }
 assert(done&&rec.ended&&crossCost(moves)===d)
 assert.equal(tableX.read().key,tableX.root)
 newCross(true);assert.equal(rec.key,originalKey)
 newCross();assert.notEqual(rec.key,originalKey)
 $('exitR').onclick()
 assert(palette===origPalette&&pieces===oldPieces&&!rec)
}
const originalX=pieces
assert.equal(crossRows.length,8)
assert.equal(eightSet().size,1)
assert.equal(crossStats(crossRows).optimal,8)
assert(crossRows.every(validCrossRow))
const savedEight=crossRows[7]
startCross(faceColors(savedEight.bottom,savedEight.front),8,savedEight.key)
assert.equal(rec.table.read().key,savedEight.key)
$('helpR').onclick()
rec.path.forEach(m=>finish(m,false))
assert(crossRows.at(-1).help)
assert.equal(eightSet().size,1)
for(let i=1;i<102;i++){
 newCross()
 assert(!eightSet().has(rec.key))
 rec.path.forEach(m=>finish(m,false))
}
assert.equal(eightSet().size,102)
assert.equal(JSON.parse(saved[crossLogKey]).length,110)
newCross();assert.equal(tableX.distance[rec.key],8)
$('exitR').onclick()
assert.equal(crossRows.length,110)
assert.equal(attempts.length,0)
assert.equal(crossStats([{ms:800,cost:4,depth:3},{ms:700,cost:3,depth:3}]).extra,0.5)
console.log('OK: saved cross replay, assisted solves, all 102 distance-eight states and stats')
assert.equal(inspectionTime(15000,15).late,false)
assert.equal(inspectionTime(15001,15).late,true)
assert.equal(inspectionTime(31000,0).late,false)
assert.equal(planScore(['R2','U'],"R' R' U"),2)
assert.equal(planScore(['R','U','F'],"R D F"),1)
assert.equal(inspectionNote({}),"")
for(const limit of [0,8,15,30]){
 const prev=clock
 startCross(origPalette,3,null,limit)
 assert(inspecting())
 rec.plan=rec.path.map(labelMove)
 clock+=limit*1000+1000
 runCross(clock)
 assert(!inspecting())
 const first=started
 clock+=500
 runCross(clock);assert.equal(started,first)
 rec.path.forEach(m=>finish(m,false))
 const row=crossRows.at(-1)
 assert.equal(row.ms,500)
 assert.equal(row.inspection,limit*1000+1000)
 assert.equal(planScore(row.plan,row.line),3)
 assert.equal(row.help,false)
 newCross(true);assert(inspecting()&&!rec.plan.length)
 $('exitR').onclick()
 assert(!inspecting())
 clock=prev
}
console.log('OK: inspection deadlines, independent timers, prefix comparison and resets')
init();turn(parseAlg('D')[0])
assert(tableX.read().digits.every((n,i)=>tableX.pairs[n][0]===3&&n!==tableX.goal[i]))
for(let i=0;i<250;i++){
 const testMoves=parseAlg("R U F2 B' L D2 U' L2 F D")
 for(let k=0;k<15;k++)turn(testMoves[(i*7+k*3+k*i)%testMoves.length])
 const route=tableX.solve(tableX.read().key)
 for(const m of route)turn(m)
 assert.equal(tableX.read().key,tableX.root)
 assert(pieces.filter(b=>b.stick.length===2&&b.stick.some(s=>s.color===3)).every(b=>b.stick.every(s=>s.n[s.color>>1]===(s.color%2?-1:1))))
}
pieces=originalX
console.log('OK: cross, 8 depths, color selection, HTM, misalignment, repeat and restore')
// Regras de revisão testadas sem relógio nem navegador.
assert(reviewPolicy.valid({due:0,step:4}))
for(const bad of [null,{}, {due:1,step:-1},{due:2,step:5},{due:1.5,step:1}])assert(!reviewPolicy.valid(bad))
const scheduled=Object.freeze({step:3,due:200})
assert.deepEqual(reviewPolicy.enroll(undefined,1,100),{step:0,due:101})
assert.deepEqual(reviewPolicy.enroll(scheduled,2,100),{step:0,due:100})
assert.equal(reviewPolicy.enroll(scheduled,0,100),null)
assert.equal(reviewPolicy.grade(scheduled,true,150),scheduled)
assert.deepEqual(reviewPolicy.grade(scheduled,false,150),{step:0,due:151})
assert.deepEqual(reviewPolicy.queue(allOLL,{27:{due:8},line:{due:9},dot:{due:2}},8).map(c=>c.id),['dot',27])
const piCase=ollCases[1]
let day=100
for(const interval of [1,3,7,15,30,30]){
 gradeOLL(piCase,true,day)
 assert.equal(scheduleOLL[22].due,day+interval)
 gradeOLL(piCase,true,day)
 assert.equal(scheduleOLL[22].due,day+interval)
 assert(!dueOLL(day).includes(piCase))
 day+=interval
 assert(dueOLL(day).includes(piCase))
}
gradeOLL(piCase,false,day)
assert.deepEqual(scheduleOLL[22],{step:0,due:day+1})
enrollOLL(piCase,0)
assert.equal(scheduleOLL[22],undefined)
$('ollLibrary').close=()=>{}
const oldBase=base, oldMoves=moves
beginReview([piCase])
assert($('answerR').hidden)
parseAlg(piCase.alg).forEach(m=>finish(m,false))
assert(rec.ended&&done)
assert.equal(scheduleOLL[22].due,todayOLL()+1)
assert.equal(attempts.length,0)
exitRec()
assert(pieces===oldPieces&&base===oldBase&&moves===oldMoves)
console.log('OK: OLL review schedule, early practice, reset, isolation and restore')
startRec(nCases)
assert.equal(started,0)
assert(!$('title').textContent.includes('PAR'))
assert($('answerR').hidden)
clock=2500;finish(parseAlg('D')[0],false)
if(!done){
 finish(parseAlg("D'")[0],true)
 assert.equal(started,0)
 assert.equal(rec.first,2500)
}
clock=3000
if(!done)$('nextR').onclick()
assert.equal(attempts.length,1)
endRec(true);assert.equal(attempts.length,1)
const prev=training
$('nextR').onclick()
assert.notEqual(training,prev)
$('helpR').onclick();assert.equal(rec.help,1)
$('helpR').onclick();assert($('answerR').textContent.includes(rec.solution))
const retry=rec.solution
endRec(true);$('helpR').onclick()
assert.equal(retry,rec.solution)
assert.equal(rec.help,0)
for(const i of nCases){
 rec.pool=[i];newRound()
 assert.equal(training,i);assert(!bottomSolved())
 const alg=rec.solution
 clock+=1500
 for(const m of parseAlg(alg)){
  if(done)break
  finish(m,false)
 }
 assert(done&&rec.ended,alg)
 assert.equal(attempts.at(-1).ms,1500)
 assert.equal(attempts.at(-1).first,1500)
}
assert.equal(JSON.parse(saved[recKey]).length,43)
assert(difficult().includes(attempts[1].i))
exitRec();assert.equal(pieces,oldPieces);assert.equal(rec,null)
console.log('OK: recognition, 41 cases, clock, hints, skip, repeat, review, stats, local history, restore')
`)
}
// v0.8 · Preparação, cronômetro e histórico manual.
{
let clock=0,arm,cache={}
const performance={now:()=>clock},setTimeout=(f,ms)=>{assert.equal(ms,350);arm=f;return 1},clearTimeout=()=>{arm=null}
const localStorage={getItem:k=>cache[k],setItem:(k,v)=>cache[k]=v}
eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
draw=resize=showF=()=>{};vibrate=false;orient();init()
const cl={add(){},remove(){},toggle(){}}
$('stage').classList=padP.classList=cl
$('alg').value="U R";$('rate').value=1
finish(parseAlg("D")[0],false)
const old=JSON.stringify(pieces)
openPhysical(0,false)
for(const i of nCases){
 prepareP(i,false);assert(solved());program.forEach(turn)
 const expected=JSON.stringify(pieces)
 prepareP(i,true);assert.equal(JSON.stringify(pieces),expected);assert(!bottomSolved())
 parseAlg(casesF[i][1]).forEach(turn);assert(solved())
 init();parseAlg("U R U R' U R U2 R'").forEach(turn);assert(bottomSolved())
 program.forEach(turn);assert(!bottomSolved())
 parseAlg(casesF[i][1]).forEach(turn);assert(bottomSolved())
}
$('readyP').onclick();assert(!bottomSolved())
holdP(3);releaseP(3);assert.equal(physical.phase,'ready')
holdP(5);arm();releaseP(5);clock=8143;stopP()
assert.equal(physical.ms,8143);gradeP(true);gradeP(false)
assert.equal(physicalRows.length,1)
$('retryP').onclick();assert.equal(physical.i,40)
$('readyP').onclick();$('hintP').onclick();holdP(6);arm();releaseP(6)
clock+=5000;stopP();gradeP(false)
assert.equal(physicalRows[1].help,1);assert(physicalRows[1].skip)
assert.equal(JSON.parse(cache[physicalKey]).length,2)
assert.equal(attempts.length,0)
$('anotherP').onclick();assert.notEqual(physical.i,40)
closePhysical();assert.equal(JSON.stringify(pieces),old);assert.equal($('alg').value,'U R')
console.log('OK: physical mode, 41 setups, different top layer, hold, time, manual results, separate storage, restore')
`)
}
// v0.8.1 · Orientações rígidas e referência física do Par 10.
{
let stored=null
const localStorage={getItem:k=>k==='cubelab.orientation.v1'?stored:null}
eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
const seen=new Set()
assert.deepEqual(palette,[3,2,4,5,0,1])
assert.equal(faceColors(5,3)[0],1)
for(let d=0;d<6;d++)for(let f=0;f<6;f++){
 const plan=faceColors(d,f)
 if((d>>1)===(f>>1)){assert.equal(plan,null);continue}
 assert.equal(new Set(plan).size,6)
 assert.equal(plan[3],d);assert.equal(plan[4],f)
 assert.equal(dot(cross(vectorsC[plan[0]],vectorsC[plan[2]]),vectorsC[plan[4]]),1)
 stored=JSON.stringify([d,f]);palette=loadColors();assert.deepEqual(palette,plan)
 seen.add(plan.join(''));syncColors()
 assert(groupsF[1].startsWith(namesC[d]))
 assert($('physicalColors').textContent.includes(namesC[f]))
}
assert.equal(seen.size,24)
for(stored of ['bad','[0,1]','[5,5]','[6,2]','[null,4]'])assert.deepEqual(loadColors(),[3,2,4,5,0,1])
palette=loadColors();syncColors()
init();inverse(parseAlg(casesF[9][1])).forEach(turn)
function sticker(pos,axis){
 const piece=pieces.find(b=>b.p.every((x,i)=>x===pos[i]))
 return palette[piece.stick.find(s=>s.n[axis]===1).color]
}
const front=[],right=[],top=[]
for(const row of [1,0,-1])for(const col of [-1,0,1]){
 front.push(sticker([col,row,1],2))
 right.push(sticker([1,row,-col],0))
 top.push(sticker([col,1,-row],1))
}
assert.deepEqual(front,[2,3,0,0,0,1,0,0,1])
assert.deepEqual(right,[5,3,4,4,3,3,4,3,3])
assert.deepEqual(top,[1,4,3,0,4,4,0,0,3])
console.log('OK: 24 orientations, invalid pairs, persistence, Par 10 photo (27 stickers)')
`)
}

eval(script.slice(0,script.lastIndexOf('orient();init();resize()'))+`
assert.equal(streakCount([5,6,6,7],7),3)
assert.equal(streakCount([4,5,6],7),3)
assert.equal(streakCount([5],7),0)
recordF(9,2)
assert.equal(pickReviews()[0],9)
recordF(9,3)
assert(!pickReviews().includes(9))
orient();init()
const original=pieces, originalCam=camera
Object.assign($('heroCube'),{clientWidth:300,clientHeight:300,getContext:()=>({setTransform(){}})})
atHome=true;heroPieces=[];orbitField=()=>{};density=()=>1
draw=()=>{assert.equal(pieces,heroPieces);assert.equal(camera.length,3)}
sizeDash()
assert(heroCam)
assert.equal(original,pieces)
assert.equal(originalCam,camera)
console.log('Cosmos OK')
`)

