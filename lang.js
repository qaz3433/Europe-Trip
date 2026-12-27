const languageKey='andiamo.language'
let lang=localStorage.getItem(languageKey)||'en'
const phrases=`Place or activity|地點或活動|Miejsce lub atrakcja
Booking name|預訂名稱|Nazwa rezerwacji
Expense|支出項目|Wydatek
Date|日期|Data
Time|時間|Godzina
Category|類別|Kategoria
Flight|航班|Lot
Status|狀態|Status
Planned|規劃中|W planach
Confirmed|已確認|Potwierdzono
Reference (optional)|預訂編號（選填）|Numer rezerwacji (opcjonalnie)
Total paid|實付總額|Zapłacona kwota
Currency|幣別|Waluta
Paid by|付款人|Kto zapłacił
Notes|備註|Uwagi
Cancel|取消|Anuluj
Save|儲存|Zapisz
Change this confirmed booking?|要修改這筆已確認的預訂紀錄嗎？|Zmienić tę potwierdzoną rezerwację?
Delete this entry from this browser?|確定從此瀏覽器刪除這筆紀錄？|Usunąć ten wpis z przeglądarki?
Settled|已結清|Rozliczono
Add a London stop and an optional date and time.|新增倫敦景點，可選填日期和時間。|Dodaj miejsce w Londynie. Data i godzina są opcjonalne.
Local records only. No reservations are made or changed.|僅供本機記錄，不會向業者訂位或更改預訂。|Tylko lokalne wpisy. Nie tworzymy ani nie zmieniamy rezerwacji u usługodawcy.
Actual payments only. Split equally in each currency. Jill covers any odd cent.|只記實付金額，各幣別分開均分。無法平分的 1 分由 Jill 負擔。|Tylko faktyczne płatności. Podział po połowie dla każdej waluty. Nieparzysty cent lub pens pokrywa Jill.
Add activity|新增活動|Dodaj atrakcję
Add booking|新增預訂紀錄|Dodaj rezerwację
Add expense|新增支出|Dodaj wydatek
Edit|編輯|Edytuj
Delete|刪除|Usuń
View bookings|查看預訂紀錄|Pokaż rezerwacje
Overview|總覽|Przegląd
London|倫敦|Londyn
Southern Italy|義大利南部|Południowe Włochy
Bookings|預訂紀錄|Rezerwacje
Shared Expenses|共同支出|Wspólne wydatki
OUR GETAWAY|我們的假期|NASZE WAKACJE
2 travellers|2 位旅客|2 osoby
Positano, Italy|義大利，波西塔諾|Positano, Włochy
Explore Destinations|探索景點|Odkrywaj miejsca
Build Our Route|規劃路線|Zaplanuj trasę
Transportation|交通比較|Transport
Budget & Accommodation|預算與住宿|Budżet i noclegi
Compare Options|方案討論|Porównanie opcji
Sights & Food|景點與美食|Zwiedzanie i jedzenie
Cooking Class|廚藝教室|Warsztaty kulinarne
Local demo · Saved on this browser only|本機示範版 · 僅儲存於此瀏覽器|Wersja demo · Zapis tylko w tej przeglądarce
Local demo · Sample plans saved in this browser only. No cross-device sync.|本機示範版 · 行程只存在此瀏覽器，不會跨裝置同步。|Wersja demo · Plany są zapisywane tylko w tej przeglądarce, bez synchronizacji między urządzeniami.
Photography|照片來源|Źródła zdjęć
Restore previous plan|還原之前的行程|Przywróć poprzedni plan
Replace your current plan with the previous one?|確定用先前行程取代目前的行程？|Zastąpić bieżący plan poprzednim?
Where shall we go?|我們想去哪裡？|Dokąd jedziemy?
All destinations|所有地點|Wszystkie miejsca
Shared interests|共同感興趣|Wspólne zainteresowania
In route|已加入行程|Na trasie
Undecided|未決定|Do ustalenia
Tap each name to cycle through Maybe, Keen and Agree. When both of you agree, the stop joins your current route with zero nights.|點選名字切換「考慮中、感興趣、同意」。兩人都同意後，地點會自動加入目前路線，預設住 0 晚。|Kliknij imię, aby zmienić głos. Gdy obie wybierzecie „Zgoda”, miejsce trafi na bieżącą trasę bez noclegu.
Maybe|考慮中|Może
Keen|感興趣|Chcę
Agree|同意|Zgoda
Both agree|兩人都同意|Obie za
Mutually agreed|雙方已同意|Obie za
Both interested|兩人都感興趣|Obie zainteresowane
interested|感興趣|zainteresowana
Add to route|加入路線|Dodaj do trasy
Comment|留言|Komentarz
More about|深入了解|Więcej o miejscu
Discussion|討論|Dyskusja
Share an idea…|分享想法…|Podziel się pomysłem…
Post|發佈|Opublikuj
No matches yet.|目前沒有符合的地點。|Brak pasujących miejsc.
Coast|海岸|Wybrzeże
City|城市|Miasto
Village|村莊|Wieś
Island|島嶼|Wyspa
History|歷史|Historia
Lemon groves, sea views and a swim at Marina Grande.|漫步檸檬園，欣賞海景，在大港游泳。|Gaje cytrynowe, widoki na morze i kąpiel w Marina Grande.
Walk down to the fishing harbour for lunch, then linger over a lemon granita.|走到漁港享用午餐，再慢慢品嚐檸檬冰沙。|Zejdź na obiad do portu rybackiego, a potem spróbuj cytrynowej granity.
Stone lanes and ancient cave homes in the Sassi.|探索薩西區的石巷與古老洞穴民居。|Kamienne uliczki i dawne domy w jaskiniach dzielnicy Sassi.
Take the ridge walk at sunset and stay overnight to see the ravine light up.|日落時沿山脊散步，住一晚欣賞峽谷燈火。|Przejdź grzbietem o zachodzie słońca i zostań na noc, by zobaczyć rozświetlony wąwóz.
Blue coves and cliffside paths above the bay.|探索湛藍海灣和懸崖步道。|Błękitne zatoczki i ścieżki na klifach nad zatoką.
Catch an early ferry and explore Anacapri before the day crowds arrive.|搭早班船，在人潮抵達前逛逛安娜卡普里。|Popłyń wczesnym promem i zwiedź Anacapri przed przybyciem tłumów.
Pizza, street markets and a maze of old town lanes.|披薩、街頭市集和迷宮般的老城巷弄。|Pizza, targi uliczne i labirynt uliczek starego miasta.
Pair a walk down Spaccanapoli with the archaeological museum.|沿斯帕卡拿坡里街散步，再參觀考古博物館。|Połącz spacer po Spaccanapoli z wizytą w muzeum archeologicznym.
Pastel houses tumbling down to the Tyrrhenian Sea.|粉彩房屋沿山坡一路延伸至第勒尼安海。|Pastelowe domy na zboczu schodzącym do Morza Tyrreńskiego.
Allow time for steep stairs between the beach and the upper town.|海灘和上城之間階梯陡峭，記得預留時間。|Zarezerwuj czas na strome schody między plażą a górną częścią miasta.
Roman streets beneath Mount Vesuvius.|維蘇威火山下的古羅馬街道。|Rzymskie ulice u stóp Wezuwiusza.
Start at the Forum and bring water for a half-day among the ruins.|從廣場出發，帶足飲水，安排半天探索遺址。|Zacznij od Forum i zabierz wodę na pół dnia zwiedzania ruin.
Cathedral steps, paper mills and a lively waterfront.|主教座堂階梯、造紙坊和熱鬧的海濱。|Schody katedry, papiernie i tętniące życiem nabrzeże.
Follow the valley inland for a quieter afternoon.|沿山谷往內陸走，享受寧靜的午後。|Wybierz się w głąb doliny na spokojne popołudnie.
Whitewashed trulli in the olive groves of Puglia.|普利亞橄欖園間的白色圓頂石屋。|Bielone domki trulli wśród gajów oliwnych Apulii.
Walk the lanes of Aia Piccola early in the morning.|清晨漫步艾亞皮科拉區的小巷。|O poranku przejdź się uliczkami Aia Piccola.
Our route|我們的路線|Nasza trasa
Trip summary|行程摘要|Podsumowanie
Travel time|交通時間|Czas podróży
Budget for two|雙人預算|Budżet dla dwóch osób
Estimates · Needs checking|估算 · 待查證|Szacunki · Do sprawdzenia
Our preferences|我們的偏好|Nasze preferencje
None yet|尚無|Jeszcze brak
Still to decide|待決定|Do ustalenia
Agree on|待雙方同意：|Do uzgodnienia:
Adjust nights.|調整住宿晚數。|Dostosuj liczbę noclegów.
Check transfers and stays.|確認交通接駁與住宿。|Sprawdź przesiadki i noclegi.
Add places from Explore Destinations.|從「探索景點」加入地點。|Dodaj miejsca w zakładce „Odkrywaj miejsca”.
Fully allocated|已全部分配|Wszystkie przydzielone
over limit|晚超出上限|ponad limit
unassigned|晚未分配|do przydzielenia
New route|新路線|Nowa trasa
Name this proposal|為路線命名|Nazwij trasę
Duplicate|複製|Duplikuj
Drag to reorder or expand a base to move it. Zero nights makes a day trip.|拖曳排序，或展開住宿地點調整順序。0 晚表示當日往返。|Przeciągnij, aby zmienić kolejność, lub rozwiń bazę noclegową. Zero noclegów oznacza wycieczkę jednodniową.
Base|住宿地點|Baza
Day trip|當日往返|Wycieczka jednodniowa
Booking details unavailable · proposal only|尚無預訂資料 · 僅為提案|Brak danych rezerwacji · Tylko propozycja
Arrival and departure flights unavailable in preview.|預覽版沒有來回航班資訊。|Brak danych lotów w podglądzie.
Compare proposals|比較路線|Porównaj trasy
Selected|已選取|Wybrano
Edit route|編輯路線|Edytuj trasę
for two|兩人合計|dla dwóch osób
Compare transport|比較交通方式|Porównaj transport
Add stops to compare your route.|加入地點以比較交通方式。|Dodaj przystanki, aby porównać opcje.
Public transport|大眾運輸|Transport publiczny
Rental car|租車|Wynajem auta
Ferries + local transit|渡輪與當地交通|Promy i komunikacja lokalna
Enter a price in euros and a quantity. Use 2 for two individual tickets, the number of days for a daily rate, or 1 for a full quote. Blank prices are excluded.|輸入歐元單價與數量。兩張單人票請填 2，日租請填天數，整筆報價請填 1。空白金額不列入計算。|Wpisz cenę w euro i ilość. Dla dwóch biletów wpisz 2, dla stawki dziennej liczbę dni, a dla całej oferty 1. Puste ceny są pomijane.
Use in budget|計入預算|Dodaj do budżetu
Train & transit|火車與大眾運輸|Kolej i komunikacja
Include extras outside the hire price.|另列租金以外的費用。|Uwzględnij opłaty poza ceną wynajmu.
Use one row per journey or fare.|每段車程或票種各填一列。|Każdy przejazd lub taryfę wpisz osobno.
Train ticket|火車票|Bilet kolejowy
Local transport|當地交通|Transport lokalny
Car hire|租金|Opłata za wynajem
Insurance|保險|Ubezpieczenie
Fuel|油費|Paliwo
Parking|停車費|Parkowanie
Tolls|過路費|Opłaty drogowe
Journey or fee|路段或費用|Przejazd lub opłata
Add fee|新增費用|Dodaj opłatę
Add journey or fee|新增路段或費用|Dodaj przejazd lub opłatę
Check the highlighted amount or quantity.|請檢查標示的金額或數量。|Sprawdź zaznaczoną kwotę lub ilość.
Enter at least one price on each side to compare.|兩邊各輸入至少一筆價格即可比較。|Podaj co najmniej jedną cenę po każdej stronie.
The entered costs are equal.|兩種方案費用相同。|Podane koszty są równe.
Saved for this route. Check prices again after route changes. “Use in budget” copies the current total. Apply again after editing to update the budget.|報價會依路線儲存。變更路線後請重新確認價格。「計入預算」會複製目前總額，修改後請再按一次。|Ceny zapisano dla tej trasy. Po zmianie trasy sprawdź je ponownie. „Dodaj do budżetu” kopiuje sumę. Po edycji kliknij ponownie.
Route comparison|路線比較|Porównanie trasy
Transport for two · sample estimate|雙人交通費 · 範例估算|Transport dla dwóch osób · Przykład
Travel between stops · sample time|站間交通 · 參考時間|Między przystankami · Przykładowy czas
Trip total for two · estimate|雙人旅費估算|Szacowany koszt dla dwóch osób
Flexibility and luggage|彈性與行李|Swoboda i bagaż
Neither of you has to drive. Transfers can mean stairs and carrying bags between stops.|兩人都不用開車。轉乘時可能要提行李爬樓梯、走到另一站。|Żadna z was nie musi prowadzić. Przesiadki mogą oznaczać schody i noszenie bagażu.
Choose your departure times and keep bags in the boot. Allow time for pickup, parking and return.|可自由決定出發時間，行李可放後車廂。須預留取車、停車與還車時間。|Same wybieracie porę wyjazdu, a torby zostają w bagażniku. Uwzględnijcie odbiór, parkowanie i zwrot auta.
Bay of Naples|拿坡里灣|Zatoka Neapolitańska
The EAV line connects Naples, Pompeii and Sorrento. Check how far your hotel is from the station.|EAV 鐵路連接拿坡里、龐貝與蘇連多。請確認住宿與車站的距離。|Linia EAV łączy Neapol, Pompeje i Sorrento. Sprawdź odległość hotelu od stacji.
Door-to-door travel depends on hotel parking and restricted traffic zones (ZTL), especially in Naples.|能否直接開到住宿處取決於停車位與交通限制區（ZTL），尤其是拿坡里。|Dojazd pod hotel zależy od parkingu i stref ograniczonego ruchu (ZTL), zwłaszcza w Neapolu.
Amalfi Coast|阿瑪菲海岸|Wybrzeże Amalfi
Ferries bypass road traffic but depend on weather and season. Buses can fill up.|渡輪可避開塞車，但受天氣與季節影響。公車可能客滿。|Promy omijają korki, ale zależą od pogody i sezonu. Autobusy bywają pełne.
You can stop along the way. Narrow bends, traffic and limited parking can add time.|可沿途停留。窄彎、塞車和有限的車位可能增加時間。|Można zatrzymywać się po drodze. Ciasne zakręty, korki i brak miejsc parkingowych wydłużają podróż.
Check ferry times, baggage charges and the last return sailing.|確認船班、行李費與回程末班船。|Sprawdź rozkład promów, opłaty za bagaż i ostatni powrót.
The island crossing still requires a ferry. Check mainland parking and seasonal vehicle restrictions.|上島仍需搭船。請確認本島停車與季節性車輛管制。|Na wyspę trzeba popłynąć promem. Sprawdź parking na lądzie i sezonowe ograniczenia dla aut.
Inland towns|內陸城鎮|W głębi lądu
Check connections and weekend timetables. A missed transfer can shorten your visit.|確認轉乘與週末班次。錯過轉車可能縮短遊覽時間。|Sprawdź przesiadki i weekendowe rozkłady. Spóźnienie może skrócić zwiedzanie.
You can combine villages in one day. Historic centres may require parking outside town.|一天可走訪多個村莊。老城區可能需要在城外停車。|Jednego dnia można odwiedzić kilka wiosek. W zabytkowych centrach czasem trzeba parkować poza miastem.
Costs to check|待確認費用|Koszty do sprawdzenia
Tickets for both travellers, local buses, luggage fees and any taxis.|雙人票費、當地公車、行李費及計程車。|Bilety dla dwóch osób, autobusy lokalne, bagaż i taksówki.
Hire, insurance, fuel, tolls, parking, additional driver and one-way fees.|租金、保險、油費、過路費、停車費、額外駕駛與異地還車費。|Wynajem, ubezpieczenie, paliwo, opłaty drogowe, parking, dodatkowy kierowca i zwrot w innym miejscu.
Needs checking · These examples use sample rates and times, not live fares or schedules.|待查證 · 範例費率和時間並非即時票價或班次。|Do sprawdzenia · Ceny i czasy są przykładowe. Brak danych na żywo.
How the estimates work|估算方式|Jak liczymy koszty
Each transfer counts once, or three times if it touches Matera or Alberobello. Public transport uses €32 and 1.5 hours per unit for two people. Driving uses €420 for a week plus €24 and 1 hour per unit. Figures exclude extra fees, ferry crossings, airport transfers, unlisted return journeys, waiting and parking time. Trip totals include your room, food and activity estimates.|每段算一單位，涉及馬泰拉或阿爾貝羅貝洛則算三單位。雙人大眾運輸每單位 €32、1.5 小時。自駕每週 €420，另加每單位 €24、1 小時。不含附加費、渡輪、機場接送、未列回程、等候與停車時間。旅費合計含住宿、餐飲及活動。|Odcinek liczymy raz, a przy Materze lub Alberobello trzykrotnie. Transport publiczny dla dwóch osób to 32 € i 1,5 godz. za jednostkę. Auto to 420 € tygodniowo plus 24 € i godzina za jednostkę. Pomijamy dopłaty, promy, transfery lotniskowe, niewpisane powroty, czas oczekiwania i parkowania. Suma obejmuje też noclegi, posiłki i atrakcje.
Budget preview|預算預覽|Podgląd budżetu
Comparing options leaves your budget unchanged. Current budget entry|比較不會修改預算。目前預算項目|Porównanie nie zmienia budżetu. Obecny wpis
Custom amount|自訂金額|Własna kwota
Leave undecided|暫不決定|Zdecyduj później
Use sample public transport|套用大眾運輸範例|Użyj przykładu komunikacji
Use sample rental car|套用租車範例|Użyj przykładu wynajmu
Choosing a budget estimate replaces the current transport entry. You can undo this.|套用估算會取代目前交通費。可復原。|Wybrany szacunek zastąpi koszt transportu. Można to cofnąć.
Sample rates per room for two · Availability and prices need checking.|雙人房參考價 · 房況與價格待確認。|Przykładowe ceny za pokój dwuosobowy · Sprawdź dostępność i ceny.
Boutique hotel|精品飯店|Hotel butikowy
Apartment|公寓|Apartament
€ / night|€／晚|€ za noc
Accommodation|住宿|Noclegi
Transport|交通|Transport
Meals|餐飲|Posiłki
Activities|活動|Atrakcje
Estimate for two|雙人費用估算|Szacunek dla dwóch osób
Excludes flights and unassigned nights. Changing stops, bases, nights or transport resets the travel estimate.|不含航班與未分配的住宿晚數。更改地點、住宿基地、晚數或交通方式會重算交通費。|Bez lotów i nieprzydzielonych noclegów. Zmiana przystanków, bazy, noclegów lub transportu resetuje koszt przejazdów.
Continue planning|繼續規劃|Planuj dalej
London plans are unavailable in this preview.|此預覽沒有倫敦行程。|Plan Londynu jest niedostępny w podglądzie.
Arrival and departure flights, accommodation and booking references are unavailable in this preview.|此預覽沒有來回航班、住宿和預訂編號。|W podglądzie nie ma lotów, noclegów ani numerów rezerwacji.
Italy estimate for two|義大利雙人預算|Włochy dla dwóch osób
Equal split|平均分攤|Po równo
each|每人|na osobę
Actual payments are unavailable.|尚無實際付款資料。|Brak danych o płatnościach.
Saved locally|已儲存在本機|Zapisano lokalnie
Undo|復原|Cofnij
Plan restored|已還原行程|Przywrócono plan
Comment added|已新增留言|Dodano komentarz
Stop removed|已移除地點|Usunięto przystanek
Budget updated|已更新預算|Zaktualizowano budżet
added to route|已加入路線|na trasie
Added|已加入|Dodano
Close|關閉|Zamknij
Close summary|關閉摘要|Zamknij podsumowanie
Selected route|目前路線|Wybrana trasa
Filter destinations|篩選地點|Filtruj miejsca
Comment as|留言身分|Autor komentarza
Move up|上移|Przesuń wyżej
Move down|下移|Przesuń niżej
Stay in|住宿地點|Miejsce noclegu
Fewer nights in|減少晚數|Mniej noclegów
More nights in|增加晚數|Więcej noclegów
Remove item|刪除項目|Usuń pozycję
Remove|移除|Usuń
price|單價|cena
quantity|數量|ilość
item|項目|pozycja
Use Public transport total in budget|大眾運輸總額計入預算|Dodaj transport publiczny do budżetu
Use Rental car total in budget|租車總額計入預算|Dodaj wynajem auta do budżetu
travel|交通|Transport
food|餐飲|Posiłki
extras|活動|Atrakcje
Wikimedia Commons photography|維基共享資源照片|Zdjęcia z Wikimedia Commons
See each file for creator and licence.|作者和授權資訊請見各檔案。|Autor i licencja w opisie każdego pliku.`.split('\n').map(line=>line.split('|'))
const lex=new Map(phrases.map(row=>[row[0],row]))
const expr=new RegExp(phrases.map(a=>a[0]).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g')
function tr(t){
 if(lang==='en')return t
 const zh=lang==='zh-Hant'
 const price=t.match(/^(Public transport|Rental car) costs (.*) less for two\.$/)
 if(price)return tr(price[1])+(zh?'兩人合計便宜 ':' kosztuje mniej o ')+price[2]
 return t.replace(expr,m=>lex.get(m)[zh?1:2]).replace(/(\d+) nights/g,(_,n)=>zh?n+' 晚':n+' '+(n==='1'?'noc':/[234]$/.test(n)&&!/^1[234]$/.test(n)?'noce':'nocy')).replace(/^(\d+)n$/g,zh?'$1 晚':'$1 noc.').replace(/ h\b/g,zh?' 小時':' godz.')
}
const originals=new WeakMap()
function localize(root=document.body){
 document.documentElement.lang=lang
 document.title='Andiamo · '+tr('Southern Italy')
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  if(n.parentElement.closest('script,textarea,svg,#language,[data-own]'))continue
  if(!originals.has(n))originals.set(n,n.data)
  n.data=tr(originals.get(n))
 }
 for(const el of root.querySelectorAll('[placeholder],[aria-label]')){
  if(el.id==='language')continue
  for(const attr of ['placeholder','aria-label']){
   const node=el.getAttributeNode(attr)
   if(!node)continue
   if(!originals.has(node))originals.set(node,node.value)
   node.value=tr(originals.get(node))
  }
 }
}
const language=document.querySelector('#language')
language.value=lang
language.onchange=()=>{
 lang=language.value
 localStorage.setItem(languageKey,lang)
 if(typeof render==='function') render()
 else localize()
}
