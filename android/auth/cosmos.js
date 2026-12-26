;(()=>{
 const icons={
 cloud:'M7 18H6a5 5 0 0 1-1-9.9A7 7 0 0 1 18.5 10 4 4 0 0 1 18 18h-1M12 21V11m-4 4 4-4 4 4',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',
 ok:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
 warn:'M12 7v6m0 3v.5M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
 shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 12l3 3 5-6',
 restore:'M3 4v6h6M3 10a9 9 0 1 1 2 8M12 7v5l3 2'
 }
 const svg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>'
 let noteTimer
 window.cubeNote=(message,kind='ok')=>{
  let box=document.getElementById('cosmosNote')
  if(!box){
   box=document.createElement('div');box.id='cosmosNote';box.setAttribute('role','status');box.setAttribute('popover','manual')
  }
  clearTimeout(noteTimer)
  if(box.hidePopover&&box.isConnected)box.hidePopover()
  ;(box.showPopover?document.body:document.querySelector('dialog[open]')||document.body).append(box)
  box.className='show '+kind
  box.innerHTML=svg(kind==='ok'?'ok':'warn')
  box.append(document.createTextNode(message))
  box.showPopover?.()
  noteTimer=setTimeout(()=>box.remove(),kind==='ok'?3400:5200)
 }
 window.cubeAsk=({title,body,action,user,counts,danger=false,info=false})=>new Promise(resolve=>{
  if(document.getElementById('cosmosAsk'))return resolve(false)
  const d=document.createElement('dialog')
  d.id='cosmosAsk';d.className=danger?'danger':''
  d.setAttribute('aria-labelledby','cTitle');d.setAttribute('aria-describedby','cText')
  d.innerHTML='<div class="cHeading"><div class="cGlyph">'+svg(danger?'warn':counts?'cloud':info?'ok':'restore')+'</div><h2 id="cTitle"></h2></div><p id="cUser"></p><div id="cCounts" aria-label="Tentativas"></div><p id="cSafe">'+svg('shield')+'Vamos salvar uma cópia local antes de combinar os treinos.</p><p id="cText"></p><div class="cBtns"><button id="cNo">Cancelar</button><button id="cGo"></button></div>'
  const get=id=>d.querySelector('#'+id)
  get('cTitle').textContent=title;get('cText').textContent=body
  get('cUser').hidden=!user;get('cUser').textContent=user||''
  get('cCounts').hidden=get('cSafe').hidden=!counts
  if(counts)counts.forEach((n,i)=>{
   const card=document.createElement('div')
   card.innerHTML=svg(['phone','cloud','ok'][i])+'<b></b><small>'+['Aparelho','Nuvem','Após combinar'][i]+'</small>'
   card.querySelector('b').textContent=String(n);get('cCounts').append(card)
  })
  get('cGo').textContent=action
  get('cNo').hidden=info
  if(info)get('cGo').style.gridColumn='1 / -1'
  get(info?'cGo':'cNo').autofocus=true
  get('cNo').onclick=()=>d.close()
  get('cGo').onclick=()=>d.close('yes')
  d.addEventListener('close',()=>{d.remove();resolve(d.returnValue==='yes')},{once:true})
  document.body.append(d);d.showModal()
 })
 window.cubeAfterRestart=message=>{try{sessionStorage.setItem('cubelab.notice',message)}catch{}}
 try{
  const note=sessionStorage.getItem('cubelab.notice')
  sessionStorage.removeItem('cubelab.notice')
  if(note)setTimeout(()=>cubeNote(note),300)
 }catch{}
})()
