(()=>{
'use strict'
const base='https://gkavcpiberiwixcqhyec.supabase.co',key='sb_publishable_uks_s_lba5ATuVs2VW4w9Q_LYOaw9mb'
const web='http://127.0.0.1:8765/',native='com.matheusgdo.cubelab://login-callback/'
const dest=devicePreview?native:web
const allowed=devicePreview||location.origin+'/'===web
const pending='cubelab.google.pending.v1'
let sync=null,api=null,profile=null,msg='',working=false
function refresh(){
 if(modal.open&&$('cloudMsg'))accountView()
}
function display(){
 const button=$('loginA')
 if(!button)return
 if(!$('clDocs')){
  const links=document.createElement('div')
  links.id='clDocs';links.className='clLinks'
  for(const [k,[title,body]] of Object.entries(cubeDocs)){
   const item=document.createElement('button')
   item.textContent=title
   item.onclick=()=>{
    panel(title,'<div class="clText">'+body+'</div><button id="clReturn" class="wide">Voltar para Conta</button>')
    modal.scrollTop=0
    $('clReturn').onclick=()=>{accountView();$('clDocs').querySelectorAll('button')[k==='termos'?1:0].focus()}
   }
   links.append(item)
  }
  $('privacyA').before(links)
  if(devicePreview){const version=document.createElement('p');version.textContent='CubeLab Android · 1.1.4';version.style.textAlign='center';links.after(version)}
 }
 button.disabled=working
 button.textContent=working?'Aguarde…':profile?'Sair desta conta':'Entrar com Google'
 $('cloudMsg').textContent=msg||(profile?'Conta Google conectada.':'O login salva seu nome no CubeLab. Os treinos continuam locais.')
 button.onclick=profile?logout:login
 if(profile){
  sync?.draw()
  $('privacyA').hidden=false
  $('privacyA').disabled=working
  $('privacyA').onclick=()=>privacyPanel({api,id:profile.id,email:profile.email,sync,back:accountView,reset:()=>devicePreview?cubeNative('restart'):location.reload()})
  $('whoA').textContent=profile.name
  drawCard(profile.name,profile.photo)
  modal.querySelector('.tag').textContent='● Google · '+profile.email
  $('editA').hidden=true
  if($('guestA'))$('guestA').hidden=true
 }
}
window.renderLogin=display
function busy(v){working=v;display()}
async function login(){
 if(working)return
 if(!allowed){msg='Para entrar no notebook, use o iniciador local incluído no ZIP. O arquivo avulso funciona no modo convidado.';display();return}
 if(!api){msg='Confira o armazenamento do navegador e reabra o app.';display();return}
 msg='Verificando a disponibilidade do Google…';busy(true)
 try{
  if(!crypto.subtle)throw Error()
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000)
  let res
  try{res=await fetch(base+'/auth/v1/settings',{headers:{apikey:key},signal:controller.signal,cache:'no-store'})}finally{clearTimeout(timer)}
  if(!res.ok)throw Error()
  if(!(await res.json()).external?.google){msg='O Google ainda está desativado no servidor. Você pode continuar treinando como convidado.';return}
  const {data,error}=await api.auth.signInWithOAuth({provider:'google',options:{redirectTo:dest,skipBrowserRedirect:true,queryParams:{prompt:'select_account'}}})
  if(error||!data.url||new URL(data.url).origin!==base||!data.url.includes('code_challenge_method=s256'))throw Error()
  localStorage.setItem(pending,JSON.stringify({at:Date.now(),id:data.flowId}))
  msg='Conclua o login no navegador. Se cancelou, tente de novo.'
  if(devicePreview)prompt('cubelab:oauth',data.url)
  else location.assign(data.url)
 }catch{msg='Não foi possível iniciar o login. Confira a internet e tente novamente.'}
 finally{busy(false)}
}
async function readUser(session){
 if(!session)return
 const {data,error}=await api.auth.getUser()
 if(error||!data.user)throw Error()
 const u=data.user,m=u.user_metadata||{}
 const name=(String(m.full_name||m.name||'Cubista').trim()||'Cubista').slice(0,32)
 let photo=''
 try{
  const url=new URL(m.avatar_url||m.picture)
  if(url.protocol==='https:'&&/^lh[0-9]+\.googleusercontent\.com$/.test(url.hostname)&&!url.username&&!url.password)photo=url.href
 }catch{}
 sync?.stop()
 profile={id:u.id,name,photo,email:u.email||'Conectado'}
 sync=cubeSync(api,base,key,u.id,profile.email,refresh)
 try{
  const q=()=>api.from('cubelab_profiles').select('display_name').eq('user_id',u.id).maybeSingle()
  let row=await q()
  if(row.error)throw Error()
  if(!row.data){
   const saved=await api.from('cubelab_profiles').insert({display_name:name})
   if(saved.error&&saved.error.code!=='23505')throw Error()
   row=await q()
  }
  if(!row.data?.display_name)throw Error()
  profile.name=row.data.display_name
  msg=''
 }catch{msg='Login concluído. Perfil online pendente. Reabra o app com internet para tentar de novo.'}
}
async function logout(){
 if(working)return
 busy(true)
 try{
  const {error}=await api.auth.signOut({scope:'local'})
  if(error)throw error
  profile=null;localStorage.removeItem(pending);msg='Sessão encerrada neste aparelho. O progresso local foi preservado.';refresh();cubeNote('Sessão encerrada. Treinos locais preservados.')
 }catch{msg='Não foi possível sair. Confira sua conexão e tente novamente.'}
 finally{busy(false)}
}
let handling=false
async function finish(raw){
 if(handling||!api)return
 const url=new URL(raw)
 if(url.origin!==new URL(dest).origin||url.protocol+ '//' +url.host+url.pathname!==dest)return
 const code=url.searchParams.get('code')
 if(!code&&!url.searchParams.has('error')&&!url.hash.includes('error='))return
 handling=true
 if(!devicePreview)history.replaceState(null,'','/')
 busy(true)
 try{
  const flow=JSON.parse(localStorage.getItem(pending));localStorage.removeItem(pending)
  if(!flow||Date.now()-flow.at>900000||!code||code.length>512)throw Error()
  const {data,error}=await api.auth.exchangeCodeForSession(code,flow.id?{flowId:flow.id}:undefined)
  if(error||!data.session)throw Error()
  await readUser(data.session)
 }catch{msg='Login cancelado ou expirado. Inicie novamente pela aba Conta.'}
 finally{
  handling=false;busy(false)
  if(atHome&&!modal.open)accountView()
  else refresh()
 }
}
window.cubeLoginReturn=finish
if(!allowed)return
async function initLogin(){
 try{
  const storage={
   getItem:k=>localStorage.getItem(k),removeItem:k=>localStorage.removeItem(k),
   setItem(k,v){
    if(k==='cubelab.auth.v1'){const obj=JSON.parse(v);delete obj.provider_token;delete obj.provider_refresh_token;v=JSON.stringify(obj)}
    localStorage.setItem(k,v)
   }
  }
  api=createCubeClient(base,key,{auth:{storage,storageKey:'cubelab.auth.v1',detectSessionInUrl:false,flowType:'pkce',persistSession:true,autoRefreshToken:true}})
  api.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT'){
   sync?.stop();sync=null;localStorage.removeItem('cubelab.sync.4');profile=null;refresh()
  }})
  if(!devicePreview&&(/[?&](code|error)=/.test(location.search)||location.hash.includes('error='))){await finish(location.href);return}
  const {data}=await api.auth.getSession()
  if(data.session&&!handling){busy(true);await readUser(data.session)}
 }catch{msg='Sessão não verificada. O treino offline segue disponível.'}
 finally{if(!handling)busy(false)}
}
addEventListener('online',async()=>{
 if(!api||profile||working||handling)return
 busy(true)
 try{const {data}=await api.auth.getSession();if(data.session)await readUser(data.session)}
 catch{msg='Conexão pendente. Seus treinos continuam locais.'}
 finally{busy(false)}
})
initLogin()
})()
