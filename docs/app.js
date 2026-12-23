const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const shared={
 en:{
 platform:'Platform',modules:'All modules',integrations:'Integrations',deployment:'Deployment',workflow:'Workflows',security:'Security',company:'Company',login:'Sign in',demo:'Book a demo',label:'AI orchestration platform',heading:'Enterprise AI.',accent:'Your rules.',
 lead:'Connect AI to Microsoft 365, your IT helpdesk and business systems. You decide what it can access and which actions need approval.',try:'Try a workflow',connect:'Works with',pause:'Pause animation',play:'Play animation',
 scenario:'Interactive example',ask:'What happens when AI needs permission?',explain:'Choose a request and take the role of the approver. Try both decisions to see what gets recorded. This example uses fictional data and has no access to live systems.',
 sim:'Simulation',approve:'Approve',decline:'Decline',reset:'Try again',review:'Awaiting your approval',approved:'Approved and recorded',declined:'Declined and recorded',no:'The request was closed without changing any data.',
 scenes:[
 ['IT support','“I’m locked out of my account. Can you help?”','Active Directory checked','The account is locked. The support ticket in Zammad confirms the helpdesk verified the employee’s identity.','Unlock the account without changing the password.','The account was unlocked. The ticket now includes the decision and the result.'],
 ['Time off','“Can I take Friday off?”','Leave balance checked','The employee has four days left. The request went to their manager.','Approve one day of annual leave.','Friday was approved. Three days of leave remain.'],
 ['Purchasing','“Can we order two monitors for the design team?”','Purchase request reviewed','The request matches the attached quote for two monitors.','Send the request to purchasing for review.','The approved request went to purchasing. No order has been placed.']],
 inside:'Inside KYRONIQ',explore:'Explore',enlarge:'Enlarge screenshot',close:'Close',menu:'Menu',language:'Language',
 items:[
 ['IT administration','Investigate a ticket, check server health and review a proposed fix before it runs.'],
 ['Personal assistant','Find a file or turn a Teams discussion into a draft email using the employee’s own permissions.'],
 ['Business intelligence','Ask a question about sales and turn the answer into a dashboard using SQL Server, Fabric or Power BI.'],
 ['Workflows & approvals','Route leave, expenses and purchase requests to the right manager using the Entra ID hierarchy.'],
 ['Document intelligence','Extract invoice data, check the results and export the fields to Excel.'],
 ['AI orchestrator','Choose local or cloud models and compare token use, response times and cost.']],
 guard:'Who controls access?',moreSecurity:'See the security architecture',
 faq:[['What can an employee see?','KYRONIQ uses existing Active Directory or Entra ID accounts. Administrators define permissions by role, department and connected system.'],['Where does the data go?','Choose an isolated cloud environment or run KYRONIQ on your own infrastructure. Local models through Ollama can process sensitive requests on your network.'],['How are actions reviewed?','The approver can review a proposed change before it runs. The audit trail records who made the request, which model responded and what action was taken.']],
 cta:'Bring a workflow of your own.',minutes:'See how it works in a 30-minute session with the KYRONIQ team.',contact:'Contact',solutions:'Solutions',privacy:'Privacy',terms:'Terms of use',credit:'Homepage concept by Baljeet Singh'
 },
 el:{
 platform:'Πλατφόρμα',modules:'Όλες οι ενότητες',integrations:'Διασυνδέσεις',deployment:'Εγκατάσταση',workflow:'Ροές εργασίας',security:'Ασφάλεια',company:'Εταιρεία',login:'Σύνδεση',demo:'Ζητήστε demo',label:'Πλατφόρμα ενορχήστρωσης AI',heading:'Εταιρική AI.',accent:'Δικοί σας κανόνες.',
 lead:'Συνδέστε την AI με το Microsoft 365, το τμήμα IT και τα συστήματα της επιχείρησής σας. Εσείς ορίζετε πού έχει πρόσβαση και ποιες ενέργειες χρειάζονται έγκριση.',try:'Δείτε πώς λειτουργεί',connect:'Συνδέεται με',pause:'Παύση κίνησης',play:'Έναρξη κίνησης',
 scenario:'Διαδραστικό παράδειγμα',ask:'Τι γίνεται όταν η AI χρειάζεται έγκριση;',explain:'Επιλέξτε ένα αίτημα και αποφασίστε αν θα το εγκρίνετε. Δείτε τι καταγράφεται σε κάθε περίπτωση. Η προσομοίωση χρησιμοποιεί υποθετικά δεδομένα και δεν επικοινωνεί με πραγματικά συστήματα.',
 sim:'Προσομοίωση',approve:'Έγκριση',decline:'Απόρριψη',reset:'Νέα δοκιμή',review:'Αναμονή για έγκριση',approved:'Η έγκριση καταγράφηκε',declined:'Η απόρριψη καταγράφηκε',no:'Το αίτημα έκλεισε χωρίς καμία αλλαγή στα δεδομένα.',
 scenes:[
 ['Υποστήριξη IT','«Κλειδώθηκε ο λογαριασμός μου. Μπορείτε να βοηθήσετε;»','Έλεγχος στο Active Directory','Ο λογαριασμός είναι κλειδωμένος. Στο αίτημα υποστήριξης στο Zammad, η ομάδα IT επιβεβαιώνει την ταυτότητα του χρήστη.','Ξεκλείδωμα λογαριασμού χωρίς αλλαγή κωδικού.','Ο λογαριασμός ξεκλειδώθηκε. Η απόφαση και το αποτέλεσμα καταγράφηκαν στο αίτημα.'],
 ['Άδεια','«Μπορώ να πάρω άδεια την Παρασκευή;»','Έλεγχος υπολοίπου άδειας','Απομένουν τέσσερις ημέρες άδειας. Το αίτημα προωθήθηκε στον προϊστάμενο.','Έγκριση μίας ημέρας κανονικής άδειας.','Η άδεια εγκρίθηκε για την Παρασκευή. Απομένουν τρεις ημέρες.'],
 ['Αγορές','«Μπορούμε να παραγγείλουμε δύο οθόνες για την ομάδα σχεδιασμού;»','Έλεγχος αιτήματος αγοράς','Η προσφορά αντιστοιχεί στο αίτημα για δύο οθόνες.','Προώθηση του αιτήματος στο τμήμα προμηθειών.','Το αίτημα προωθήθηκε στο τμήμα προμηθειών. Δεν έχει γίνει παραγγελία.']],
 inside:'Γνωρίστε το KYRONIQ',explore:'Περισσότερα',enlarge:'Μεγέθυνση εικόνας',close:'Κλείσιμο',menu:'Μενού',language:'Γλώσσα',
 items:[
 ['Διαχείριση IT','Διερευνήστε ένα αίτημα, ελέγξτε την κατάσταση των διακομιστών και αξιολογήστε τη λύση πριν εφαρμοστεί.'],
 ['Προσωπικός βοηθός','Βρείτε ένα αρχείο ή συντάξτε ένα email με βάση μια συζήτηση στο Teams, με τα δικά σας δικαιώματα πρόσβασης.'],
 ['Επιχειρηματική ευφυΐα','Μετατρέψτε μια ερώτηση για τις πωλήσεις σε αναφορά με δεδομένα από SQL Server, Fabric ή Power BI.'],
 ['Ροές και εγκρίσεις','Προωθήστε αιτήματα για άδειες, έξοδα και αγορές στον αρμόδιο προϊστάμενο με βάση την ιεραρχία του Entra ID.'],
 ['Επεξεργασία εγγράφων','Εξαγάγετε στοιχεία τιμολογίων, ελέγξτε τα αποτελέσματα και μεταφέρετέ τα στο Excel.'],
 ['AI Orchestrator','Επιλέξτε τοπικά μοντέλα ή μοντέλα στο cloud και συγκρίνετε κατανάλωση token, χρόνο απόκρισης και κόστος.']],
 guard:'Ποιος ελέγχει την πρόσβαση;',moreSecurity:'Αρχιτεκτονική ασφαλείας',
 faq:[['Τι μπορεί να δει κάθε εργαζόμενος;','Το KYRONIQ χρησιμοποιεί τους υπάρχοντες λογαριασμούς Active Directory ή Entra ID. Οι διαχειριστές ορίζουν δικαιώματα ανά ρόλο, τμήμα και σύστημα.'],['Πού γίνεται η επεξεργασία των δεδομένων;','Επιλέξτε απομονωμένο περιβάλλον στο cloud ή εγκατάσταση στη δική σας υποδομή. Με τοπικά μοντέλα μέσω Ollama, η επεξεργασία ευαίσθητων αιτημάτων μπορεί να γίνει εντός του δικτύου σας.'],['Πώς ελέγχονται οι ενέργειες;','Ο αρμόδιος εξετάζει την προτεινόμενη αλλαγή πριν εκτελεστεί. Το ιστορικό ελέγχου δείχνει ποιος έκανε το αίτημα, ποιο μοντέλο απάντησε και τι εκτελέστηκε.']],
 cta:'Δείτε το KYRONIQ στη δική σας ροή εργασίας.',minutes:'Ζητήστε μια παρουσίαση 30 λεπτών από την ομάδα του KYRONIQ.',contact:'Επικοινωνία',solutions:'Λύσεις',privacy:'Απόρρητο',terms:'Όροι χρήσης',credit:'Πρόταση σχεδιασμού αρχικής σελίδας από τον Baljeet Singh'
 },
 bg:{
 platform:'Платформа',modules:'Всички модули',integrations:'Интеграции',deployment:'Внедряване',workflow:'Процеси',security:'Сигурност',company:'За нас',login:'Вход',demo:'Заявете демо',label:'Платформа за AI оркестрация',heading:'AI за бизнеса.',accent:'Вашите правила.',
 lead:'Свържете AI с Microsoft 365, ИТ поддръжката и бизнес системите си. Вие определяте до какво има достъп и кои действия изискват одобрение.',try:'Пробвайте процес',connect:'Работи с',pause:'Пауза на анимацията',play:'Пускане на анимацията',
 scenario:'Интерактивен пример',ask:'Кога AI иска разрешение?',explain:'Изберете заявка и решете дали да я одобрите. Вижте какво се записва в двата случая. Симулацията използва примерни данни без достъп до реални системи.',
 sim:'Симулация',approve:'Одобряване',decline:'Отказ',reset:'Опитайте пак',review:'Очаква вашето одобрение',approved:'Одобрението е записано',declined:'Отказът е записан',no:'Заявката е затворена без промяна на данните.',
 scenes:[
 ['ИТ поддръжка','„Профилът ми е заключен. Можете ли да помогнете?“','Проверка в Active Directory','Профилът е заключен. В заявката за поддръжка в Zammad ИТ екипът потвърждава самоличността на служителя.','Отключване на профила без промяна на паролата.','Профилът е отключен. Решението и резултатът са записани в заявката.'],
 ['Отпуск','„Може ли да ползвам отпуск в петък?“','Проверка на отпуска','Остават четири дни отпуск. Заявката е изпратена до ръководителя.','Одобряване на един ден годишен отпуск.','Отпускът за петък е одобрен. Остават три дни.'],
 ['Покупки','„Може ли да поръчаме два монитора за дизайнерите?“','Проверка на заявката','Офертата отговаря на заявката за два монитора.','Изпращане на заявката до отдела за снабдяване.','Заявката е изпратена до отдела за снабдяване. Все още няма направена поръчка.']],
 inside:'Разгледайте KYRONIQ',explore:'Повече',enlarge:'Увеличаване на изображението',close:'Затваряне',menu:'Меню',language:'Език',
 items:[
 ['ИТ администрация','Проучете сигнал, проверете състоянието на сървъра и прегледайте предложеното решение преди изпълнение.'],
 ['Личен асистент','Намерете файл или съставете имейл от разговор в Teams с правата за достъп на служителя.'],
 ['Бизнес анализи','Задайте въпрос за продажбите и създайте табло с данни от SQL Server, Fabric или Power BI.'],
 ['Процеси и одобрения','Изпращайте заявки за отпуск, разходи и покупки до съответния ръководител според йерархията в Entra ID.'],
 ['Обработка на документи','Извлечете данни от фактури, проверете резултатите и ги експортирайте в Excel.'],
 ['AI оркестратор','Изберете локални или облачни модели и сравнете броя токени, времето за отговор и разходите.']],
 guard:'Кой контролира достъпа?',moreSecurity:'Архитектура на сигурността',
 faq:[['Какво виждат служителите?','KYRONIQ работи със съществуващите профили в Active Directory или Entra ID. Администраторите определят правата по роля, отдел и свързана система.'],['Къде се обработват данните?','Изберете изолирана облачна среда или собствена инфраструктура. Локалните модели чрез Ollama могат да обработват чувствителни заявки във вашата мрежа.'],['Как се проверяват действията?','Отговорното лице може да прегледа предложената промяна преди изпълнение. Дневникът показва кой е подал заявката, кой модел е отговорил и какво е изпълнено.']],
 cta:'Предложете свой работен процес.',minutes:'Вижте как работи в 30-минутна демонстрация с екипа на KYRONIQ.',contact:'Контакти',solutions:'Решения',privacy:'Поверителност',terms:'Условия за ползване',credit:'Концепция за началната страница от Baljeet Singh'
 }
}
const terms={
  "en": {
    "heading": "Enterprise AI,",
    "accent": "in your control.",
    "lead": "Connect AI agents to your business systems. Control what they can access, approve changes and trace every action.",
    "video": "Watch overview",
    "demo": "Request a demo",
    "it": "IT operations",
    "industries": "All industries",
    "skip": "Skip to the product screenshot",
    "where": "Choose where your AI runs.",
    "hosted": "KYRONIQ Cloud",
    "cloud": "Start in an isolated cloud environment. Connect Microsoft 365 and assign permissions through your existing identity provider.",
    "local": "On your infrastructure",
    "premises": "Deploy on a server or virtual machine in your network. Route sensitive requests to local models through Ollama.",
    "compare": "Compare deployment options",
    "zoom": "Zoom image",
    "scenario": "Example workflows",
    "explain": "Follow a request from the first check to the final decision. Try either outcome in this example. No company systems are connected."
  },
  "el": {
    "heading": "Εταιρική AI,",
    "accent": "υπό τον έλεγχό σας.",
    "lead": "Συνδέστε βοηθούς AI με τα συστήματά σας. Ορίστε δικαιώματα, εγκρίνετε αλλαγές και ελέγξτε κάθε ενέργεια.",
    "video": "Δείτε το βίντεο",
    "it": "Λειτουργίες IT",
    "industries": "Όλοι οι κλάδοι",
    "skip": "Μετάβαση στην εικόνα του προϊόντος",
    "where": "Επιλέξτε πού θα λειτουργεί η AI.",
    "hosted": "KYRONIQ Cloud",
    "cloud": "Ξεκινήστε σε απομονωμένο περιβάλλον cloud. Συνδέστε το Microsoft 365 και εκχωρήστε δικαιώματα μέσω του παρόχου ταυτότητας που ήδη χρησιμοποιείτε.",
    "local": "Στη δική σας υποδομή",
    "premises": "Εγκαταστήστε το KYRONIQ σε διακομιστή ή εικονική μηχανή στο δίκτυό σας. Δρομολογήστε ευαίσθητα αιτήματα σε τοπικά μοντέλα μέσω Ollama.",
    "compare": "Σύγκριση επιλογών εγκατάστασης",
    "zoom": "Μεγέθυνση",
    "scenario": "Παραδείγματα ροών",
    "explain": "Δείτε πώς εξελίσσεται ένα αίτημα από τον πρώτο έλεγχο έως την τελική απόφαση. Δοκιμάστε την έγκριση ή την απόρριψη χωρίς σύνδεση με εταιρικά συστήματα."
  },
  "bg": {
    "heading": "AI за бизнеса,",
    "accent": "под ваш контрол.",
    "lead": "Свържете AI агенти с вашите системи. Определете достъпа, одобрявайте промени и проследявайте всяко действие.",
    "video": "Вижте видеото",
    "it": "ИТ операции",
    "industries": "Всички отрасли",
    "skip": "Към изображението на продукта",
    "where": "Изберете къде работи AI.",
    "hosted": "KYRONIQ Cloud",
    "cloud": "Започнете в изолирана облачна среда. Свържете Microsoft 365 и задайте права чрез настоящия си доставчик на идентичност.",
    "local": "На вашата инфраструктура",
    "premises": "Инсталирайте на сървър или виртуална машина във вашата мрежа. Насочвайте чувствителните заявки към локални модели чрез Ollama.",
    "compare": "Сравнете вариантите",
    "zoom": "Увеличаване",
    "scenario": "Примерни процеси",
    "explain": "Проследете заявка от първата проверка до крайното решение. Изпробвайте одобрение или отказ без връзка с реални системи."
  }
}
const tourTerms={
 en:{productTour:'Product tour',stay:'Stay here',leave:'This page opens on the external site in a new tab.',visit:'Open',booking:'Try a sample workflow here, or open the KYRONIQ website to request a 30-minute demo. Nothing is submitted from this preview.',show:'Play tour',pauseTour:'Pause tour'},
 el:{productTour:'Ξενάγηση',stay:'Παραμονή εδώ',leave:'Η σελίδα θα ανοίξει σε εξωτερικό ιστότοπο σε νέα καρτέλα.',visit:'Άνοιγμα',booking:'Δοκιμάστε μια ροή εργασίας εδώ ή επισκεφθείτε το KYRONIQ για να ζητήσετε μια παρουσίαση 30 λεπτών. Η προεπισκόπηση δεν υποβάλλει αίτημα.',show:'Έναρξη ξενάγησης',pauseTour:'Παύση ξενάγησης'},
 bg:{productTour:'Разгледайте продукта',stay:'Останете тук',leave:'Страницата ще се отвори във външен сайт в нов раздел.',visit:'Отворете',booking:'Изпробвайте примерен процес тук или отворете сайта на KYRONIQ, за да заявите 30-минутна демонстрация. Оттук не се изпращат заявки.',show:'Пуснете обиколката',pauseTour:'Пауза'}
}
for(const l in terms)Object.assign(shared[l],terms[l],tourTerms[l],pitch[l])
const choices=[0,0,0]
const shots=['it-home','home','bi-exec','wfb-steps','doc-ocr','usage']
const slugs=['it-administrator','personal-assistant','business-intelligence','workflows-approvals','document-intelligence','orchestrator']
const greekPaths={'platform/ai-studio':'platforma/ai-studio','platform/model-center':'platforma/kentro-montelon',deployment:'egkatastasi',company:'etaireia',security:'asfaleia',integrations:'diasyndeseis',contact:'epikoinonia',solutions:'lyseis','legal/privacy-policy':'nomika/politiki-aporritou','legal/terms-of-use':'nomika/oroi-xrisis','modules/personal-assistant':'modules/prosopikos-voithos','modules/workflows-approvals':'modules/roes-egkriseis'}
let lang='en',copy=shared.en,scene=0,mod=0,decision=0
function url(path){let l={en:'en-us',el:'el-gr',bg:'bg-bg'}[lang];return 'https://kyroniq.ai/'+l+'/'+(lang==='el'?greekPaths[path]||path:path)}
function renderLang(l){
 lang=l;copy=shared[l];document.documentElement.lang=l;$('.lang span').textContent=l.toUpperCase()
 for(let el of all('[data-t]'))el.textContent=copy[el.dataset.t]
 for(let el of all('[data-link]')){
  if(el.dataset.link==='deployment'&&el.closest('#platformLinks'))el.href='#hosting'
  else localLink(el,url(el.dataset.link))
 }
 $('#back').setAttribute('aria-label',copy.close)
 $('#frames').setAttribute('aria-label',copy.modules)
 for(let b of all('#locales button'))b.setAttribute('aria-current',b.lang===l)
 for(let [selector,k] of [['.lang','language'],['.toggle','menu'],['#closePreview','close'],['#zoom','zoom'],['#dashboard','enlarge'],['#enlarge','enlarge']])$(selector).setAttribute('aria-label',copy[k])
 $('#scenarios').innerHTML=copy.scenes.map((a,i)=>'<button data-idx="'+i+'">'+a[0]+'</button>').join('')
 const icons=['monitor-check','inbox','chart-no-axes-combined','workflow','scan-text','brain-circuit']
 $('#modules').innerHTML=copy.items.map((a,i)=>'<button data-idx="'+i+'" aria-controls="enlarge industry"><svg aria-hidden="true"><use href="ui.svg#i-'+icons[i]+'"/></svg>'+a[0]+'<span class="revealCopy"><span>'+a[1]+'</span></span></button>').join('')
 $('#faqs').innerHTML=copy.faq.map(([q,a],i)=>'<details '+(!i?'open':'')+'><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
 flow();tour();document.dispatchEvent(new Event('localechange'))
}
function flow(focus=false){
 const a=copy.scenes[scene],t=copy
 all('#scenarios button').forEach((el,i)=>el.setAttribute('aria-pressed',scene===i))
 const step=(title,text,kind='')=>'<section class="step"><span class="'+kind+'">'+(kind==='wait'?'…':'<svg aria-hidden="true"><use href="#'+(kind?'x':'tick')+'"/></svg>')+'</span><div><b>'+title+'</b><p>'+text+'</p></div></section>'
 $('#flow').innerHTML='<div class="prompt">'+a[1]+'</div>'+step(a[2],a[3])+(
 decision===0?step(t.review,a[4],'wait'):decision===1?step(t.approved,a[5]):step(t.declined,t.no,'declined'))+
 '<div class="flowactions">'+(decision===0?'<button value="1" class="btn blue">'+t.approve+'</button><button value="-1" class="btn light">'+t.decline+'</button>':'<button value="0" class="btn light">'+t.reset+'</button>')+'</div>'
 if(decision!==0){
  const labels=copy.auditLabels
  const values=[['Zammad','Teams','Microsoft 365'][scene],a[4],labels[5+scene],labels[decision===1?8:9]]
  $('#flow').innerHTML+='<details class="record"><summary>'+labels[0]+'</summary><dl>'+values.map((v,i)=>'<div><dt>'+labels[i+1]+'</dt><dd>'+v+'</dd></div>').join('')+'</dl></details>'
 }
 signal('flowpaint')
 if(focus)$('.flowactions button').focus({preventScroll:true})
}
function applyDecision(value){
 decision=choices[scene]=value;flow(true);signal('decision')
}
$('#flow').onclick=e=>{const b=e.target.closest('.flowactions > button');if(b)applyDecision(+b.value)}
function selectScene(index){
 if(scene===index)return
 scene=index;decision=choices[scene];flow();signal('scenario')
}
$('#scenarios').onclick=e=>{let b=e.target.closest('button');if(b)selectScene(+b.dataset.idx)}
function signal(name){document.dispatchEvent(new Event(name))}
function showShot(img,i,direction){
 const src=shots[i]+'.jpg'
 if(direction&&typeof transitionShot==='function')transitionShot(img,src,direction)
 else img.src=src
 img.alt='KYRONIQ · '+copy.items[i][0]
}
function tour(direction=0){
 all('#modules button').forEach((b,i)=>{b.setAttribute('aria-expanded',i===mod);b.querySelector('.revealCopy').setAttribute('aria-hidden',i!==mod)})
 showShot($('#screen'),mod,direction)
 $('#details').textContent=copy.explore+' · '+copy.items[mod][0];$('#details').href='#guide-'+slugs[mod]
}
function chooseModule(i,dir=Math.sign(i-mod)){
 if(i===mod)return
 mod=i;tour(dir);signal('modulechange')
}
$('#modules').onclick=e=>{
 const b=e.target.closest('button')
 if(b)chooseModule(+b.dataset.idx)
}
$('#modules').onkeydown=e=>{
 const buttons=all('#modules button'),i=buttons.indexOf(e.target),n=buttons.length
 if(i<0||e.altKey||e.ctrlKey||e.metaKey)return
 const dir={ArrowUp:-1,ArrowDown:1,ArrowLeft:-1,ArrowRight:1,Home:-i,End:n-i-1}[e.key]
 if(dir===undefined)return
 e.preventDefault()
 const next=(i+n+dir)%n
 chooseModule(next,Math.sign(dir)||Math.sign(next-mod))
 buttons[next].focus()
}
const dialog=$('#preview')
const scroller=$('.scroller'),photo=$('.scroller img')
// Every view uses the original screenshot. The controls live outside the image.
// The overview opens on the workspace. Enlarging a chapter preserves the list order.
const overviewOrder=[1,0,2,3,4,5],moduleOrder=shots.map((_,i)=>i)
let order=overviewOrder,slide=1,advance
function playback(on){
 clearInterval(advance);advance=null
 if(on)advance=setInterval(()=>stepSlide(1),5800)
 $('#auto use').setAttribute('href',on?'#pause':'#play')
 $('#auto').setAttribute('aria-label',on?copy.pauseTour:copy.show)
 $('#auto').setAttribute('aria-pressed',String(on))
}
function setSlide(i,direction){
 const delta=order.indexOf(i)-order.indexOf(slide)
 const dir=direction??(Math.abs(delta)>order.length/2?-Math.sign(delta):Math.sign(delta))
 slide=i
 showShot(photo,i,dialog.open&&!scroller.classList.contains('zoomed')?dir:0)
 $('#imageName').textContent=photo.alt
 $('#slideText').textContent=copy.items[i][1]
 $('#zoom').setAttribute('aria-pressed','false')
 scroller.classList.remove('zoomed')
 all('#frames button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.index===i)))
 scroller.scrollTo(0,0)
 if(dialog.open)signal('slidechange')
}
function stepSlide(d){setSlide(order[(order.indexOf(slide)+d+order.length)%order.length],d)}
function showImage(i,play=false,sequence=overviewOrder){
 order=sequence
 $('#frames').innerHTML=order.map(j=>'<button data-index="'+j+'" aria-label="'+copy.items[j][0]+'"><img alt="" src="'+shots[j]+'.jpg"></button>').join('')
 setSlide(i)
 dialog.showModal();$('#closePreview').focus({preventScroll:true})
 playback(play&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 signal('slidechange')
}
$('#frames').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 playback(false);setSlide(+b.dataset.index)
}
$('#auto').onclick=()=>{
 if(scroller.classList.contains('zoomed'))setSlide(slide)
 playback(!advance)
}
$('#startTour').onclick=()=>showImage(1,true)
$('#dashboard').onclick=$('#openHero').onclick=()=>showImage(1)
$('#enlarge').onclick=()=>showImage(mod,false,moduleOrder)
dialog.onclose=()=>{
 playback(false);finishShot(photo)
 if(order===moduleOrder)chooseModule(slide)
}
dialog.onkeydown=e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||scroller.classList.contains('zoomed')||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();playback(false);stepSlide(e.key==='ArrowRight'?1:-1)
 if(e.target.closest('#frames'))$('#frames [aria-pressed=true]').focus({preventScroll:true})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&dialog.open)playback(false)})
$('#closePreview').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
$('#zoom').onclick=photo.onclick=e=>{
 playback(false);finishShot(photo)
 const r=photo.getBoundingClientRect()
 const scale=Math.min(r.width/photo.naturalWidth,r.height/photo.naturalHeight)
 const [w,h]=photo.naturalWidth?[photo.naturalWidth*scale,photo.naturalHeight*scale]:[r.width,r.height]
 const [x,y]=e.currentTarget===photo?[.5+(e.clientX-r.left-r.width/2)/w,.5+(e.clientY-r.top-r.height/2)/h]:[.5,.5]
 const expand=scroller.classList.toggle('zoomed')
 $('#zoom').setAttribute('aria-pressed',String(expand))
 scroller.scrollTo(expand?x*photo.clientWidth-scroller.clientWidth/2:0,expand?y*photo.clientHeight-scroller.clientHeight/2:0)
}
// All external navigation requires a deliberate second action.
function localLink(el,destination){
 el.dataset.destination=destination;el.href='#away'
 el.setAttribute('aria-haspopup','dialog')
}
const away=$('#away')
function confirmLink(el){
 if(dialog.open)playback(false)
 const destination=new URL(el.dataset.destination)
 const demo=el.dataset.link==='demo'
 $('#host').textContent=destination.hostname.replace(/^www\./,'')
 $('#targetName').textContent=demo?copy.demoTitle:el.textContent.trim()
 $('#hint').textContent=demo?copy.booking:copy.leave
 $('#sample').hidden=!demo;$('#stay').hidden=demo
 $('#visit').textContent=copy.visit+' '+$('#host').textContent
 $('#visit').href=destination.href
 away.showModal();$('#back').focus({preventScroll:true})
}
$('#back').onclick=$('#stay').onclick=$('#visit').onclick=$('#sample').onclick=()=>away.close()
away.addEventListener('close',()=>$('#visit').removeAttribute('href'))
away.onclick=e=>{if(e.target===away)away.close()}
function closeMenus(mobile=true){
 all('.down').forEach(b=>b.setAttribute('aria-expanded',false))
 if(mobile){$('nav').classList.remove('open');$('.toggle').setAttribute('aria-expanded',false);$('.toggle use').setAttribute('href','#menuIcon')}
}
document.addEventListener('click',e=>{
 let target=e.target.closest('button,a')
 if(target?.dataset.destination){e.preventDefault();closeMenus();confirmLink(target);return}
 if(target?.matches('.toggle')){let show=!$('nav').classList.contains('open');closeMenus();$('nav').classList.toggle('open',show);target.setAttribute('aria-expanded',show);$('.toggle use').setAttribute('href',show?'#x':'#menuIcon');return}
 if(target?.matches('.down')){
  if(target.closest('nav')&&desktop.matches){pickMenu(target,'click');return}
  let show=target.getAttribute('aria-expanded')!=='true';closeMenus(!target.closest('nav'));target.setAttribute('aria-expanded',show);return
 }
 if(target?.matches('#locales button')){renderLang(target.lang);$('.lang').focus()}
 closeMenus()
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){let b=$('.down[aria-expanded=true]')||$('.toggle[aria-expanded=true]');if(b){closeMenus(!b.matches('.down'));b.focus()}}})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeMenus()})
renderLang('en')
