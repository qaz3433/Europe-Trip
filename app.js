const $=s=>document.querySelector(s), icon=n=>'<i data-lucide="'+n+'"></i>',esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const places={
 Sorrento:['Coast','Lemon groves, sea views and a swim at Marina Grande.','Walk down to the fishing harbour for lunch, then linger over a lemon granita.'],
 Matera:['History','Stone lanes and ancient cave homes in the Sassi.','Take the ridge walk at sunset and stay overnight to see the ravine light up.'],
 Capri:['Island','Blue coves and cliffside paths above the bay.','Catch an early ferry and explore Anacapri before the day crowds arrive.'],
 Naples:['City','Pizza, street markets and a maze of old town lanes.','Pair a walk down Spaccanapoli with the archaeological museum.'],
 Positano:['Coast','Pastel houses tumbling down to the Tyrrhenian Sea.','Allow time for steep stairs between the beach and the upper town.'],
 Pompeii:['History','Roman streets beneath Mount Vesuvius.','Start at the Forum and bring water for a half-day among the ruins.'],
 Amalfi:['Coast','Cathedral steps, paper mills and a lively waterfront.','Follow the valley inland for a quieter afternoon.'],
 Alberobello:['Village','Whitewashed trulli in the olive groves of Puglia.','Walk the lanes of Aia Piccola early in the morning.']
}
const people=['Jill','Marta'],names=Object.keys(places),tabs=['Explore Destinations','Build Our Route','Transportation','Budget & Accommodation'],modes=['Public transport','Rental car','Ferries + local transit'],backupKey='andiamo.pages.v1',key='andiamo.pages.v2'
const fresh=name=>({name,stops:[],mode:null,food:0,extras:0}),stop=(n,k=0)=>({n,k,base:n,hotel:0,prices:[110,165,230]})
let s=JSON.parse(localStorage.getItem(key)||'null')||{routes:[fresh('Our route')],idx:0,v:{},comments:{},draft:{},author:{},tab:0}
if(localStorage.getItem(backupKey)){
 const restore=document.createElement('button')
 restore.id='restore-local';restore.textContent='Restore previous plan'
 restore.onclick=()=>{
 if(!confirm(tr('Replace your current plan with the previous one?')))return
 const old=JSON.parse(localStorage.getItem(backupKey))
 if(old)change(()=>{s={...old,tripRecords:s.tripRecords};s.agreementLinked=true},false,'Plan restored')
 }
 $('footer').append(restore)
}
let r,prev,timer,filter=0,collapsed=false,drawer=false,drag,opened=new Set(),positions={},mobile=matchMedia('(max-width:920px)')
const btn=(label,action,cls='',title='')=>`<button class="${cls}" onclick="${action}" ${title?'aria-label="'+title+'"':''}>${label}</button>`
const options=(list,i)=>list.map((x,j)=>`<option value="${j}" ${j==i?'selected':''}>${esc(x)}</option>`).join('')
const select=(list,i,code,title)=>`<select aria-label="${title}" onchange="${code}">${options(list,i)}</select>`
const detail=(id,title,body)=>`<details id="${id}" ${opened.has(id)?'open':''}><summary>${title}</summary>${body}</details>`
const votes=n=>s.v[n]||[0,0],both=n=>votes(n).every(Boolean),agreed=n=>votes(n).every(x=>x===2)
function stats(a){
 if(a.mode==null){
 const values=[0,1].map(mode=>stats({...a,mode}))
 const result={...values[0]}
 for(const field of ['hours','travel','total']){
 const [lo,hi]=values.map(v=>v[field]).sort((a,b)=>a-b)
 if(lo!==hi)result[field]=lo+'–'+hi
 }
 return result
 }
 let nights=0,stay=0,units=0,last='',island=false,inland=false
 for(let t of a.stops){
 nights+=t.k;stay+=t.k*t.prices[t.hotel]
 for(let n of [t.n,...(t.k&&t.base!==t.n?[t.base]:[])]){
 const far=['Matera','Alberobello'].includes(n)
 if(last&&last!==n)units+=far||['Matera','Alberobello'].includes(last)?3:1
 island ||= n==='Capri';inland ||= far;last=n
 }}
 let travel=a.travel??(units*[32,24,58][a.mode]+(a.mode===1&&a.stops.length?420:0))
 return {nights,stay,travel,total:Math.round((stay+travel+a.food+a.extras)*100)/100,hours:units*[1.5,1,1.25][a.mode]}
}
function save(){if(window.queueCloud&&shared)return queueCloud();localStorage.setItem(key,JSON.stringify(s))}
function change(fn,research=false,msg=shared?say('saving'):'Saved locally'){
 prev=JSON.stringify(s);fn();if(research)delete r.travel;save();render()
 if(shared&&msg===say('saving'))msg=say('edited');$('#toast').innerHTML=msg+' '+btn('Undo','undo()','plain');localize($('#toast'));$('#toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,4500)
}
function undo(){const records=s.tripRecords;s=JSON.parse(prev);s.tripRecords=records;save();$('#toast').hidden=true;render()}
function tab(i){positions[s.tab]=scrollY;s.tab=i;drawer=false;save();render();scrollTo(0,positions[i]??Math.min(scrollY,$('#tabs').offsetTop))}
function modal(title,body){$('dialog').innerHTML='<div class=row><h3>'+esc(title)+'</h3>'+btn(icon('x'),"$('dialog').close()",'plain','Close')+'</div>'+body;$('dialog').showModal();lucide.createIcons();localize($('dialog'))}
const sections=['Overview','London','Southern Italy','Bookings','Shared Expenses']
const book=()=>s.tripRecords??={}
function ledger(i){return book()[i]??=[]}
function editTrip(i,index=-1){
 const item=ledger(i)[index]||{}
 const field=(name,label,type='text',extra='')=>`<label>${label}<input name="${name}" type="${type}" value="${esc(item[name]??'')}" ${extra}></label>`
 const pick=(name,label,values)=>`<label>${label}<select name="${name}">${options(values,item[name]??0)}</select></label>`
 const body=field('title',i===1?'Place or activity':i===3?'Booking name':'Expense','text','required maxlength="140" pattern=".*\\S.*"')+
 field('date','Date','date')+
 (i===1?field('time','Time','time'):i===3?pick('kind','Category',['Flight','Accommodation','Transport','Activities'])+pick('status','Status',['Planned','Confirmed'])+field('ref','Reference (optional)'):field('amount','Total paid','number','required min="0.01" step="0.01" max="9999999"')+pick('currency','Currency',['EUR','GBP'])+pick('payer','Paid by',people))+
 `<label>Notes<textarea name="notes">${esc(item.notes??'')}</textarea></label>`
 modal(sections[i],`<form class=tripForm onsubmit="saveTrip(event,${i},${index})">${body}<div class=row><button type=button onclick="navTo(${i})">Cancel</button><button class=primary>Save</button></div></form>`)
 $('dialog').scrollTop=0
}
function saveTrip(event,i,index){
 event.preventDefault()
 const list=ledger(i)
 const record=Object.fromEntries(new FormData(event.target))
 if(i===3&&index>=0&&list[index].status==='1'&&!confirm(tr('Change this confirmed booking?')))return
 if(index>=0){
 const old=list[index]
 if(old.time&&i===3)record.time=old.time
 if(old.importedNote&&old.notes===record.notes)record.importedNote=true
 }
 if(index<0)list.push(record)
 else list[index]=record
 save();navTo(i)
}
function removeTrip(i,index){
 if(!confirm(tr('Delete this entry from this browser?')))return
 ledger(i).splice(index,1);save();navTo(i)
}
function balances(){
 return ['EUR','GBP'].map((unit,c)=>{
 let paid=[0,0]
 for(const entry of ledger(4))if(+entry.currency===c)paid[+entry.payer]+=Math.round(+entry.amount*100)
 const fmt=n=>(c?'£':'€')+(n/100).toFixed(2)
 const total=paid[0]+paid[1],owed=paid[0]-Math.ceil(total/2)
 return `<div class=balance><div class=row><b>${unit}</b><b>${fmt(total)}</b></div><p>Jill · ${fmt(paid[0])}　Marta · ${fmt(paid[1])}</p>${owed? (owed>0?'Marta → Jill':'Jill → Marta')+' · '+fmt(Math.abs(owed)):'Settled'}</div>`
 }).join('')
}
function bookingList(london=false){
 const items=ledger(3).filter(e=>!london||/London|STN|LHR|LGW|LTN/i.test(e.title))
 if(!items.length)return ''
 return '<div class="balance"><b>Bookings</b>'+items.slice().sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''))).map(e=>`<hr><b data-own>${esc(e.title)}</b><p>${esc(e.date)} · ${+e.status?'Confirmed':'Planned'}</p><p class="itineraryNote" ${e.importedNote?'':'data-own'}>${esc(e.notes)}</p>`).join('')+btn('View bookings','navTo(3)')+'</div>'
}
function navTo(i){
 if(i===2){$('dialog').close();return tab(0)}
 if(i===0){
 const x=stats(r)
 return modal(sections[0],`<p>Jill & Marta · Southern Italy</p><b data-own>${esc(r.name==='Our route'?tr(r.name):r.name)}</b><p>${r.stops.map(t=>t.n).join(' → ')} · ${x.nights}/7 nights</p><p>Italy estimate for two · €${x.total}</p>${btn('Continue planning',"$('dialog').close();tab(1)",'primary')}<hr>${bookingList()}${[1,3,4].map(k=>btn(sections[k]+' · '+ledger(k).length,'navTo('+k+')','tripNav')).join('')}`)
 }
 const list=ledger(i)
 const rows=list.map((entry,j)=>({entry,j})).sort((a,b)=>((a.entry.date||'9999')+a.entry.time).localeCompare((b.entry.date||'9999')+b.entry.time))
 modal(sections[i],`<p>${i===1?'Add a London stop and an optional date and time.':i===3?(shared?say('booking'):'Local records only. No reservations are made or changed.'):'Actual payments only. Split equally in each currency. Jill covers any odd cent.'}</p>
 ${i===4?balances():i===1?bookingList(true):''}
 ${btn(['','Add activity','','Add booking','Add expense'][i],'editTrip('+i+')','primary')}
 ${rows.map(({entry:e,j})=>`<hr><b data-own>${esc(e.title)}</b><p>${esc(e.date)} ${esc(e.time||'')}</p>
 ${i===3?`<p>${['Flight','Accommodation','Transport','Activities'][e.kind]} · ${+e.status?'Confirmed':'Planned'}</p><span data-own>${esc(e.ref)}</span>`:i===4?`<b>${people[e.payer]} · ${+e.currency?'£':'€'}${Number(e.amount).toFixed(2)}</b>`:''}
 <p class="itineraryNote" ${e.importedNote?'':'data-own'}>${esc(e.notes)}</p><div class=row>${btn('Edit',`editTrip(${i},${j})`)}${btn('Delete',`removeTrip(${i},${j})`,'plain')}</div>`).join('')}
 `)
 $('dialog').scrollTop=0
}
function vote(n,i){
 if(shared&&shared.slot!==i)return alert(say('other'))
 const next=[...votes(n)]
 next[i]=(next[i]+1)%3
 const insert=next.every(v=>v===2)&&!r.stops.some(t=>t.n===n)
 change(()=>{
   s.v[n]=next
   if(insert)r.stops.push(stop(n,0))
 },false,insert?n+' added to route':shared?say('saving'):'Saved locally')
}
function post(n){let text=s.draft[n]?.trim();if(text)change(()=>{(s.comments[n]??=[]).push([people[shared?.slot??(s.author[n]||0)],text]);s.draft[n]=''},false,'Comment added')}
function add(n){change(()=>r.stops.push(stop(n)),true,'Added '+n)}
function card(n){
 let [type,desc,extra]=places[n],v=votes(n),has=r.stops.some(t=>t.n===n)
 return `<div class=card><div class=photo><img src="${n}.jpg" alt="${n}"><span class=badge>${type}</span></div><div class=pad><div class=row><h3>${n}</h3><span class="badge ${both(n)?'green':''}">${agreed(n)?'✓ Mutually agreed':both(n)?'♥ Both interested':v.some(Boolean)?people[v[0]?0:1]+' interested':'Undecided'}</span></div><p>${desc}</p>
 <div class=votes>${people.map((p,i)=>btn(icon(v[i]==2?'check-circle':'heart')+p+' · '+['Maybe','Keen','Agree'][v[i]],"vote('"+n+"',"+i+")",v[i]?'green':'')).join('')}</div>
 <div class=row>${btn(has?'✓ In route':'+ Add to route',has?'tab(1)':"add('"+n+"')",has?'green':'primary')}${btn(icon('message-circle')+' '+(s.comments[n]?.length||'Comment'),"discuss('"+n+"')",'plain')}</div>
 ${detail('info'+n,'More about '+n,'<p>'+extra+'</p>')}
 ${detail('chat'+n,'Discussion', (s.comments[n]||[]).map(([p,c])=>'<p data-own><b>'+esc(p)+'</b> · '+esc(c)+'</p>').join('')+`<textarea placeholder="Share an idea…" oninput="s.draft['${n}']=this.value;save()">${esc(s.draft[n]||'')}</textarea><div class=row>${shared?people[shared.slot]:select(people,s.author[n]||0,"s.author['"+n+"']=+this.value;save()","Comment as")}${btn('Post',"post('"+n+"')",'primary')}</div>`)}
 </div></div>`
}
function discuss(n){let d=$('#chat'+n);d.open=true;d.querySelector('textarea').focus()}
function move(i,j){if(i!==j&&j>=0&&j<r.stops.length)change(()=>r.stops.splice(j,0,r.stops.splice(i,1)[0]),true)}
function stops(full=false){return r.stops.map((t,i)=>`<div class=stop draggable=true ondragstart="drag=${i}" ondragover="event.preventDefault()" ondrop="event.preventDefault();move(drag,${i})">
<div class=row><img src="${t.n}.jpg" alt=""><b>${t.n}${agreed(t.n)?'<span class="agreement">✓ Both agree</span>':''}</b>${btn('−',`if(r.stops[${i}].k)change(()=>r.stops[${i}].k--,true)`,'','Fewer nights in '+t.n)}${t.k}n${btn('+',`change(()=>r.stops[${i}].k++,true)`,'','More nights in '+t.n)}${btn(icon('x'),`change(()=>r.stops.splice(${i},1),true,'Stop removed')`,'plain','Remove '+t.n)}</div>
${detail((full?'route':'side')+i,'Base · '+(t.k?t.base:'Day trip'),`<div class=row>${select(names,names.indexOf(t.base),`change(()=>r.stops[${i}].base=names[this.value],true)`,'Stay in')}${i?btn('↑',`move(${i},${i-1})`,'','Move up'):''}${i<r.stops.length-1?btn('↓',`move(${i},${i+1})`,'','Move down'):''}</div><p>${btn('View bookings','navTo(3)')}</p>`)}
</div>`).join('')||'<p>Add places from Explore Destinations.</p>'}
function meter(a){let n=stats(a).nights;return `<div class=row><b>${n} / 7 nights</b><span class=warn>${n===7?'Fully allocated':n>7?n-7+' over limit':7-n+' unassigned'}</span></div><div class=track>${Array.from({length:7},(_,i)=>'<i class="'+(i<n?'full':'')+'"></i>').join('')}</div>`}
function picker(){return '<select aria-label="Selected route" onchange="change(()=>s.idx=+this.value)">'+s.routes.map((a,i)=>`<option ${a.name==='Our route'?'':'data-own'} value="${i}" ${i===s.idx?'selected':''}>${esc(a.name)}</option>`).join('')+'</select>'}
function summary(){
 let x=stats(r),pending=r.stops.filter(t=>!agreed(t.n)).map(t=>t.n)
 return `<div class=row><h3>Trip summary</h3>${btn(icon('panel-right-close'),'togglePanel()','plain','Close summary')}</div><hr>${picker()}<br><br>${meter(r)}${stops()}<br><div class=row>Travel time <b>≈ ${x.hours} h</b></div><div class=row>Budget for two <h3>€${x.total}</h3></div><p>Estimates · Needs checking</p><hr><b>Our preferences</b>${[...people,'Shared interests'].map((p,i)=>'<p>'+p+' · '+(names.filter(n=>i===2?both(n):votes(n)[i]).join(', ')||'None yet')+'</p>').join('')}<b>Still to decide</b><p>${pending.length?'Agree on '+pending.join(', ')+'. ':''}${x.nights!==7?'Adjust nights. ':''}Check transfers and stays.</p>`
}
function togglePanel(){if(mobile.matches)drawer=!drawer;else collapsed=!collapsed;render()}
function create(copy){let name=prompt(tr('Name this proposal'),copy?r.name+({en:' copy',pl:' kopia','zh-Hant':' 副本'}[lang]):tr('New route'));if(name?.trim())change(()=>{s.idx=s.routes.push(copy?{...structuredClone(r),name}:fresh(name))-1})}
function route(){return `<h2>Build Our Route</h2><div class="card pad"><div class=row>${picker()}${btn('+ New route','create(false)','primary')}${btn('Duplicate','create(true)')}</div><hr>${meter(r)}<p>Drag to reorder or expand a base to move it. Zero nights makes a day trip.</p>${stops(true)}<br>${btn('+ Explore Destinations','tab(0)')}<p>${btn('View bookings','navTo(3)')}</p></div><h3 style="margin-top:24px">Compare proposals</h3><div class=grid>${s.routes.map((a,i)=>`<div class="card pad"><h3 ${a.name==="Our route"?"":"data-own"}>${esc(a.name)}</h3><p>${a.stops.map(t=>t.n+' ('+t.k+')').join(' → ')}</p>${meter(a)}<p>${(modes[a.mode]||'Undecided')} · ≈ ${stats(a).hours} h</p><b>≈ €${stats(a).total} for two</b><br><br>${btn(i===s.idx?'Selected':'Edit route','change(()=>s.idx='+i+')',i===s.idx?'green':'')}</div>`).join('')}</div>`}
const money=cents=>'€'+(cents/100).toFixed(2)
function quoteRow(label,count=1){return {label,count,price:'',standard:true}}
function quoteTotal(rows){
 return rows.reduce((sum,item)=>sum+Math.round(Number(item.price)*100)*Number(item.count),0)
}
function updateQuote(input,i,j,field){
 const item=r.quotes[i][j]
 if(field!=='label'&&!input.validity.valid){input.setCustomValidity('');return}
 if(field==='label')item.standard=false
 item[field]=input.value
 save()
 $('#toast').hidden=true
 quoteResults()
}
function quoteResults(){
 const totals=r.quotes.map(quoteTotal)
 const valid=r.quotes.map(rows=>rows.some(q=>q.price!==''&&+q.count>0)&&rows.every(q=>q.price===''||+q.count>0))
 const diff=totals[0]-totals[1]
 const invalid=$('#quotes input:invalid')
 $('#difference').textContent=invalid?'Check the highlighted amount or quantity.':!valid.every(Boolean)?'Enter at least one price on each side to compare.':diff===0?'The entered costs are equal.':modes[diff>0?1:0]+' costs '+money(Math.abs(diff))+' less for two.'
 localize($('#difference'))
 totals.forEach((value,i)=>{
 $('#sum'+i).textContent=money(value)
 $('#apply'+i).disabled=!valid[i]||!!invalid
 })
}
function applyQuote(i){
 change(()=>{r.mode=i;r.travel=quoteTotal(r.quotes[i])/100; },false,'Budget updated')
}
function quoteEditor(){
 r.quotes??=[[quoteRow('Train ticket',2),quoteRow('Local transport')],['Car hire','Insurance','Fuel','Parking','Tolls'].map(n=>quoteRow(n))]
 return `<section id="quotes"><p>Enter a price in euros and a quantity. Use 2 for two individual tickets, the number of days for a daily rate, or 1 for a full quote. Blank prices are excluded.</p>
 <div class="card pad"><div class="quoteTotals">${modes.slice(0,2).map((m,i)=>`<div>${m}<h3 id="sum${i}"></h3></div>`).join('')}</div>
 <p id="difference" role="status"></p>
 <div class="quoteTotals">${[0,1].map(i=>`<button id="apply${i}" onclick="applyQuote(${i})" aria-label="Use ${modes[i]} total in budget">Use in budget</button>`).join('')}</div></div>
 <div class="grid">${r.quotes.map((rows,i)=>`<div class="card pad"><h3>${i?'Rental car':'Train & transit'}</h3>
 <p>${i?'Include extras outside the hire price.':'Use one row per journey or fare.'}</p>
 ${rows.map((item,j)=>{
 const input=(field,title,attrs)=>`<input aria-label="${modes[i]} ${title} ${j+1}" ${attrs} value="${esc(field==='label'&&item.standard!==false?tr(item[field]):item[field])}" oninput="updateQuote(this,${i},${j},'${field}')">`
 return `<div class="quoteLine">${input('label','item','placeholder="Journey or fee"')}${btn(icon('x'),`change(()=>r.quotes[${i}].splice(${j},1))`,'plain','Remove item '+(j+1))}<label>€ ${input('price','price','type=number min=0 step=0.01 placeholder="0.00"')}</label><label>× ${input('count','quantity','type=number min=1 step=1 required')}</label></div>`
 }).join('')}
 ${btn(i?'+ Add fee':'+ Add journey or fee',`change(()=>r.quotes[${i}].push(quoteRow('',${i?1:2})))`)}
 </div>`).join('')}</div>
 <p>Saved for this route. Check prices again after route changes. “Use in budget” copies the current total. Apply again after editing to update the budget.</p></section>`
}
function transport(){
 const path=r.stops.flatMap(t=>t.k&&t.base!==t.n?[t.n,t.base]:[t.n])
 const has=(...places)=>places.some(n=>path.includes(n))
 const estimates=[0,1].map(mode=>stats({...r,mode,travel:undefined}))
 const row=(title,left,right)=>`<tr><th colspan="2">${title}</th></tr><tr><td>${left}</td><td>${right}</td></tr>`
 const pair=(title,format)=>row(title,...estimates.map(format))
 return `<div class=row><h2>Compare transport</h2>${picker()}</div>
 <p>${path.join(' → ')||'Add stops to compare your route.'}</p>
 ${quoteEditor()}<h3>Route comparison</h3>
 <div class="card comparison"><table><thead><tr><th>${icon('train-front')} Public transport</th><th>${icon('car')} Rental car</th></tr></thead><tbody>
 ${path.length?pair('Transport for two · sample estimate',x=>'<strong>€'+x.travel+'</strong>')+pair('Travel between stops · sample time',x=>'≈ '+x.hours+' h')+pair('Trip total for two · estimate',x=>'€'+x.total):''}
 ${row('Flexibility and luggage','Neither of you has to drive. Transfers can mean stairs and carrying bags between stops.','Choose your departure times and keep bags in the boot. Allow time for pickup, parking and return.')}
 ${has('Naples','Pompeii','Sorrento')?row('Bay of Naples','The EAV line connects Naples, Pompeii and Sorrento. Check how far your hotel is from the station.','Door-to-door travel depends on hotel parking and restricted traffic zones (ZTL), especially in Naples.'):''}
 ${has('Amalfi','Positano')?row('Amalfi Coast','Ferries bypass road traffic but depend on weather and season. Buses can fill up.','You can stop along the way. Narrow bends, traffic and limited parking can add time.'):''}
 ${has('Capri')?row('Capri','Check ferry times, baggage charges and the last return sailing.','The island crossing still requires a ferry. Check mainland parking and seasonal vehicle restrictions.'):''}
 ${has('Matera','Alberobello')?row('Inland towns','Check connections and weekend timetables. A missed transfer can shorten your visit.','You can combine villages in one day. Historic centres may require parking outside town.'):''}
 ${row('Costs to check','Tickets for both travellers, local buses, luggage fees and any taxis.','Hire, insurance, fuel, tolls, parking, additional driver and one-way fees.')}
 </tbody></table></div>
 <p class=warn>Needs checking · These examples use sample rates and times, not live fares or schedules.</p>
 ${detail('model','How the estimates work','<p>Each transfer counts once, or three times if it touches Matera or Alberobello. Public transport uses €32 and 1.5 hours per unit for two people. Driving uses €420 for a week plus €24 and 1 hour per unit. Figures exclude extra fees, ferry crossings, airport transfers, unlisted return journeys, waiting and parking time. Trip totals include your room, food and activity estimates.</p>')}
 <div class="card pad"><h3>Budget preview</h3><p>Comparing options leaves your budget unchanged. Current budget entry · ${r.travel!=null?'Custom amount €'+r.travel:modes[r.mode]||'Undecided'}</p>
 <div class=row>${[0,1,null].map(i=>btn(i===null?'Leave undecided':'Use sample '+modes[i].toLowerCase(),`change(()=>{r.mode=${i}},true)`)).join('')}</div>
 <p>Choosing a budget estimate replaces the current transport entry. You can undo this.</p></div>`
}
function cost(field,val,title){return `<input aria-label="${title}" type=number min=0 value="${typeof val==='number'?val:''}" placeholder="${val}" onchange="change(()=>${field}=Math.max(0,Number(this.value)))">`}
function budget(){
 let x=stats(r)
 return `<h2>Budget & Accommodation</h2><p>Sample rates per room for two · Availability and prices need checking.</p>${r.stops.map((t,i)=>!t.k?'':`<div class="card pad"><div class=row><h3>${t.base}</h3><b>${t.k} nights · €${t.prices[t.hotel]*t.k}</b></div>${['B&B','Boutique hotel','Apartment'].map((h,j)=>`<hr><div class=row>${btn((j===t.hotel?'✓ ':'')+h,`change(()=>r.stops[${i}].hotel=${j})`,j===t.hotel?'green':'')}<label>€ / night ${cost('r.stops['+i+'].prices['+j+']',t.prices[j],h)}</label></div>`).join('')}</div>`).join('')}<div class="card pad"><div class=row>Accommodation <b>€${x.stay}</b></div>${['travel','food','extras'].map((f,i)=>'<hr><label class=row>'+['Transport','Meals','Activities'][i]+' (€) '+cost('r.'+f,x[f]??r[f],f)+'</label>').join('')}<hr><div class=row><h3>Estimate for two</h3><h3>€${x.total}</h3></div><p>Excludes flights and unassigned nights. Changing stops, bases, nights or transport resets the travel estimate.</p></div>`
}
function explore(){return `<div class=row><h2>Where shall we go?</h2>${select(['All destinations','Shared interests','In route','Undecided'],filter,'filter=+this.value;render()','Filter destinations')}</div><p>Tap each name to cycle through Maybe, Keen and Agree. When both of you agree, the stop joins your current route with zero nights.</p><div class=grid>${names.filter(n=>[true,both(n),r.stops.some(t=>t.n===n),votes(n).includes(0)][filter]).map(card).join('')||'No matches yet.'}</div>`}
function render(){
 r=s.routes[s.idx]
 let side=$('aside'),y=side.scrollTop
 document.querySelectorAll('details').forEach(d=>d.open?opened.add(d.id):opened.delete(d.id))
 $('#nav').innerHTML=['Overview','London','Southern Italy','Bookings','Shared Expenses'].map((x,i)=>btn(x,'navTo('+i+')',i===2?'on':'')).join('')
 $('#tabs').innerHTML=tabs.map((x,i)=>btn(icon(['compass','route','train-front','wallet'][i])+x,'tab('+i+')',s.tab===i?'on':'')).join('')
 let x=stats(r),show=mobile.matches?drawer:!collapsed
 $('#status').innerHTML='<span>'+(window.queueCloud&&shared?say('footer'):icon('cloud-off')+' Local demo · Saved on this browser only')+'</span>'+(!show?btn(icon('panel-right-open')+' Trip summary · '+x.nights+'/7 nights · €'+x.total,'togglePanel()',mobile.matches?'mobile':''):'')
 $('article').innerHTML=[explore,route,transport,budget][s.tab]()
 side.innerHTML=show?summary():''
 if(s.tab===2)quoteResults()
 lucide.createIcons();localize();side.scrollTop=y;if(window.queueCloud){$('footer').hidden=!!shared;cloudBar()}
}
mobile.onchange=render
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer)togglePanel()})
if(!s.agreementLinked){
 const current=s.routes[s.idx]
 for(const n of names){
   if(agreed(n)&&!s.routes.some(a=>a.stops.some(t=>t.n===n)))current.stops.push(stop(n,0))
 }
 s.agreementLinked=true
 save()
}
if(location.hash==='#route'){s.tab=1;history.replaceState(null,'',location.pathname)}
if(location.hash==='#transport'){s.tab=2;history.replaceState(null,'',location.pathname)}
render()

const pages=['overview','london','italy','bookings','expenses']
function openSection(){
 const i=pages.indexOf(location.hash.slice(1))
 if(i!==-1){navTo(i);history.replaceState(null,'',location.pathname)}
}
window.addEventListener('hashchange',openSection)
openSection()
