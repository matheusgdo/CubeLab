// Conversão entre o backup CubeLab-1 e as tabelas da Beta 2.
function cubeSync(api,base,key,uid,email,refresh){
 const F='cubelab.f2l.v1',D='cubelab.days',modes={recognition:recKey,physical:physicalKey,cross:crossLogKey}
 const meta='cubelab.sync.4', owner=()=>JSON.parse(localStorage.getItem(meta)||'{}')
 const enabled=()=>owner().uid===uid
 const state=()=>checkTransfer(cubeBackup()).data
 const memory=k=>JSON.stringify(k)
 const equal=(a,b)=>memory(a)===memory(b)
 const cases=[...casesF.map((c,i)=>['f2l',String(i+1),c[1]]),...lastLayerCases.map(c=>[c.pll?'pll':'oll',String(c.id),String(c.id)])]
 let hasCopy=false,closed=false,running=false,timer,again=false,notice='',lastPull=0,abort
 const assert=()=>{if(closed||JSON.parse(localStorage.getItem('cubelab.auth.v1')||'null')?.user?.id!==uid)throw Error('session')}
 const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x
 async function identifier(text){
  const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))
  bytes[6]=(bytes[6]&15)|128;bytes[8]=(bytes[8]&63)|128
  return Array.from(bytes.slice(0,16),(b,i)=>([4,6,8,10].includes(i)?'-':'')+b.toString(16).padStart(2,'0')).join('')
 }
 // Registros antigos não têm UUID. A ordem das propriedades JSON não afeta a identidade.
 async function histories(data){
  const entries=new Map()
  for(const [mode,k] of Object.entries(modes)){
   const list=data[k]||[]
   for(let i=0;i<list.length;i+=100){
    const batch=await Promise.all(list.slice(i,i+100).map(async details=>{
     const id=await identifier(memory([mode,canonical(details)]))
     return [id,{attempt_id:id,mode,details,duration_ms:details.ms,played_at:new Date(details.date).toISOString()}]
    }))
    for(const [id,row] of batch)entries.set(id,row)
   }
  }
  return entries
 }
 function check(data){
  return checkTransfer(memory({format:'CubeLab-1',created:Date.now(),data})).data
 }
 function unpack([levels,logs,days]){
  const data={[F]:{},[ollKey]:{},[scheduleKey]:{},[D]:days.map(x=>x.day_number)}
  for(const row of levels){
   const c=cases.find(([m,id])=>m===row.module&&id===row.case_id)
   if(!c)throw Error('schema')
   data[c[0]==='f2l'?F:ollKey][c[2]]=row.level
   if(row.review_step!=null)data[scheduleKey][c[2]]={step:row.review_step,due:row.due_day}
  }
  for(const l of logs){
   if(!Object.prototype.hasOwnProperty.call(modes,l.mode))throw Error('mode')
   ;(data[modes[l.mode]]??=[]).push(l.details)
  }
  return check(data)
 }
 const tuple=(data,m,k)=>[data[m==='f2l'?F:ollKey]?.[k]||0,m==='f2l'?null:data[scheduleKey]?.[k]?.step??null,m==='f2l'?null:data[scheduleKey]?.[k]?.due??null]
 async function combine(local,cloud,levels,previous){
  const data=JSON.parse(memory(local)),baseline={},add=[],update=[]
  const a=await histories(local),b=await histories(cloud)
  const logs=[...a.values()].filter(x=>!b.has(x.attempt_id))
  const union=new Map([...a,...b])
  for(const [mode,k] of Object.entries(modes)){
   const list=[...union.values()].filter(x=>x.mode===mode).sort((a,b)=>a.details.date-b.details.date||a.attempt_id.localeCompare(b.attempt_id))
   if(list.length||data[k])data[k]=list.map(x=>x.details)
  }
  const oldDays=new Set(cloud[D]),days=[...new Set(local[D]||[])].filter(d=>!oldDays.has(d)).map(day_number=>({day_number}))
  if(days.length||oldDays.size||data[D])data[D]=[...new Set([...oldDays,...local[D]||[]])].sort((a,b)=>a-b)
  for(const [module,case_id,k] of cases){
   const id=module+case_id,table=module==='f2l'?F:ollKey
   const row=levels.find(r=>r.module===module&&r.case_id===case_id)
   if(!row&&data[table]?.[k]===undefined)continue
   const l=tuple(local,module,k),r=tuple(cloud,module,k),prev=previous[id]
   let chosen
   if(!row||equal(r,prev))chosen=l
   else if(equal(l,prev)||equal(l,r))chosen=r
   else{
    const due=[l,r].filter(t=>t[2]!=null).sort((a,b)=>a[2]-b[2]||a[1]-b[1])[0]
    chosen=[Math.max(l[0],r[0]),due?.[1]??null,due?.[2]??null]
   }
   const [level,review_step,due_day]=baseline[id]=chosen
   ;(data[table]??={})[k]=level
   if(module!=='f2l'){
    if(review_step!=null)(data[scheduleKey]??={})[k]={step:review_step,due:due_day}
    else if(data[scheduleKey])delete data[scheduleKey][k]
   }
   const values={level,review_step,due_day}
   if(!row)add.push({module,case_id,...values})
   else if(!equal(chosen,r))update.push({module,case_id,revision:row.revision,values})
  }
  return {data:check(data),baseline,days,logs,add,update,counts:[a.size,b.size,union.size]}
 }
 // Banco local separado do armazenamento dos treinos. Só prossegue após o commit da cópia.
 async function snapshot(value){
  return new Promise((resolve,reject)=>{
   const req=indexedDB.open('CubeLabRecovery',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('initial')
   req.onerror=req.onblocked=()=>reject(Error('backup'))
   req.onsuccess=()=>{
    const db=req.result,tx=db.transaction('initial',value?'readwrite':'readonly'),store=tx.objectStore('initial')
    const result=store.get(uid)
    result.onsuccess=()=>{if(value==='forget')store.delete(uid);else if(value&&!result.result)store.add(value,uid)}
    tx.oncomplete=()=>{db.close();resolve(result.result||value)}
    tx.onabort=()=>{db.close();reject(Error('backup'))}
   }
  })
 }
 async function run(manual=false,retries=1){
  if(closed||(!manual&&!enabled()))return
  if(running){again=true;return}
  clearTimeout(timer)
  if(!navigator.onLine){notice='Offline · seus treinos ficam salvos aqui.';draw();return}
  running=true;notice='Combinando treinos…';draw()
  let repeat=false
  try{
   const {data:{session}}=await api.auth.getSession()
   assert()
   if(session?.user.id!==uid)throw Error('session')
   const current=localStorage.getItem(meta),first=!enabled(),local=state()
   const guard=()=>{
    assert()
    if(current!==localStorage.getItem(meta)||!equal(local,state()))throw Error('changed')
   }
   async function rest(table,query,method='GET',payload){
    guard()
    abort=new AbortController()
    const timeout=setTimeout(()=>abort.abort(),15000)
    try{
     const res=await fetch(base+'/rest/v1/cubelab_'+table+'?'+query,{
      method,cache:'no-store',signal:abort.signal,
      headers:{apikey:key,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json',Prefer:'return=representation'},
      body:payload?memory(payload):undefined
     })
     if(!res.ok)throw Error(res.status===409?'changed':'network')
     const rows=await res.json()
     if(!Array.isArray(rows))throw Error('schema')
     return rows
    }finally{clearTimeout(timeout)}
   }
   async function read(table,order){
    const rows=[]
    for(;;){
     const batch=await rest(table,'select=*&user_id=eq.'+encodeURIComponent(uid)+'&order='+order+'&limit=500&offset='+rows.length)
     if(batch.some(r=>r.user_id!==uid))throw Error('session')
     rows.push(...batch)
     if(batch.length<500)return rows
    }
   }
   const levels=await read('progress','module,case_id'),events=await read('attempts','attempt_id'),dates=await read('days','day_number')
   const cloud=unpack([levels,events,dates])
   const merged=await combine(local,cloud,levels,first?{}:owner().baseline||{})
   guard()
   if(first){
    const [a,b,total]=merged.counts
    if(!await cubeAsk({title:'Combinar treinos?',action:'Combinar treinos',user:email,counts:[a,b,total],body:'O total de tentativas inclui treinos de convidados e conta cada registro uma vez. Os próximos treinos serão sincronizados automaticamente.'})){notice='Sincronização desativada.';return}
    guard()
    await snapshot({local,cloud,created:Date.now()});hasCopy=true
   }
   const insert=async(table,rows)=>{
    for(let i=0;i<rows.length;i+=100){
     const part=rows.slice(i,i+100)
     if((await rest(table,'','POST',part)).length!==part.length)throw Error('changed')
    }
   }
   await insert('attempts',merged.logs)
   await insert('days',merged.days)
   await insert('progress',merged.add)
   for(const x of merged.update){
    const q='user_id=eq.'+uid+'&module=eq.'+x.module+'&case_id=eq.'+encodeURIComponent(x.case_id)+'&revision=eq.'+x.revision
    if((await rest('progress',q,'PATCH',x.values)).length!==1)throw Error('changed')
   }
   guard()
   try{
    if(!equal(local,merged.data))replaceProgress(merged.data)
    localStorage.setItem(meta,memory({uid,baseline:merged.baseline,at:Date.now()}))
   }catch(e){replaceProgress(local);throw Error('space')}
   const d=merged.data
   progressF=d[F]||{};ollProgress=d[ollKey]||{};scheduleOLL=d[scheduleKey]||{}
   attempts=d[recKey]||[];physicalRows=d[physicalKey]||[];crossRows=d[crossLogKey]||[];daily=d[D]||[]
   lastPull=Date.now();notice='Sincronizado'
   if(manual)cubeNote(first?'Treinos combinados. Sincronização ativa.':'Treinos sincronizados.')
   if(atHome)paintDash()
   if(modal.open&&$('cloudMsg'))refresh()
  }catch(e){
   repeat=e.message==='changed'&&retries>0&&enabled()
   notice=e.message==='space'||e.message==='backup'?'Confira o espaço para salvar a cópia.':'Sincronização pendente. Confira a conexão e tente novamente.'
   if(!closed&&!repeat&&manual)cubeNote(notice,'bad')
  }finally{
   running=false;draw()
   if(!closed&&(again||repeat)){again=false;schedule(1200,retries-1)}
  }
 }
 function schedule(ms=2000,retries=1){
  if(closed||!enabled())return
  clearTimeout(timer)
  if(!running){notice=navigator.onLine?'Alterações pendentes':'Offline · treino salvo no aparelho';draw()}
  timer=setTimeout(()=>run(false,retries),ms)
 }
 async function recover(){
  try{
   const saved=await snapshot()
   assert()
   if(!saved){cubeNote('Ainda não há cópia anterior à combinação.','bad');return}
   if(!await cubeAsk({title:'Voltar à cópia inicial?',body:'O progresso deste aparelho será substituído pela cópia de '+new Date(saved.created).toLocaleString('pt-BR')+'. A sincronização será pausada. A nuvem não será alterada. Exporte os treinos atuais antes de continuar.',action:'Restaurar cópia',danger:true}))return
   assert()
   if(running){cubeNote('Aguarde a sincronização terminar.','warn');return}
   const old=state()
   check(saved.local)
   localStorage.removeItem(meta)
   clearTimeout(timer)
   try{replaceProgress(saved.local)}catch(e){replaceProgress(old);throw e}
   cubeAfterRestart('Cópia inicial restaurada. Sincronização pausada.')
   if(devicePreview)cubeNative('restart')
   else location.reload()
  }catch{cubeNote('Não foi possível recuperar a cópia. Confira o armazenamento.','bad')}
 }
 function draw(){
  const area=$('syncArea')
  if(!area||closed)return
  area.hidden=false
  const on=enabled(),at=on&&owner().at
  $('syncStatus').textContent=(notice||(on?'Sincronização ativa':'Combine os treinos deste aparelho com sua conta.'))+(at?' · Última sincronização em '+new Date(at).toLocaleString('pt-BR'):'')
  $('syncNow').textContent=running?'Sincronizando…':on?'Sincronizar agora':'Combinar treinos'
  $('syncNow').disabled=running
  $('syncNow').onclick=()=>run(true)
  $('syncPause').hidden=!on
  $('syncPause').disabled=running
  $('syncPause').onclick=()=>{clearTimeout(timer);localStorage.removeItem(meta);notice='Sincronização pausada.';draw();cubeNote(notice,'warn')}
  $('syncRestore').onclick=recover
  $('syncRestore').disabled=running
  $('syncRestore').hidden=!hasCopy
  const state=!navigator.onLine?'offline':running?'busy':!on?'paused':at&&notice==='Sincronizado'?'ok':'wait'
  area.dataset.state=state
  $('syncLabel').textContent=({offline:'Sem conexão',busy:'Sincronizando',paused:'Sincronização desativada',ok:'Em dia',wait:'Envio ou consulta pendente'})[state]
  $('syncLast').textContent=at?'Última sincronização em '+new Date(at).toLocaleString('pt-BR'):''
  $('syncStatus').textContent=state==='offline'?'Os treinos ficam neste aparelho.'+(on?' O envio será retomado ao reconectar.':''):state==='ok'?'Sincronizado':notice||(on?'Conferindo os dados da conta…':'Combine os treinos deste aparelho com sua conta.')
  $('syncNow').disabled=running||!navigator.onLine
 }
 function wake(){if(!document.hidden&&Date.now()-lastPull>60000)schedule(500)}
 function online(){draw();schedule(500)}
 function offline(){draw();if(enabled())cubeNote('Sem conexão. Os treinos ficam neste aparelho.','warn')}
 function changed(e){if(e.key===meta&&!enabled())location.reload()}
 addEventListener('online',online);addEventListener('offline',offline);addEventListener('storage',changed)
 document.addEventListener('visibilitychange',wake)
 const retry=setInterval(()=>{if(!document.hidden&&navigator.onLine&&!running&&enabled()&&Date.now()-lastPull>300000)schedule(500)},60000)
 window.cubeChanged=()=>schedule()
 snapshot().then(saved=>{if(saved){hasCopy=true;draw()}}).catch(()=>{})
 if(enabled())schedule(600)
 return {draw,forget:()=>snapshot('forget'),stop(){
  closed=true;clearTimeout(timer);clearInterval(retry);abort?.abort()
  removeEventListener('online',online);removeEventListener('offline',offline);removeEventListener('storage',changed)
  document.removeEventListener('visibilitychange',wake)
  window.cubeChanged=null
 }}
}
