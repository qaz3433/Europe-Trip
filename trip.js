// Pages outside Southern Italy: overview, London, bookings and shared expenses.
// This repository is public. Never put real dates, addresses or references here:
// personal trip details belong in the signed-in plan and arrive through importTrip().
let page=0
const T={
 trip:['Our Europe trip','我們的歐洲之旅','Nasza podróż po Europie'],
 overview:['Overview','總覽','Przegląd'],london:['London','倫敦','Londyn'],bookings:['Bookings','預訂紀錄','Rezerwacje'],expenses:['Shared Expenses','共同支出','Wspólne wydatki'],
 flights:['Flights','航班','Loty'],stays:['Accommodation','住宿','Noclegi'],transport:['Transport','交通','Transport'],activities:['Activities','活動','Atrakcje'],
 itinerary:['Master itinerary','完整行程','Plan całej podróży'],checklist:['Reservation checklist','預訂檢查清單','Lista rezerwacji'],budget:['Budget tracker','預算追蹤','Budżet'],
 done:['Done','已完成','Gotowe'],todo:['Still to do','待處理','Do zrobienia'],doneCount:['bookings done','項預訂已完成','rezerwacji gotowych'],todoCount:['still to do','項待處理','do zrobienia'],
 by:['by {t}','{t} 前','do {t}'],
 sights:['Sights','景點','Zwiedzanie'],food:['Food','美食','Jedzenie'],other:['Other','其他','Inne'],type:['Type','類型','Rodzaj'],where:['Address or map link (optional)','地址或地圖連結（選填）','Adres lub link do mapy (opcjonalnie)'],
 plansTitle:['Sights & food','景點與美食','Zwiedzanie i jedzenie'],noDay:['No date yet','還沒排日期','Bez daty'],
 londonRule:['Anything with a date also appears in Overview.','排好日期的項目會自動進入總覽。','Pozycje z datą pojawią się też w przeglądzie.'],
 italyRule:['Give each item a date. They join Overview together with the rest of Southern Italy.','先排好日期，等義大利全部排好後，會一起進入總覽。','Dodaj daty. Pozycje trafią do przeglądu razem z całą częścią włoską.'],
 italyDays:['Daily draft','每日行程草稿','Szkic dzień po dniu'],
 details:['Details','詳細內容','Szczegóły'],link:['Website or address','網站或地址','Strona lub adres'],
 optTitle:['Compare options','方案討論','Porównanie opcji'],optHint:['Vote for each option and leave a comment. Voting does not change the route or any booking.','每個方案都可以投票，也可以留言。投票不會改變路線或預訂。','Oceńcie każdą opcję i dodajcie komentarz. Głos nie zmienia trasy ani rezerwacji.'],optNone:['No options to discuss yet.','目前還沒有要討論的方案。','Nie ma jeszcze opcji do omówienia.'],
 pros:['Pros','優點','Zalety'],cons:['Cons','缺點','Wady'],planCol:['Plan','行程','Plan'],stayCol:['Overnight','住宿','Nocleg'],compare:['Side by side','比較','Porównanie'],discuss:['Discussion','討論','Dyskusja'],say:['Write a comment…','寫下你的想法…','Napisz komentarz…'],send:['Send','送出','Wyślij'],bothLike:['You both like this one','兩人都喜歡','Obie to lubicie'],
 cookAdd:['Add to our bookings','加入我們的預訂','Dodaj do rezerwacji'],cook:['Cooking class','廚藝教室','Warsztaty kulinarne'],cookHint:['Compare options here. Mark the one you choose as booked, and delete the ones you do not want.','可以先放幾個選項比較。選定後改成「已訂」，不要的刪掉。','Porównajcie opcje. Wybraną oznaczcie jako zarezerwowaną, a resztę usuńcie.'],
 undecided:['Place not decided','地點未定','Miejsce nieustalone'],
 reset:['Clear Italy and start planning','清空義大利，重新排','Wyczyść Włochy i zaplanuj od nowa'],
 resetAsk:['Clear the undecided part of Southern Italy? Removes from the shared plan: {n} pending stays and all stops in the selected route. Other pending items stay in the to-do list without a date. Flights, booked items, sights, food, votes and comments are kept. This cannot be undone.','要清空義大利還沒決定的部分嗎？會從行程中刪除：{n} 筆待預訂的住宿，以及目前路線裡的所有地點。其他待預訂項目會留在待辦清單，但先拿掉日期。機票、已訂項目、景點、美食、投票和留言都會保留。清空後無法復原。','Wyczyścić nieustaloną część Włoch? Usunięte zostaną: oczekujące noclegi ({n}) i wszystkie miejsca z wybranej trasy. Inne oczekujące pozycje zostaną na liście bez daty. Loty, rezerwacje, zwiedzanie, jedzenie, głosy i komentarze pozostaną. Tego nie można cofnąć.'],
 area:['Part of the trip','屬於哪一段','Część podróży'],
 itPlan:['Southern Italy · planning','義大利南部 · 規劃中','Południowe Włochy · planowanie'],itReady:['Southern Italy · all arranged and shown in Overview','義大利南部 · 已全部排好，並顯示在總覽','Południowe Włochy · wszystko ustalone i widoczne w przeglądzie'],
 itRule:['These items join Overview once every one is confirmed, booked or arranged and every night has a stay.','全部項目都「已確認、已訂或已安排」，而且每晚都有住宿後，才會進入總覽。','Te pozycje trafią do przeglądu, gdy wszystkie będą potwierdzone, zarezerwowane lub ustalone, a każda noc będzie miała nocleg.'],
 itNights:['Nights without an arranged stay','還沒排好住宿的晚數','Noce bez ustalonego noclegu'],itOpen:['Plan Southern Italy','規劃義大利南部','Zaplanuj południowe Włochy'],
 night:['Night','住宿','Nocleg'],noStay:['No stay recorded','尚未記錄住宿','Brak noclegu'],
 depart:['Departs','出發','Wylot'],arrive:['Arrives','抵達','Przylot'],checkin:['Check-in','入住','Zameldowanie'],checkout:['Check-out','退房','Wymeldowanie'],
 empty:['Nothing here yet.','這裡還沒有資料。','Jeszcze nic tu nie ma.'],
 signin:['Sign in first to open your shared plan.','請先登入，才能看到共同行程。','Zaloguj się, aby otworzyć wspólny plan.'],
 add:['Add booking','新增預訂紀錄','Dodaj rezerwację'],addPay:['Add expense','新增支出','Dodaj wydatek'],
 localNote:['Local records only. No reservations are made or changed.','僅供本機記錄，不會向業者訂位或更改預訂。','Tylko lokalne wpisy. Nie tworzymy ani nie zmieniamy rezerwacji u usługodawcy.'],
 imp:['Import trip details','匯入行程資料','Importuj dane podróży'],impBad:['This file is not a trip import file. Nothing was changed.','這不是行程匯入檔，沒有更動任何資料。','To nie jest plik importu. Niczego nie zmieniono.'],
 impLocal:['You are not signed in, so this will be saved in this browser only.','你還沒登入，資料只會存在這個瀏覽器。','Nie jesteś zalogowana. Dane zapiszą się tylko w tej przeglądarce.'],
 impAsk:['Import this trip? New / updated / unchanged: ','要匯入行程嗎？新增／更新／不變：','Zaimportować podróż? Nowe / zmienione / bez zmian: '],
 impGo:['Import','匯入','Importuj'],
 impDone:['Trip details imported','行程資料已匯入','Zaimportowano dane podróży'],
 title:['Name','名稱','Nazwa'],kind:['Category','類別','Kategoria'],status:['Booking status','預訂狀態','Status rezerwacji'],pay:['Payment status','付款狀態','Status płatności'],
 from:['From','出發地','Skąd'],to:['To','目的地','Dokąd'],carrier:['Airline','航空公司','Linia lotnicza'],company:['Company','業者','Przewoźnik'],number:['Flight number','航班編號','Numer lotu'],
 depDate:['Departure date','出發日期','Data wylotu'],depTime:['Departure time','出發時間','Godzina wylotu'],arrDate:['Arrival date','抵達日期','Data przylotu'],arrTime:['Arrival time','抵達時間','Godzina przylotu'],
 inDate:['Check-in date','入住日期','Data zameldowania'],inTime:['Check-in time','入住時間','Godzina zameldowania'],outDate:['Check-out date','退房日期','Data wymeldowania'],outTime:['Check-out time','退房時間','Godzina wymeldowania'],
 date:['Date','日期','Data'],time:['Start time','開始時間','Początek'],endDate:['End date','結束日期','Data końcowa'],endTime:['End time','結束時間','Koniec'],
 duration:['Duration','飛行時間','Czas lotu'],baggage:['Baggage allowance','行李額度','Limit bagażu'],deposit:['Refundable deposit','可退押金','Kaucja zwrotna'],
 price:['Total price','總價','Cena łącznie'],currency:['Currency','幣別','Waluta'],ref:['Reference (optional)','預訂編號（選填）','Numer rezerwacji (opcjonalnie)'],notes:['Notes','備註','Uwagi'],
 place:['Place or activity','地點或活動','Miejsce lub atrakcja'],expense:['Expense','支出項目','Wydatek'],paidTotal:['Total paid','實付總額','Zapłacona kwota'],payer:['Paid by','付款人','Kto zapłacił'],
 cancel:['Cancel','取消','Anuluj'],save:['Save','儲存','Zapisz'],edit:['Edit','編輯','Edytuj'],del:['Delete','刪除','Usuń'],
 sure:['Change this confirmed booking?','要修改這筆已確認的預訂紀錄嗎？','Zmienić tę potwierdzoną rezerwację?'],delSure:['Delete this entry?','確定要刪除這筆紀錄？','Usunąć ten wpis?'],
 blank:['Not entered yet','尚未填寫','Nie wpisano'],noPrice:['Price not entered','價格尚未填寫','Brak ceny'],
 bPaid:['Paid bookings','已付款的預訂','Opłacone rezerwacje'],bBooked:['Booked, payment not confirmed','已訂，付款狀態未確認','Zarezerwowane, płatność niepotwierdzona'],bTodo:['Not reserved yet','尚未預訂','Jeszcze niezarezerwowane'],
 bMissing:['Paid, but the price is missing','已付款，但尚未填價格','Opłacone, brak ceny'],bShared:['Recorded in shared payments','共同支出已記錄','Zapisane wspólne płatności'],bItaly:['Southern Italy estimate','義大利南部估算','Szacunek: południowe Włochy'],
 bNote:['Each line is separate and nothing is added together, so a booking also recorded as a payment is not counted twice. Deposits are not included.','各列分開計算、不會相加，所以同一筆預訂若也記在支出裡，不會重複計算。押金不列入。','Każdy wiersz liczymy osobno i nic nie sumujemy, więc rezerwacja zapisana też jako płatność nie jest liczona podwójnie. Bez kaucji.'],
 split:['Actual payments only. Split equally in each currency. Jill covers any odd cent.','只記實付金額，各幣別分開均分。無法平分的 1 分由 Jill 負擔。','Tylko faktyczne płatności. Podział po połowie dla każdej waluty. Nieparzysty cent lub pens pokrywa Jill.'],
 payments:['Shared payments','共同支出明細','Wspólne płatności'],settled:['Settled','已結清','Rozliczono'],plan:['Continue planning','繼續規劃','Planuj dalej'],italy:['Southern Italy','義大利南部','Południowe Włochy'],undated:['No date yet','日期未定','Bez daty']
}
const w=k=>T[k][lang==='pl'?2:lang==='zh-Hant'?1:0]
const pick3=list=>list.map(x=>x[lang==='pl'?2:lang==='zh-Hant'?1:0])
// Codes 0 and 1 match records saved by earlier versions.
const statuses=()=>pick3([['Pending','待預訂','Oczekuje'],['Confirmed','已確認','Potwierdzono'],['Booked','已訂','Zarezerwowano'],['Arranged','已安排','Ustalone'],['Available, not reserved','有名額，尚未預訂','Dostępne, bez rezerwacji']])
const payments=()=>pick3([['Not set','未設定','Nie ustawiono'],['Payment to be confirmed','付款待確認','Płatność do potwierdzenia'],['Paid','已付款','Opłacono'],['Not paid','未付款','Nieopłacone'],['No payment needed','不需付款','Bez opłaty']])
const kinds=()=>[w('flights'),w('stays'),w('transport'),w('activities')]
const isDone=e=>['1','2','3'].includes(String(e.status))
const coin=(e,n=e.amount)=>(+e.currency?'£':'€')+Number(n).toFixed(2)
const hasPrice=e=>e.amount!==undefined&&e.amount!==''&&Number.isFinite(+e.amount)
const book=()=>s.tripRecords??={}
function ledger(i){return book()[i]??=[]}
// Entries may carry translations, such as title_zh and title_pl. Without one, the original text shows.
const textFields=['title','from','to','deposit','details','notes']
const suffix=()=>lang==='pl'?'_pl':lang==='zh-Hant'?'_zh':''
const tx=(e,f)=>(suffix()&&e[f+suffix()])||e[f]||''
const noteOf=e=>esc(e.importedNote?tr(e.notes??''):tx(e,'notes'))
const byDate=(a,b)=>((a.date||'9999')+(a.time||a.endTime||'')).localeCompare((b.date||'9999')+(b.time||b.endTime||''))
const sorted=(i,kind)=>ledger(i).map((e,j)=>({e,j})).filter(x=>kind===undefined||+(x.e.kind||0)===kind).sort((a,b)=>byDate(a.e,b.e))
const validDate=d=>/^\d{4}-\d\d-\d\d$/.test(d||'')&&!isNaN(Date.parse(d))
function day(d,long){
 if(!validDate(d))return d?esc(d):w('undated')
 return new Intl.DateTimeFormat(lang==='zh-Hant'?'zh-TW':lang==='pl'?'pl-PL':'en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:long?'long':'short'}).format(new Date(d+'T00:00:00Z'))
}
const nextDay=d=>new Date(Date.parse(d+'T00:00:00Z')+864e5).toISOString().slice(0,10)
const chip=(text,cls='')=>`<span class="badge chip ${cls}">${text}</span>`
const chips=e=>chip((isDone(e)?'✓ ':'')+(statuses()[+e.status||0]),isDone(e)?'green':'wait')+(+e.payment?chip(payments()[+e.payment]??'',e.payment==='2'?'green':e.payment==='4'?'':'wait'):'')
const inLondon=e=>/London|倫敦|Londyn|STN|LHR|LGW|LTN|LCY|SEN/i.test([e.title,e.from,e.to].join(' '))
const editBtns=(i,j)=>`<div class="row acts">${btn(w('edit'),`editTrip(${i},${j})`)}${btn(w('del'),`removeTrip(${i},${j})`,'plain')}</div>`

// Southern Italy stays in its own section until everything there is arranged.
const italyWords=/Naples|Napoli|Sorrento|Matera|Capri|Positano|Pompei|Amalfi|Alberobello|Puglia|Ital(y|ia)|\bNAP\b|\bBRI\b|拿坡里|那不勒斯|蘇連多|馬泰拉|龐貝|卡布里|波西塔諾|阿瑪菲|義大利|Neapol|Włoch/i
function italyDates(){
 const f=ledger(3).filter(e=>+(e.kind||0)===0&&validDate(e.date)),hit=x=>italyWords.test(x||'')
 const inn=f.filter(e=>hit(e.to)&&!hit(e.from)).sort(byDate)[0]
 const out=inn&&f.filter(e=>hit(e.from)&&!hit(e.to)&&e.date>inn.date).sort(byDate)[0]
 return out?[validDate(inn.endDate)?inn.endDate:inn.date,out.date]:null
}
function isItaly(e,dates=italyDates()){
 if(+(e.kind||0)===0||e.area==='2')return false
 return e.area==='1'||italyWords.test(e.title)||!!(dates&&validDate(e.date)&&e.date>=dates[0]&&e.date<dates[1])
}
function italyState(){
 const dates=italyDates(),items=sorted(3).filter(x=>isItaly(x.e,dates)),open=[]
 if(dates&&(Date.parse(dates[1])-Date.parse(dates[0]))/864e5<=60)for(let d=dates[0];d<dates[1];d=nextDay(d))
  if(!items.some(({e})=>+e.kind===1&&isDone(e)&&e.date<=d&&e.endDate>d))open.push(d)
 const done=items.filter(x=>isDone(x.e)).length
 return {dates,items,done,open,exists:!!(items.length||dates||ledger(1).some(planItaly)),ready:items.length>0&&done===items.length&&!open.length}
}
const visible=(i,kind)=>{const it=italyState();return sorted(i,kind).filter(x=>i!==3||it.ready||!isItaly(x.e,it.dates))}
const isCook=e=>+e.kind===3&&(e.cook==='1'||/cook|culinary|廚藝|料理|烹飪|kulinar|gotowani/i.test(e.title))
// Public course information only. The date and booking status stay in the shared plan.
const courseInfo={
 where:'https://www.materacookingclass.com/cookingclass',
 title:'Matera Cooking Class',title_zh:'馬泰拉廚藝教室',title_pl:'Warsztaty kulinarne w Materze',
 details:`4 hours, taught in English
€125 per person, paid in cash on the day
Farmhouse about 15 min by car from Matera. Without a car, they can pick you up in Matera

Includes
- Olive farm tour and how extra virgin olive oil is made
- Fresh pasta: two typical shapes
- One typical sauce
- Two typical local dishes
- Eating what you made, with other treats, dessert or fruit, coffee, digestivo, water and wine`,
 details_zh:`4 小時，全程英文
每人 €125，當天付現金
地點在農莊，從馬泰拉開車約 15 分鐘；沒有車可以到馬泰拉接送

課程包含
- 參觀橄欖農場，了解特級初榨橄欖油的製作
- 手工做兩種當地常見形狀的義大利麵
- 學一種當地常見的醬汁
- 學兩道當地菜
- 享用自己做的料理，附其他小點、甜點或水果、咖啡、餐後酒、水和葡萄酒`,
 details_pl:`4 godziny, po angielsku
125 € od osoby, płatne gotówką na miejscu
Gospodarstwo około 15 minut samochodem od Matery. Bez auta możliwy odbiór z Matery

W programie
- Zwiedzanie gaju oliwnego i produkcja oliwy extra virgin
- Świeży makaron: dwa typowe kształty
- Jeden typowy sos
- Dwa typowe lokalne dania
- Wspólny posiłek z dodatkami, deserem lub owocami, kawą, digestivo, wodą i winem`
}
function cookPage(){
 const list=italyState().items.filter(x=>isCook(x.e)),isCourse=e=>e.id==='activity-matera-cooking'||e.title===courseInfo.title
 // Show the translated description on the booking, unless the booking has its own text or translations.
 const described=e=>{
  const own=e.details&&(e.details_zh||!e.details.includes('Olive farm tour')),view={...e}
  for(const f of ['where','title_zh','title_pl',...(own?[]:['details','details_zh','details_pl'])])if(!e[f]||f==='details')view[f]=courseInfo[f]
  if(!e.notes_zh)view.notes=(e.notes||'').replace('€250 for two. Availability confirmed, reservation pending.','').trim()
  return view
 }
 const cards=list.map(x=>bookingCard(isCourse(x.e)?{...x,e:described(x.e)}:x))
 if(!list.some(x=>isCourse(x.e)))cards.unshift(`<div class="card pad"><h3>${esc(tx(courseInfo,'title'))}</h3><p>${mapLink(courseInfo.where)}</p><p class=itineraryNote>${esc(tx(courseInfo,'details'))}</p><div class="row acts">${btn('+ '+w('cookAdd'),"editTrip(3,-1,{kind:'3',area:'1',cook:'1',title:courseInfo.title,amount:'250',currency:'0',status:'4',payment:'3'})",'primary')}</div></div>`)
 return `<div data-own class=trip id=italycook><h2>${w('cook')}</h2><p>${w('cookHint')}</p><div class="row acts">${btn('+ '+w('cook'),"editTrip(3,-1,{kind:'3',area:'1',cook:'1'})",'primary')}</div><br><div class=grid>${cards.join('')}</div></div>`
}
const italyPlansPage=()=>`<div data-own class=trip id=italyplans><h2>${w('plansTitle')}</h2>${planBlock('1')}</div>`
function resetItaly(){
 const pending=italyState().items.filter(x=>!isDone(x.e)&&x.e.payment!=='2').map(x=>x.e),stays=pending.filter(e=>+e.kind===1)
 if(!confirm(w('resetAsk').replace('{n}',stays.length)))return
 for(const e of pending)if(+e.kind!==1&&e.date){
  // Keep the known slot as a note, so nothing about the offer is lost.
  const slot=[e.date,[e.time,e.endTime].filter(Boolean).join('–')].filter(Boolean).join(' ')
  e.notes=[e.notes,slot].filter(Boolean).join('\n');e.area='1'
  for(const f of ['date','time','endDate','endTime'])e[f]=''
 }
 book()[3]=ledger(3).filter(e=>!stays.includes(e))
 r.stops=[];delete r.travel
 prev=null;$('#toast').hidden=true;save();render()
}
const planItaly=e=>e.area==='1'
const planType=e=>['0','1'].includes(e.type)?+e.type:2
const typeNames=()=>[w('sights'),w('food'),w('other')]
const mapLink=v=>/^https?:\/\/\S+$/i.test(v)?`<a href="${esc(v)}" target=_blank rel="noopener noreferrer">${esc(v.replace(/^https?:\/\//i,'').slice(0,40))}</a>`:esc(v)
function planBlock(area){
 const list=sorted(1).filter(x=>planItaly(x.e)===(area==='1')),add=(t,label)=>btn('+ '+label,`editTrip(1,-1,{type:'${t}',area:'${area}'})`,'primary')
 return `<p>${w(area==='1'?'italyRule':'londonRule')}</p><div class="row acts">${add(0,w('sights'))}${add(1,w('food'))}</div>`+typeNames().map((name,t)=>{const x=list.filter(p=>planType(p.e)===t);return x.length?`<h3 class=planHead>${name}</h3><div class=grid>${x.map(({e,j})=>`<div class="card pad"><div class=row><h3>${esc(tx(e,'title'))}</h3>${chip(validDate(e.date)?'✓ '+day(e.date)+(e.time?' '+esc(e.time):''):w('noDay'),validDate(e.date)?'green':'wait')}</div>${e.where?`<p>${mapLink(e.where)}</p>`:''}${e.notes?`<p class=itineraryNote>${noteOf(e)}</p>`:''}${editBtns(1,j)}</div>`).join('')}</div>`:''}).join('')
}
function italyPanel(){
 const it=italyState()
 if(!it.items.length&&!it.dates)return ''
 const todo=it.items.length||it.dates?detail('italytodo',`${it.ready?'✓ '+w('itReady'):w('itPlan')} · ${it.done} / ${it.items.length}`,`<p>${w('itRule')}</p>${it.open.length?`<p>${w('itNights')} · ${it.open.length}</p>`:''}<ul class=checks>${it.items.map(checkRow).join('')}</ul><div class="row acts">${btn('+ '+w('add'),"editTrip(3,-1,{kind:'1',area:'1'})",'primary')}${it.ready||!(r.stops.length||it.items.some(x=>!isDone(x.e)&&+x.e.kind===1))?'':btn(w('reset'),'resetItaly()')}</div>`):''
 return `<div data-own class="trip italyPanel">${todo}${it.dates?detail('italydays',w('italyDays'),timeline(e=>isItaly(e,it.dates),planItaly,null,true)):''}</div>`
}
function italyCard(){
 const it=italyState()
 return it.exists&&!it.ready?`<div class="card pad italyCard"><div class=row><h3>${w('itPlan')}</h3>${chip(it.done+' / '+it.items.length,'wait')}</div>${it.dates?`<p>${day(it.dates[0],1)} – ${day(it.dates[1],1)}</p>`:''}${btn(w('itOpen'),"opened.add('italytodo');tab(1)",'primary')}</div>`:''
}
function navTo(i){
 if($('dialog').open)$('dialog').close()
 if(page===2)positions[s.tab]=scrollY
 page=i;drawer=false;render();scrollTo(0,0)
}
let italyHero
function pageHero(){
 const hero=$('#hero')
 italyHero??=hero.innerHTML
 hero.className=page===2?'':'plainHero'
 if(page===2){hero.innerHTML=italyHero;return}
 const dates=ledger(3).flatMap(e=>[e.date,e.endDate]).filter(validDate).sort()
 hero.innerHTML=`<div data-own><small>JILL &amp; MARTA</small><h1>${w(['trip','london','','bookings','expenses'][page])}</h1>${page===0&&dates.length?`<div class=row>${icon('calendar')} ${day(dates[0],1)} – ${day(dates.at(-1),1)}</div>`:''}</div>`
}
function tripPage(i){return `<div data-own class=trip>${[overviewPage,londonPage,null,bookingsPage,expensesPage][i]()}</div>`}
const nothing=()=>`<div class="card pad"><p>${w('empty')}${shared?'':' '+w('signin')}</p><div class="row acts">${shared?'':btn(say('login'),'loginBox()','primary')}${importBtn()}</div></div>`
const importBtn=()=>btn(w('imp'),"$('#tripFile').click()")+`<input id=tripFile type=file accept=".json,application/json" hidden onchange="importTrip(this)">`

function flightCard({e,j}){
 const end=(code,time,label,approx)=>`<div><small>${label}</small><b class=clock>${time?(approx?'≈ ':'')+esc(time):'—'}</b><span>${esc(code||w('blank'))}</span></div>`
 const line=(label,v)=>`<div><dt>${label}</dt><dd>${v?esc(v):`<i>${w('blank')}</i>`}</dd></div>`
 return `<div class="card pad flight"><div class=row><b>${day(e.date,1)}</b><span class=chips>${chips(e)}</span></div>
<div class=leg>${end(tx(e,'from')||tx(e,'title'),e.time,w('depart'))}<span class=arrow>→</span>${end(tx(e,'to'),e.endTime,w('arrive'),e.approx)}</div>
<dl>${line(w('carrier'),e.carrier)}${line(w('number'),e.number)}${line(w('duration'),e.duration)}${line(w('baggage'),e.baggage)}${line(w('price'),hasPrice(e)?coin(e):'')}${e.ref?line(w('ref'),e.ref):''}</dl>
${e.notes?`<p class=itineraryNote>${noteOf(e)}</p>`:''}${editBtns(3,j)}</div>`
}
function bookingCard({e,j}){
 const stay=+e.kind===1
 const when=(d,t)=>[validDate(d)||d?day(d):'',esc(t||'')].filter(Boolean).join(' ')
 const nights=stay&&validDate(e.date)&&validDate(e.endDate)?Math.round((Date.parse(e.endDate)-Date.parse(e.date))/864e5):0
 const span=stay?`${w('checkin')} ${when(e.date,e.time)}${e.endDate?`<br>${w('checkout')} ${when(e.endDate,e.endTime)}`:''}${nights>0?' · '+nights+(lang==='zh-Hant'?' 晚':lang==='pl'?' noc.':nights===1?' night':' nights'):''}`:when(e.date,e.time)+(e.endTime?'–'+esc(e.endTime):'')||w('undated')
 return `<div class="card pad"><div class=row><h3>${esc(tx(e,'title'))}</h3><span class=chips>${chips(e)}</span></div><p>${span}</p>${hasPrice(e)?`<p><b>${coin(e)}</b></p>`:''}${e.deposit?`<p>${w('deposit')} · ${esc(tx(e,'deposit'))}</p>`:''}${e.where?`<p>${mapLink(e.where)}</p>`:''}${e.details?`<p class=itineraryNote>${esc(tx(e,'details'))}</p>`:''}${e.ref?`<p>${esc(e.ref)}</p>`:''}${e.notes?`<p class=itineraryNote>${noteOf(e)}</p>`:''}${editBtns(3,j)}</div>`
}
function dashboard(get=visible){
 const tile=(label,list)=>`<div class="card pad tile"><small>${label}</small><b>${list.filter(x=>isDone(x.e)).length} / ${list.length}</b><span>${w('done')}</span></div>`
 return `<div class=tiles>${kinds().map((k,i)=>{const list=get(3,i);return list.length?tile(k,list):''}).join('')}</div>`
}
const checkRow=({e,j})=>`<li class="${isDone(e)?'ok':''}"><span class=tick>${isDone(e)?'✓':''}</span><button class=plain onclick="editTrip(3,${j})">${esc(tx(e,'title'))}</button><span class=chips>${chips(e)}</span></li>`
function checklist(){
 const all=visible(3),part=done=>all.filter(x=>isDone(x.e)===done)
 return `<h2>${w('checklist')}</h2><div class="card pad"><div class=row><b>${part(true).length} / ${all.length} ${w('doneCount')}</b></div><div class=meter><i style="width:${all.length?part(true).length/all.length*100:0}%"></i></div>
<h3>${w('todo')} · ${part(false).length}</h3><ul class=checks>${part(false).map(checkRow).join('')}</ul><h3>${w('done')} · ${part(true).length}</h3><ul class=checks>${part(true).map(checkRow).join('')}</ul></div>`
}
function timeline(filter=()=>true,planFilter=()=>true,range=null,draft=false){
 const it=italyState(),shown=(draft?sorted(3):visible(3)).map(x=>x.e),items=shown.filter(filter),plans=ledger(1).filter(e=>planFilter(e)&&(draft||it.ready||!planItaly(e)))
 const days={},put=(d,time,html)=>{if(validDate(d)&&(!range||d>=range[0]&&d<=range[1]))(days[d]??=[]).push([time||'99',html])}
 const li=(time,text,tail='')=>`<li><time>${time||''}</time><span>${text}</span>${tail}</li>`
 for(const e of items){
  const k=+(e.kind||0),title=esc(tx(e,'title'))
  if(k===0){
   const route=e.from||e.to?`${esc(tx(e,'from')||'?')} → ${esc(tx(e,'to')||'?')}`:title,times=[e.time&&esc(e.time),e.endTime&&w('arrive')+' '+(e.approx?'≈ ':'')+esc(e.endTime)].filter(Boolean).join(' · ')
   put(e.date,e.time||e.endTime,li(times,`${w('flights')} · <b>${route}</b> ${esc([e.carrier,e.number].filter(Boolean).join(' '))}`,`<span class=chips>${chips(e)}</span>`))
  }else if(k===1){
   put(e.date,e.time||'15:01',li(esc(e.time||''),`${w('checkin')} · <b>${title}</b>`,`<span class=chips>${chips(e)}</span>`))
   put(e.endDate,'00',li(e.endTime?w('by').replace('{t}',esc(e.endTime)):'',`${w('checkout')} · ${title}`))
  }else put(e.date,e.time,li(esc(e.time||'')+(e.endTime?'–'+esc(e.endTime):''),`<b>${title}</b>`,`<span class=chips>${chips(e)}</span>`))
 }
 for(const e of plans)put(e.date,e.time,li(esc(e.time||'')+(e.endTime?'–'+esc(e.endTime):''),`${typeNames()[planType(e)]} · <b>${esc(tx(e,'title'))}</b>`))
 const stays=shown.filter(e=>+e.kind===1&&validDate(e.date)&&validDate(e.endDate))
 if(draft&&it.dates&&(Date.parse(it.dates[1])-Date.parse(it.dates[0]))/864e5<=60)for(let d=it.dates[0];d<it.dates[1];d=nextDay(d))days[d]??=[]
 const dates=Object.keys(days).sort()
 if(!dates.length)return `<p>${w('empty')}</p>`
 const full=[];for(let d=dates[0];d<=dates.at(-1)&&full.length<=60;d=nextDay(d))full.push(d)
 const list=full.length>60?dates:full
 const planning=d=>!draft&&!it.ready&&it.dates&&d>=it.dates[0]&&d<it.dates[1]
 let carded=false
 return `<ol class=days>${list.map((d,n)=>{if(planning(d)&&!days[d]){if(carded)return '';carded=true;return `<li>${italyCard()}</li>`}const bed=stays.filter(e=>e.date<=d&&e.endDate>d);return `<li class="card pad"><h3>${day(d,1)}</h3><ul>${(days[d]||[]).sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]).join('')}</ul>${bed.length?`<p class=bed>${icon('moon')} ${w('night')} · ${bed.map(e=>esc(tx(e,'title'))).join(' / ')}</p>`:draft&&it.dates&&d>=it.dates[0]&&d<it.dates[1]?`<p class="bed warn">${icon('moon')} ${w('undecided')}</p>`:planning(d)?`<p class=bed>${icon('moon')} ${w('itPlan')}</p>`:n<list.length-1?`<p class="bed warn">${icon('moon')} ${w('noStay')}</p>`:''}</li>`}).join('')}</ol>`
}
function budgetTracker(all=true){
 const items=all?ledger(3):visible(3).map(x=>x.e),sum=list=>{
  const cents=[0,0];for(const e of list)if(hasPrice(e))cents[+e.currency?1:0]+=Math.round(+e.amount*100)
  return [['€',cents[0]],['£',cents[1]]].filter(x=>x[1]).map(x=>x[0]+(x[1]/100).toFixed(2)).join(' + ')||'—'
 }
 const paid=items.filter(e=>e.payment==='2'),booked=items.filter(e=>isDone(e)&&e.payment!=='2'),open=items.filter(e=>!isDone(e)&&e.payment!=='2'),missing=paid.filter(e=>!hasPrice(e))
 const line=(label,v,list)=>`<div class=money><span><b>${label}</b>${list?.length?`<small>${list.map(e=>esc(tx(e,'title'))).join(lang==='zh-Hant'?'、':', ')}</small>`:''}</span><b>${v}</b></div>`
 return `<h2>${w('budget')}</h2><div class="card pad">${line(w('bPaid'),sum(paid),paid.filter(hasPrice))}${missing.length?line(w('bMissing'),missing.length,missing):''}${line(w('bBooked'),sum(booked),booked.filter(hasPrice))}${line(w('bTodo'),sum(open),open.filter(hasPrice))}${line(w('bShared'),sum(ledger(4)))}${all||italyState().ready?line(w('bItaly'),'€'+stats(r).total):''}<p>${w('bNote')}</p></div>`
}
const flightsBlock=(filter=()=>true)=>{const f=sorted(3,0).filter(x=>filter(x.e));return f.length?`<h2>${w('flights')}</h2><div class=grid>${f.map(flightCard).join('')}</div>`:''}
function overviewPage(){
 if(!ledger(3).length&&!ledger(1).length)return nothing()+`<br>${btn(w('italy')+' · '+w('plan'),'tab(1)','primary')}`
 return `${dashboard()}${flightsBlock()}<h2>${w('itinerary')}</h2>${timeline()}${italyDates()?'':italyCard()}${checklist()}${budgetTracker(false)}<br>${btn(w('italy')+' · '+w('plan'),'tab(1)','primary')}`
}
function londonPage(){
 const stays=sorted(3).filter(x=>+x.e.kind>0&&inLondon(x.e)),stay=stays.find(x=>+x.e.kind===1&&validDate(x.e.date)&&validDate(x.e.endDate))
 return `${flightsBlock(inLondon)}${stays.length?`<h2>${w('stays')}</h2><div class=grid>${stays.map(bookingCard).join('')}</div>`:''}
<h2>${w('plansTitle')}</h2>${planBlock('0')}
${stay?`<h2>${w('itinerary')}</h2>${timeline(inLondon,e=>!planItaly(e),[stay.e.date,stay.e.endDate])}`:''}${!stays.length&&!ledger(1).length?nothing():''}`
}
function bookingsPage(){
 const head=`<p>${shared?say('booking'):w('localNote')}</p><div class="row acts">${btn('+ '+w('add'),'editTrip(3)','primary')}${importBtn()}</div>`
 if(!ledger(3).length)return head+(shared?`<p>${w('empty')}</p>`:`<p>${w('empty')} ${w('signin')}</p>`)
 return head+dashboard()+italyCard()+flightsBlock()+[1,2,3].map(k=>{const x=visible(3,k);return x.length?`<h2>${kinds()[k]}</h2><div class=grid>${x.map(bookingCard).join('')}</div>`:''}).join('')+checklist()
}
function expensesPage(){
 return budgetTracker()+`<div class=row><h2>${w('payments')}</h2>${btn('+ '+w('addPay'),'editTrip(4)','primary')}</div><p>${w('split')}</p><div class=grid>${balances()}</div>
<div class=grid>${sorted(4).map(({e,j})=>`<div class="card pad"><div class=row><h3>${esc(tx(e,'title'))}</h3><b>${people[+e.payer?1:0]} · ${coin(e)}</b></div><p>${e.date?day(e.date):''}</p>${e.notes?`<p class=itineraryNote>${noteOf(e)}</p>`:''}${editBtns(4,j)}</div>`).join('')}</div>`
}
function balances(){
 return ['EUR','GBP'].map((unit,c)=>{
 let paid=[0,0]
 for(const entry of ledger(4))if(+entry.currency===c)paid[+entry.payer]+=Math.round(+entry.amount*100)
 const fmt=n=>(c?'£':'€')+(n/100).toFixed(2)
 const total=paid[0]+paid[1],owed=paid[0]-Math.ceil(total/2)
 return `<div class=balance><div class=row><b>${unit}</b><b>${fmt(total)}</b></div><p>${people[0]} · ${fmt(paid[0])}　${people[1]} · ${fmt(paid[1])}</p>${owed?(owed>0?people[1]+' → '+people[0]:people[0]+' → '+people[1])+' · '+fmt(Math.abs(owed)):w('settled')}</div>`
 }).join('')
}

function editTrip(i,index=-1,draft){
 const saved=ledger(i)[index],item=draft||(saved?{...saved,...Object.fromEntries(textFields.map(f=>[f,tx(saved,f)]))}:{}),k=+(item.kind||0)
 const typed=i===1&&index>=0&&item.type===undefined?'2':item.type
 const field=(name,label,type='text',extra='')=>`<label>${label}<input name="${name}" type="${type}" value="${esc(item[name]??'')}" ${extra}></label>`
 const choose=(name,label,values,extra='')=>`<label>${label}<select name="${name}" ${extra}>${options(values,(name==='type'?typed:item[name])||0)}</select></label>`
 const when=(a,b,c,d)=>field('date',w(a),'date')+field('time',w(b),'time')+field('endDate',w(c),'date')+field('endTime',w(d),'time')
 const money=field('amount',w('price'),'number','min="0" step="0.01" max="9999999"')+choose('currency',w('currency'),['EUR','GBP'])
 const body=field('title',w(i===1?'place':i===3?'title':'expense'),'text','required maxlength="140" pattern=".*\\S.*"')+
 (i===1?choose('type',w('type'),typeNames())+choose('area',w('area'),[w('london'),w('italy')])+field('date',w('date'),'date')+field('time',w('time'),'time')+field('endTime',w('endTime'),'time')+field('where',w('where'))
 :i===4?field('date',w('date'),'date')+field('amount',w('paidTotal'),'number','required min="0.01" step="0.01" max="9999999"')+choose('currency',w('currency'),['EUR','GBP'])+choose('payer',w('payer'),people)
 :choose('kind',w('kind'),kinds(),`onchange="editTrip(3,${index},Object.fromEntries(new FormData(this.form)))"`)+choose('status',w('status'),statuses())+choose('payment',w('pay'),payments())+(k?choose('area',w('area'),pick3([['Decide automatically','自動判斷','Automatycznie'],['Southern Italy','義大利南部','Południowe Włochy'],['Another part','其他行程','Inna część']])):'')+
  (k===0?field('from',w('from'))+field('to',w('to'))+when('depDate','depTime','arrDate','arrTime')+field('carrier',w('carrier'))+field('number',w('number'))+field('duration',w('duration'))+field('baggage',w('baggage'))
  :k===1?when('inDate','inTime','outDate','outTime')+field('deposit',w('deposit'))
  :when('date','time','endDate','endTime')+(k===2?field('from',w('from'))+field('to',w('to'))+field('carrier',w('company')):''))+money+(k?field('where',w('link'))+`<label>${w('details')}<textarea name=details rows=5>${esc(item.details??'')}</textarea></label>`:'')+field('ref',w('ref')))+
 `<label>${w('notes')}<textarea name="notes">${esc(item.notes??'')}</textarea></label>`
 if($('dialog').open)$('dialog').close()
 modal(w(['','plansTitle','','bookings','expenses'][i]),`<form class=tripForm onsubmit="saveTrip(event,${i},${index})">${i===3&&item.cook==='1'?'<input type=hidden name=cook value=1>':''}${body}<div class=row><button type=button onclick="$('dialog').close()">${w('cancel')}</button><button class=primary>${w('save')}</button></div></form>`)
 $('dialog').scrollTop=0
}
function saveTrip(event,i,index){
 event.preventDefault()
 const list=ledger(i),old=list[index]||{}
 const form=Object.fromEntries(new FormData(event.target))
 const moved=['status','date','time','endDate','endTime'].some(f=>f in form&&String(form[f]||'')!==String(old[f]||(f==='status'?'0':'')))
 if(i===3&&index>=0&&isDone(old)&&moved&&!confirm(w('sure')))return
 // An entry with a translation is edited in the language on screen.
 for(const f of textFields)if(suffix()&&old[f+suffix()]&&f in form){form[f+suffix()]=form[f];delete form[f]}
 // Keep fields that the form does not show.
 const record={...old,...form}
 if(old.approx&&form.endTime!==old.endTime)delete record.approx
 if(old.importedNote&&old.notes!==record.notes)delete record.importedNote
 if(index<0)list.push(record)
 else list[index]=record
 $('dialog').close();save();render()
}
function removeTrip(i,index){
 if(!confirm(w('delSure')))return
 ledger(i).splice(index,1);save();render()
}

// Import: adds missing bookings, confirms matching ones and never replaces text the user entered.
const importFields=['id','title','kind','status','payment','from','to','date','time','endDate','endTime','approx','carrier','number','duration','baggage','deposit','amount','currency','ref','notes','area','cook','where','details',...textFields.flatMap(f=>[f+'_zh',f+'_pl'])]
const factFields=['status','date','time','endDate','endTime','approx']
const plain=x=>String(x??'').replace(/\r\n/g,'\n').trim()
function mergeTrip(list,incoming,updateOnly=[]){
 const next=list.map(e=>({...e})),used=new Set(),count=[0,0,0]
 for(const item of incoming){
  let at=next.findIndex((e,n)=>!used.has(n)&&e.id===item.id),same=at>=0
  if(!same){
   const near=next.map((e,n)=>n).filter(n=>{const e=next[n];return !used.has(n)&&!e.id&&item.date&&+(e.kind||0)===+item.kind&&e.date===item.date&&(+item.kind<2||e.title.trim().toLowerCase()===item.title.toLowerCase())})
   if(near.length===1)at=near[0]
  }
  if(at<0&&updateOnly.includes(item.id))continue
  if(at<0){used.add(next.length);next.push({...item});count[0]++;continue}
  used.add(at)
  const e=next[at],before=JSON.stringify(e)
  for(const f of Object.keys(item).sort((a,b)=>/_(zh|pl)$/.test(a)-/_(zh|pl)$/.test(b))){
   const base=f.match(/^(.*)_(zh|pl)$/)?.[1]
   if(base){
    // Translate only text that still matches, and carry over anything added after it.
    const own=plain(e[base]),source=plain(item[base])
    if(!e[f]&&source&&own.startsWith(source))e[f]=item[f]+own.slice(source.length)
    continue
   }
   const blank=e[f]===undefined||e[f]===''||(f==='payment'&&e[f]==='0')
   if(f==='currency'){if(!hasPrice(JSON.parse(before))&&hasPrice(item))e[f]=item[f];else e[f]??=item[f]}
   else if(blank||(!same&&factFields.includes(f)))e[f]=item[f]
  }
  count[JSON.stringify(e)===before?2:1]++
 }
 return {next,count}
}
function readImport(text){
 const data=JSON.parse(text)
 if(data?.format!=='andiamo-trip-1'||!Array.isArray(data.bookings)||!data.bookings.length||data.bookings.length>200)throw Error()
 for(const e of data.bookings){
  if(!e||typeof e.id!=='string'||!e.id||typeof e.title!=='string'||!e.title.trim())throw Error()
  if(!Object.entries(e).every(([k,v])=>importFields.includes(k)&&typeof v==='string'&&v.length<=2000))throw Error()
  if(!/^[0-3]$/.test(e.kind)||!/^[0-4]$/.test(e.status)||(e.payment&&!/^[0-4]$/.test(e.payment))||(e.area&&!/^[0-2]$/.test(e.area))||(e.cook&&e.cook!=='1')||[e.date,e.endDate].some(d=>d&&!validDate(d))||(e.amount&&!(+e.amount>=0)))throw Error()
 }
 if(new Set(data.bookings.map(e=>e.id)).size!==data.bookings.length)throw Error()
 const route=data.route||[]
 if(!Array.isArray(route)||!route.every(x=>names.includes(x?.n)&&Number.isInteger(x.k)&&x.k>=0&&x.k<=30))throw Error()
 const updateOnly=Array.isArray(data.updateOnly)?data.updateOnly:[]
 return {bookings:data.bookings,updateOnly,route,routeName:typeof data.routeName==='string'?data.routeName.slice(0,80):''}
}
async function importTrip(input){
 const file=input.files[0]
 input.value=''
 if(!file)return
 let data
 try{if(file.size>200000)throw Error();const text=await file.text();data=JSON.parse(text)?.format==='andiamo-options-1'?readOptions(text):readImport(text)}catch{return alert(w('impBad'))}
 pendingImport=data
 const {count}=data.options?mergeOptions(data.options):mergeTrip(ledger(3),data.bookings,data.updateOnly)
 modal(w('imp'),`<div data-own>${shared?'':`<p class=warn>${w('impLocal')}</p>`}<p>${w('impAsk')}<b>${count.join(' / ')}</b></p><div class="row acts">${btn(w('impGo'),'applyImport()','primary')}${btn(w('cancel'),"$('dialog').close()")}</div></div>`)
}
let pendingImport
function applyImport(){
 const data=pendingImport
 $('dialog').close()
 if(!data)return
 pendingImport=null
 if(data.options){book()[5]=mergeOptions(data.options).next;save();if(page===2)tab(6);else{navTo(2);tab(6)}return}
 const {next}=mergeTrip(ledger(3),data.bookings,data.updateOnly)
 book()[3]=next
 const sign=a=>JSON.stringify(a.stops.map(t=>[t.n,t.k])),wanted=JSON.stringify(data.route.map(x=>[x.n,x.k]))
 if(data.route.length&&!s.routes.some(a=>sign(a)===wanted)){
  const stops=data.route.map(x=>stop(x.n,x.k)),free=s.routes.findIndex(a=>!a.stops.length)
  if(free>=0)s.routes[free].stops=stops
  else s.routes.push({...fresh(data.routeName||'Trip'),stops})
 }
 save();render()
 clearTimeout(timer);$('#toast').textContent=w('impDone');$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,4500)
}

// Options to discuss. The proposals, votes and comments live in the shared plan, never in this repository.
const optChoices=()=>pick3([['Not for me','不太想','Raczej nie'],['OK','可以','Może być'],['I like it','喜歡','Podoba mi się']])
let optDraft=''
function optionsPage(){
 const all=ledger(5),options=all.filter(o=>o.kind==='option'),notes=all.filter(o=>o.kind==='note')
 const lines=t=>`<ul>${t.split('\n').filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`
 const votes=o=>people.map((name,i)=>{
  const mine=!shared||shared.slot===i,at=o.votes?.[i]
  return `<div class=optVote><b>${name}</b><span>${optChoices().map((label,k)=>`<button class="${at===k?'on':''}" ${mine?'':'disabled'} aria-pressed=${at===k} onclick="voteOption('${esc(o.id)}',${i},${k})">${label}</button>`).join('')}</span></div>`
 }).join('')
 const card=o=>`<section class="card pad option"><div class=row><h2>${esc(tx(o,'title'))}</h2>${o.votes?.[0]===2&&o.votes?.[1]===2?chip('✓ '+w('bothLike'),'green'):''}</div>
<div class=optScroll><table><thead><tr><th>${w('date')}</th><th>${w('planCol')}</th><th>${w('stayCol')}</th></tr></thead><tbody>${(o.days||[]).map(d=>`<tr><td>${day(d.date)}</td><td>${esc(tx(d,'plan'))}</td><td>${esc(tx(d,'stay')||'—')}</td></tr>`).join('')}</tbody></table></div>
<h3>${w('pros')}</h3>${lines(tx(o,'pros'))}<h3>${w('cons')}</h3>${lines(tx(o,'cons'))}${votes(o)}</section>`
 const facts=options[0]?.facts||[]
 const table=options.length>1&&facts.length?`<h2>${w('compare')}</h2><div class="card pad optScroll"><table><thead><tr><th></th>${options.map(o=>`<th>${esc(tx(o,'short')||tx(o,'title'))}</th>`).join('')}</tr></thead><tbody>${facts.map((f,n)=>`<tr><th>${esc(tx(f,'label'))}</th>${options.map(o=>`<td>${esc(o.facts?.[n]?tx(o.facts[n],'value'):'')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''
 const talk=ledger(6)
 return `<div data-own class=trip id=italyoptions><h2>${w('optTitle')}</h2><p>${w('optHint')}</p>${options.length?'':`<div class="card pad"><p>${w('optNone')}${shared?'':' '+w('signin')}</p></div>`}
${notes.map(n=>`<div class="card pad optNote"><p>${esc(tx(n,'text'))}</p></div>`).join('')}<div class=options>${options.map(card).join('')}</div>${table}
${options.length||talk.length?`<h2>${w('discuss')}</h2><div class="card pad">${talk.map((c,n)=>`<div class=optComment><b>${people[+c.by?1:0]}</b><span>${esc(c.text)}</span>${!shared||shared.slot===+c.by?btn('×',`dropComment(${n})`,'plain'):''}</div>`).join('')}<form class="row optForm" onsubmit="sendComment(event)">${shared?'':`<select name=by aria-label="Traveller">${options2(people)}</select>`}<input name=text maxlength=1000 autocomplete=off placeholder="${w('say')}" value="${esc(optDraft)}" oninput="optDraft=this.value"><button class=primary>${w('send')}</button></form></div>`:''}</div>`
}
const options2=list=>options(list,0)
function voteOption(id,i,k){
 if(shared&&shared.slot!==i)return
 const o=ledger(5).find(x=>x.id===id)
 if(!o)return
 const v=[o.votes?.[0]??null,o.votes?.[1]??null];v[i]=v[i]===k?null:k;o.votes=v
 save();render()
}
function sendComment(event){
 event.preventDefault()
 const f=event.target,text=f.text.value.trim()
 if(!text)return
 ledger(6).push({by:shared?shared.slot:+f.by.value,text,at:new Date().toISOString()})
 optDraft='';document.activeElement.blur();save();render()
}
function dropComment(n){if(confirm(w('delSure'))){ledger(6).splice(n,1);save();render()}}
function readOptions(text){
 const data=JSON.parse(text),str=v=>typeof v==='string'&&v.length<=3000,flat=o=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.values(o).every(str)
 if(!Array.isArray(data.options)||!data.options.length||data.options.length>20)throw Error()
 for(const {days=[],facts=[],...rest} of data.options){
  if(!flat(rest)||!/^[\w-]{1,60}$/.test(rest.id)||!['option','note'].includes(rest.kind)||'votes' in rest)throw Error()
  if(![days,facts].every(list=>Array.isArray(list)&&list.length<=60&&list.every(flat))||!days.every(d=>validDate(d.date)))throw Error()
 }
 return {options:data.options}
}
// Importing again refreshes the text and keeps votes and comments.
function mergeOptions(incoming){
 const next=[...ledger(5)],count=[0,0,0]
 for(const o of incoming){
  const at=next.findIndex(x=>x.id===o.id)
  if(at<0){next.push(o);count[0]++;continue}
  const fresh=next[at].votes?{...o,votes:next[at].votes}:{...o}
  count[JSON.stringify(fresh)===JSON.stringify(next[at])?2:1]++;next[at]=fresh
 }
 return {next,count}
}
