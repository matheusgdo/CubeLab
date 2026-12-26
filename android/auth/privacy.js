// A exclusão exige uma sessão recente validada pelo banco.
function privacyPanel({api,id,email,back,sync,reset}){
 cardPanel('Privacidade',
  '<h3 id="privacyEmail"></h3><p>O CubeLab guarda seu nome, níveis, revisões, dias e tentativas na nuvem quando você usa a conta e ativa a sincronização.</p>'+
  '<button class="wide" id="savePrivacy">Backup e restauração</button>'+
  '<h3>Excluir conta do CubeLab</h3><p>Isso apaga a conta do CubeLab e os treinos na nuvem. Também remove o perfil local, todas as preferências e os treinos deste aparelho, inclusive os de convidado, e a cópia inicial desta conta.</p>'+
  '<p>Sua conta Google, arquivos exportados e cópias locais em outros aparelhos permanecem. Feche outras abas do CubeLab antes de prosseguir.</p>'+
  '<p>É necessário ter entrado nos últimos 10 minutos. Se precisar, saia e entre novamente.</p>'+
  '<label for="eraseWord">Digite EXCLUIR para continuar</label><input type="text" id="eraseWord" autocomplete="off" spellcheck="false">'+
  '<p id="eraseInfo" role="status"></p><button id="eraseNow" class="wide danger" disabled>Excluir definitivamente</button>'+
  '<button id="privacyBack" class="wide">Voltar para Conta</button>')
 $('privacyEmail').textContent=email
 $('privacyBack').onclick=back
 $('savePrivacy').onclick=transferMenu
 const word=$('eraseWord'),btn=$('eraseNow'),info=$('eraseInfo')
 word.oninput=()=>{btn.disabled=word.value!=='EXCLUIR'}
 btn.onclick=async()=>{
  if(btn.disabled||word.value!=='EXCLUIR')return
  if(!await cubeAsk({title:'Excluir conta CubeLab?',user:email,body:'A conta, os dados na nuvem e os treinos deste aparelho serão apagados permanentemente. Esta ação não pode ser desfeita.',action:'Excluir conta',danger:true}))return
  if(!word.isConnected||word.value!=='EXCLUIR')return
  const controls=[...modal.querySelectorAll('button,input')]
  const lock=e=>e.preventDefault()
  modal.addEventListener('cancel',lock)
  controls.forEach(c=>c.disabled=true)
  info.textContent='Verificando a sessão…'
  let deleted=false
  try{
   const {data:{session}}=await api.auth.getSession()
   if(session?.user.id!==id)throw Error('session')
   const {data,error}=await api.rpc('cubelab_delete_self',{confirmation:word.value,expected_user:id}).abortSignal(AbortSignal.timeout(20000))
   if(error||data!==true)throw Error(error?.message||'failed')
   deleted=true
   sync.stop()
   let partial=false
   try{await sync.forget()}catch{partial=true}
   try{await api.auth.signOut({scope:'local'})}catch{}
   try{
    const current=JSON.parse(localStorage.getItem('cubelab.auth.v1')||'null')
    if(current&&current.user?.id!==id)throw Error('session')
    for(const k of [...Object.keys(transferRules),localCardKey,'cubelab.sync.4','cubelab.auth.v1','cubelab.auth.v1-code-verifier','cubelab.google.pending.v1'])localStorage.removeItem(k)
   }catch{partial=true}
   await cubeAsk({title:'Conta excluída',body:partial?'Confira e limpe os dados locais restantes nas configurações do aparelho.':'Os arquivos exportados e as cópias de outros aparelhos permanecem.',info:true,action:'Concluir'})
   reset()
  }catch(e){
   info.textContent=deleted?'Conta excluída na nuvem. Feche o app e confira os dados locais.':e.message==='recent_login_required'?'Saia e entre novamente com Google. Depois volte a Privacidade.':'Não foi possível confirmar a exclusão. Confira sua conta e sua conexão.'
   word.value=''
  }finally{
   modal.removeEventListener('cancel',lock)
   controls.forEach(c=>c.disabled=false);btn.disabled=true
  }
 }
}
