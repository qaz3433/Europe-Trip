// The sign-in stays in this browser until the person signs out. Browser-only plans remain separate from the pair's plan.
const db=window.initSupabase('https://ebonlwusqzzbshgfgvtt.supabase.co','sb_publishable_f1OUesjJJmfKoJXLU6PoVw_05x0ubQp',{
 auth:{persistSession:true,storageKey:'andiamo.auth',detectSessionInUrl:false,autoRefreshToken:true}
})
let shared=null
// While a saved sign-in reopens: 'opening', or 'offline' if it could not.
let resuming=null
const words={
 edited:['Plan edited','已修改行程','Zmieniono plan'],
 booking:['Shared notes only. Do not enter PINs or access codes.','僅供共同記錄，請勿輸入 PIN 或存取代碼。','Wspólne notatki. Nie wpisuj kodów PIN ani kodów dostępu.'],
 login:['Sign in','登入','Zaloguj się'],logout:['Sign out','登出','Wyloguj się'],
 mail:['Email','電子郵件','E-mail'],password:['Password','密碼','Hasło'],
 info:['You stay signed in on this browser. On a shared computer, sign out when you finish. The shared plan is separate from your local plan.','這個瀏覽器會保持登入。使用公用電腦時，用完請登出。共同行程和本機行程分開儲存。','Ta przeglądarka zapamięta logowanie. Na wspólnym komputerze wyloguj się po zakończeniu. Wspólny plan jest oddzielony od lokalnego.'],
 denied:['Check your email, password and membership.','請確認信箱、密碼與成員名單。','Sprawdź e-mail, hasło i członkostwo.'],
 synced:['Shared plan · Synced','共同行程 · 已同步','Wspólny plan · Zsynchronizowano'],
 saving:['Saving…','儲存中…','Zapisywanie…'],
 failed:['Connection or access error','連線或存取失敗','Błąd połączenia lub dostępu'],
 opening:['Opening your shared plan…','正在開啟共同行程…','Otwieranie wspólnego planu…'],
 offline:['Shared plan could not open. What you see is only saved in this browser.','無法開啟共同行程，目前顯示的是只存在這個瀏覽器的版本。','Nie udało się otworzyć wspólnego planu. Widzisz wersję zapisaną tylko w tej przeglądarce.'],
 retry:['Try again','重試','Spróbuj ponownie'],
 conflict:['Newer version online. Save a copy before reloading.','雲端有更新。請先下載目前副本，再載入雲端版本。','Nowsza wersja online. Pobierz kopię przed odświeżeniem.'],
 reload:['Load latest','載入最新版','Wczytaj najnowszą wersję'],
 copy:['Download copy','下載副本','Pobierz kopię'],
 discard:['Discard unsaved changes?','要放棄未同步的修改嗎？','Odrzucić niezapisane zmiany?'],
 footer:['Shared with the other member. You stay signed in on this browser.','僅與另一位成員共用，這個瀏覽器會保持登入。','Plan dla dwóch osób. Ta przeglądarka pamięta logowanie.'],
 other:['Only your own vote can be changed.','只能更改自己的投票。','Możesz zmienić tylko swój głos.']
}
function say(k){return words[k][lang==='pl'?2:lang==='zh-Hant'?1:0]}
function cloudBar(){
 const bar=$('#cloud')
 if($('#restore-local'))$('#restore-local').hidden=!!shared
 if(!bar)return
 if(resuming&&!shared){bar.innerHTML=`<b role=status>${say(resuming)}</b>`+(resuming==='offline'?btn(say('retry'),'resumePlan()')+btn(say('logout'),'leaveCloud()'):'');return}
 bar.innerHTML=shared?`<b role=status>${people[shared.slot]} · ${say(shared.state)}</b>${['conflict','failed'].includes(shared.state)?btn(say('copy'),'copyPlan()')+btn(say('reload'),'reloadPlan()'):''}${btn(say('logout'),'leaveCloud()')}`:btn(icon('users')+say('login'),'loginBox()')
 if(!shared)lucide.createIcons({root:bar})
}
function loginBox(){
 modal(say('login'),`<form class=tripForm data-own onsubmit="connectPlan(event)"><p>${say('info')}</p><label>${say('mail')}<input name=email type=email autocomplete=username required></label><label>${say('password')}<input name=password type=password autocomplete=current-password required></label><button class=primary>${say('login')}</button><p role=alert></p></form>`)
}
function payload(){
 const {routes,v,comments,tripRecords={}}=s
 return JSON.stringify({routes,v,comments,tripRecords})
}
function checkPlan(plan){
 if(!plan)return
 if(!Array.isArray(plan.routes)||!plan.routes.length)throw Error()
 for(const a of plan.routes){
  if(typeof a.name!=='string'||!Array.isArray(a.stops))throw Error()
  if(![0,1,2,null].includes(a.mode)||![a.food,a.extras,a.travel??0].every(Number.isFinite))throw Error()
  for(const t of a.stops)if(!names.includes(t.n)||!names.includes(t.base)||!Number.isInteger(t.k)||![0,1,2].includes(t.hotel)||!t.prices.every(Number.isFinite))throw Error()
 }
 for(const pair of Object.values(plan.v))if(!Array.isArray(pair)||pair.length!==2||!pair.every(x=>[0,1,2].includes(x)))throw Error()
 for(const records of Object.values(plan.tripRecords||{}))if(!Array.isArray(records))throw Error()
 for(const list of Object.values(plan.comments))if(!Array.isArray(list)||!list.every(x=>Array.isArray(x)&&typeof x[0]==='string'&&typeof x[1]==='string'))throw Error()
}
function adopt(row,first=false){
 checkPlan(row.plan)
 const plan=row.plan??{routes:[fresh('Our route')],v:{},comments:{},tripRecords:{}}
 s={routes:plan.routes,v:plan.v,comments:plan.comments,tripRecords:plan.tripRecords||{},idx:first?0:Math.min(s.idx,plan.routes.length-1),tab:first?0:s.tab,draft:first?{}:s.draft,author:{},agreementLinked:true}
 shared.revision=row.revision
 shared.base=payload()
 shared.state='synced'
 prev=null;$('#toast').hidden=true
 render()
}
async function readPlan(){
 const {data,error}=await db.from('europe_plan').select('revision,plan').eq('id',1).single()
 if(error||!data)throw Error()
 return data
}
async function connectPlan(event){
 event.preventDefault()
 const f=event.target
 f.querySelector('button').disabled=true
 try{
 const {error}=await db.auth.signInWithPassword(Object.fromEntries(new FormData(f)))
 if(error)throw error
 const {slot,row}=await openPlan()
 if(!f.closest('dialog[open]'))throw Error()
 shared={slot,dirty:false,busy:false}
 f.reset();$('dialog').close();$('dialog').innerHTML=''
 filter=0;positions={};drawer=false
 adopt(row,true)
 }catch{
 shared=null
 f.querySelector('[role=alert]').textContent=say('denied')
 f.querySelector('button').disabled=false
 await forgetSignIn()
 }
}
async function openPlan(){
 const {data,error}=await db.from('europe_members').select('slot').single()
 if(error||!data)throw Error()
 const row=await readPlan()
 checkPlan(row.plan)
 return {slot:data.slot-1,row}
}
async function forgetSignIn(){
 await db.auth.signOut({scope:'local'}).catch(()=>{})
 // Sign-out can fail offline, so always remove the saved sign-in too.
 try{localStorage.removeItem('andiamo.auth')}catch{}
}
async function resumePlan(){
 let saved=false
 try{saved=!!localStorage.getItem('andiamo.auth')}catch{}
 if(shared||!saved)return
 resuming='opening';cloudBar()
 // Hold the page, so nothing is typed into the local plan by mistake.
 const parts=[$('main'),$('#nav')]
 parts.forEach(x=>x.inert=true);$('main').style.visibility='hidden'
 try{
 const {data,error}=await db.auth.getSession()
 if(error&&error.name!=='AuthRetryableFetchError'||!error&&!data.session){resuming=null;await forgetSignIn();return}
 if(error)throw error
 const {slot,row}=await openPlan()
 shared={slot,dirty:false,busy:false};resuming=null
 filter=0;positions={};drawer=false
 adopt(row,true)
 }catch{shared=null;resuming='offline'}
 finally{parts.forEach(x=>x.inert=false);$('main').style.visibility='';cloudBar()}
}
function queueCloud(){
 const c=shared
 if(!c)return
 c.dirty=payload()!==c.base||c.busy
 if(c.state==='conflict')return
 c.state=c.dirty?'saving':'synced';cloudBar()
 clearTimeout(c.timer)
 if(c.dirty)c.timer=setTimeout(()=>flush(c),450)
}
async function flush(c){
 if(shared!==c||c.busy||!c.dirty||c.state==='conflict')return
 const body=payload()
 if(body===c.base){c.dirty=false;c.state='synced';cloudBar();return}
 c.busy=true
 try{
 const {data,error}=await db.from('europe_plan').update({plan:JSON.parse(body),revision:c.revision+1}).eq('id',1).eq('revision',c.revision).select('revision')
 if(error)throw error
 if(!data.length){c.state='conflict';return}
 c.revision=data[0].revision;c.base=body;c.dirty=body!==payload();c.state=c.dirty?'saving':'synced'
 }catch{c.state='failed'}
 finally{c.busy=false;cloudBar();if(c.state==='saving')queueCloud()}
}
function editing(){return document.hidden||$('dialog').open||document.activeElement.matches('input,textarea,select')}
async function poll(force=false){
 const c=shared
 if(!c||c.reading||c.busy||(!force&&(editing()||c.state==='conflict')))return
 if(!force&&c.dirty)return flush(c)
 const rev=c.revision,old=payload()
 c.reading=true
 try{
 const row=await readPlan()
 if(c!==shared||c.busy||rev!==c.revision||old!==payload()||(!force&&(editing()||c.dirty)))return
 if(force||row.revision!==rev){c.dirty=false;adopt(row)}
 else if(c.state==='failed'){c.state='synced';cloudBar()}
 }catch{c.state='failed';cloudBar()}
 finally{c.reading=false}
}
function reloadPlan(){if(!shared.dirty||confirm(say('discard')))poll(true)}
function copyPlan(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([payload()],{type:'application/json'}))
 a.download='trip-copy.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
async function leaveCloud(){
 if(shared?.dirty&&!confirm(say('discard')))return
 clearTimeout(shared?.timer);shared=null
 await forgetSignIn()
 location.reload()
}
// Signing out in another tab closes the plan here too.
db.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT'&&shared&&!shared.dirty)location.reload()})
window.addEventListener('load',()=>resumePlan())
window.addEventListener('beforeunload',e=>{if(shared?.dirty){e.preventDefault();e.returnValue=''}})
setInterval(()=>poll(),5000)
