// Localized product positioning and illustrative use cases. Tool order follows the integration strip.
const pitch={
 en:{
  heading:'Your systems.',accent:'One AI workspace.',
  lead:'Resolve IT tickets, approve purchases and turn ERP data into reports. Start with a request in Teams, email or KYRONIQ.',
  deploymentProof:'Cloud or on-premises',approvalProof:'Human approvals',auditProof:'Full audit trail',native:'Microsoft 365 integration',
  auditLabels:['View sample audit trail','Request source','Proposed action','Reviewed by','Decision','IT administrator','Line manager','Purchasing manager','Approved','Declined'],
  connect:'Works with the systems you already use',allTools:'Explore integrations',moreTools:'All connectors',custom:'Connect internal tools through MCP, REST APIs or a database.',
  orchestration:'How it works',analytics:'Sales & reporting',invoices:'Finance & invoices',
  pause:'Pause integrations',play:'Play integrations',
  scenario:'How KYRONIQ works',ask:'Your team asks. You decide.',
  explain:'The AI Orchestrator checks who’s asking, chooses a model and connects the right systems. It shows you the proposed change before it happens.',
  practice:'Try an approval or a rejection with sample data. No live systems are connected.',
  inside:'Six modules. Start with one.',
  modIntro:'IT can triage tickets. Finance can route invoices for approval before posting them to the ERP. Both teams sign in once and keep their existing permissions.',
  moduleNav:['Previous module','Next module'],
  items:[
   ['AI IT Administrator','Open a helpdesk ticket in Zammad. Check Active Directory, servers and FortiGate together, then review the proposed fix.'],
   ['Personal AI Assistant','Prepare for meetings with relevant emails, files and Teams conversations, using each employee’s Microsoft 365 permissions.'],
   ['BI & Dashboard Studio','Ask about sales or production in plain language. Build charts from your ERP, SQL Server, Fabric and Power BI with row-level permissions.'],
   ['Workflows & Approvals','Route leave, expenses and purchases to the right manager or delegate in Entra ID. Approve from Teams or a phone.'],
   ['Document Intelligence','Turn scanned invoices into Excel tables, check extracted values and search company documents with links to the source.'],
   ['AI Orchestrator','Set which models and tools each department can use. Choose the lowest-cost suitable model and track usage in one place.']
  ],
  cases:[
   ['IT operations','“Why can’t the night shift connect to the VPN?”'],
   ['Client services','“Find the latest proposal and draft a follow-up for tomorrow’s meeting.”'],
   ['Manufacturing','“Compare sales across our plants. Which product lines fell below target?”'],
   ['Operations','“Check the invoice total and get approval before posting it to the ERP.”'],
   ['Finance','“Put the line items from these invoices into one spreadsheet.”'],
   ['IT governance','“Keep HR documents on local models and show me what each team spent.”']
  ],
  connections:[
   'Prepare a meeting brief from the calendar, email and files the employee can already access.',
   'Use existing reporting lines to send purchase and leave requests to the right manager.',
   'Find the current company policy and return a link to the source document, respecting file permissions.',
   'Start a leave request in chat and let a manager review it in Teams.',
   'Turn a sales question into a chart while preserving the report’s row-level permissions.',
   'Compare this month’s sales with last year’s using the datasets your team can access in Fabric.',
   'Ask which production lines fell below target. KYRONIQ queries the database and explains the result.',
   'Sort incoming tickets, suggest a fix and record the result on the original helpdesk ticket.',
   'Use firewall and VPN events to investigate a failed connection alongside the employee’s account status.',
   'Check whether an account is locked and ask an administrator to approve the unlock.',
   'Make an OpenAI model available for approved tasks and review usage by department.',
   'Allow Anthropic models for selected tasks under the same access and cost policies as other models.',
   'Offer Gemini to specific teams and choose when a request can go to a cloud model.',
   'Route sensitive requests to a model running on your own network.'
  ],
  hostIntro:'Pilot KYRONIQ in one department. Connect its systems, set access rules and expand when the team is ready.',
  guard:'Who can see and change your data?',
  faq:[
   ['Can AI see more than the employee?','KYRONIQ checks permissions in Microsoft 365, your ERP and file systems. Users sign in with Entra ID or Active Directory. IT can restrict access by role, department and connector.'],
   ['Can sensitive requests stay on our network?','Yes. Your team chooses which data can go to cloud models. A request involving sensitive records can run locally through Ollama.'],
   ['What happens before anything changes?','A person reviews changes to data or settings. The audit trail records the request, tools, model, approval and outcome.'],
   ['How do we manage AI costs?','The Orchestrator can choose the lowest-cost model suited to a task. Administrators can review model usage and costs across departments.']
  ],
  cta:'See your own workflow in action.',minutes:'Bring one process and the systems behind it. In 30 minutes, see how KYRONIQ handles the request, approval and audit trail. No commitment.',
  demoTitle:'Plan a 30-minute demo',booking:'Choose a workflow to try here, or continue to the KYRONIQ site to request a session tailored to your systems. This preview sends nothing.'
 },
 el:{
  heading:'Τα συστήματά σας.',accent:'Ένας χώρος εργασίας AI.',
  auditLabels:['Δείτε ένα παράδειγμα καταγραφής','Πηγή αιτήματος','Προτεινόμενη ενέργεια','Αρμόδιος','Απόφαση','Διαχειριστής IT','Προϊστάμενος ομάδας','Υπεύθυνος αγορών','Έγκριση','Απόρριψη'],
  lead:'Λύστε προβλήματα IT, εγκρίνετε αγορές και δημιουργήστε αναφορές από το ERP σας. Αρκεί ένα αίτημα στο Teams, με email ή στο KYRONIQ.',
  deploymentProof:'Cloud ή τοπικά',approvalProof:'Ανθρώπινη έγκριση',auditProof:'Ιστορικό ελέγχου',native:'Ενσωμάτωση Microsoft 365',
  connect:'Συνδέεται με τα συστήματα που ήδη χρησιμοποιείτε',allTools:'Δείτε τις διασυνδέσεις',moreTools:'Όλες οι συνδέσεις',custom:'Συνδέστε εσωτερικές εφαρμογές μέσω MCP, REST API ή βάσης δεδομένων.',
  orchestration:'Πώς λειτουργεί',analytics:'Πωλήσεις και αναφορές',invoices:'Λογιστήριο και τιμολόγια',pause:'Παύση κύλισης',play:'Έναρξη κύλισης',
  scenario:'Πώς λειτουργεί το KYRONIQ',ask:'Η ομάδα ζητά. Εσείς εγκρίνετε.',
  explain:'Ο AI Orchestrator ελέγχει ποιος υποβάλλει το αίτημα, επιλέγει μοντέλο και συνδέεται στα κατάλληλα συστήματα. Βλέπετε την αλλαγή πριν εκτελεστεί.',
  practice:'Δοκιμάστε έγκριση ή απόρριψη με ενδεικτικά δεδομένα, χωρίς σύνδεση με πραγματικά συστήματα.',
  inside:'Έξι ενότητες. Ξεκινήστε με μία.',
  modIntro:'Το IT ταξινομεί αιτήματα. Το λογιστήριο στέλνει τιμολόγια για έγκριση πριν από την καταχώριση στο ERP. Κάθε ομάδα συνδέεται μία φορά και διατηρεί τα δικαιώματά της.',
  moduleNav:['Προηγούμενη ενότητα','Επόμενη ενότητα'],
  items:[
   ['AI Διαχειριστής IT','Ανοίξτε ένα αίτημα υποστήριξης στο Zammad. Ελέγξτε Active Directory, διακομιστές και FortiGate και αξιολογήστε την προτεινόμενη λύση.'],
   ['Προσωπικός βοηθός AI','Προετοιμαστείτε για συναντήσεις με σχετικά email, αρχεία και συζητήσεις στο Teams, με τα δικαιώματά σας στο Microsoft 365.'],
   ['BI & Dashboard Studio','Ρωτήστε για πωλήσεις ή παραγωγή και δημιουργήστε γραφήματα από ERP, SQL Server, Fabric και Power BI με δικαιώματα ανά γραμμή.'],
   ['Ροές και εγκρίσεις','Οι αιτήσεις άδειας, δαπανών και αγορών φτάνουν στον αρμόδιο ή τον αναπληρωτή του μέσω Entra ID. Έγκριση από Teams ή κινητό.'],
   ['Επεξεργασία εγγράφων','Μετατρέψτε σαρωμένα τιμολόγια σε πίνακες Excel, ελέγξτε τις τιμές και βρείτε απαντήσεις με παραπομπές στις πηγές.'],
   ['AI Orchestrator','Ορίστε τα μοντέλα και τα εργαλεία ανά τμήμα. Επιλέξτε το οικονομικότερο κατάλληλο μοντέλο και ελέγξτε τη χρήση.']
  ],
  cases:[
   ['Υποστήριξη IT','«Γιατί δεν συνδέεται στο VPN η νυχτερινή βάρδια;»'],
   ['Εξυπηρέτηση πελατών','«Βρες την τελευταία προσφορά και ετοίμασε ένα email για την αυριανή συνάντηση.»'],
   ['Βιομηχανία','«Σύγκρινε τις πωλήσεις των εργοστασίων μας. Ποια προϊόντα έμειναν κάτω από τον στόχο;»'],
   ['Προμήθειες','«Έλεγξε το ποσό του τιμολογίου και ζήτησε έγκριση πριν το καταχωρίσεις στο ERP.»'],
   ['Λογιστήριο','«Βάλε τις γραμμές αυτών των τιμολογίων σε ένα αρχείο Excel.»'],
   ['Διαχείριση IT','«Χρησιμοποίησε τοπικά μοντέλα για τα έγγραφα HR και δείξε μου το κόστος ανά ομάδα.»']
  ],
  connections:[
   'Προετοιμαστείτε για μια σύσκεψη με email, αρχεία και στοιχεία ημερολογίου στα οποία έχετε ήδη πρόσβαση.',
   'Δρομολογήστε αιτήματα αγορών και αδειών στον σωστό προϊστάμενο βάσει της υφιστάμενης ιεραρχίας.',
   'Βρείτε την ισχύουσα πολιτική της εταιρείας και τον σύνδεσμο προς το αρχικό έγγραφο, με τα δικαιώματα του χρήστη.',
   'Υποβάλετε αίτηση άδειας σε συνομιλία και λάβετε την απόφαση του προϊσταμένου σας στο Teams.',
   'Μετατρέψτε ερωτήσεις για πωλήσεις σε γραφήματα με τα ίδια δικαιώματα πρόσβασης ανά γραμμή.',
   'Συγκρίνετε τις πωλήσεις του μήνα με τις περσινές βάσει των δεδομένων που βλέπετε στο Fabric.',
   'Ρωτήστε ποιες γραμμές παραγωγής δεν πέτυχαν τον στόχο. Το KYRONIQ αναζητά τα δεδομένα και εξηγεί το αποτέλεσμα.',
   'Ταξινομήστε αιτήματα υποστήριξης και καταγράψτε την προτεινόμενη λύση και το αποτέλεσμα στο αρχικό αίτημα.',
   'Συνδυάστε συμβάντα του firewall και του VPN με την κατάσταση του λογαριασμού για να βρείτε την αιτία ενός προβλήματος σύνδεσης.',
   'Ελέγξτε αν κλειδώθηκε ένας λογαριασμός και ζητήστε έγκριση διαχειριστή για το ξεκλείδωμα.',
   'Δώστε πρόσβαση σε μοντέλο OpenAI για εγκεκριμένες εργασίες και ελέγξτε τη χρήση ανά τμήμα.',
   'Επιτρέψτε μοντέλα Anthropic για συγκεκριμένες εργασίες, με κοινούς κανόνες κόστους και πρόσβασης.',
   'Δώστε πρόσβαση στο Gemini σε επιλεγμένες ομάδες και ορίστε πότε επιτρέπεται η χρήση του cloud.',
   'Δρομολογήστε ευαίσθητα αιτήματα σε μοντέλο που λειτουργεί μέσα στο δίκτυό σας.'
  ],
  hostIntro:'Ξεκινήστε πιλοτικά σε ένα τμήμα. Συνδέστε τα συστήματά του, ορίστε δικαιώματα και επεκταθείτε όταν η ομάδα είναι έτοιμη.',
  guard:'Ποιος βλέπει και αλλάζει τα δεδομένα σας;',
  faq:[
   ['Βλέπει η AI περισσότερα από τον χρήστη;','Το KYRONIQ σέβεται τα υπάρχοντα δικαιώματα σε Microsoft 365, ERP και αρχεία. Η σύνδεση γίνεται μέσω Entra ID ή Active Directory. Το IT περιορίζει την πρόσβαση ανά ρόλο, τμήμα και σύστημα.'],
   ['Μπορούν τα ευαίσθητα αιτήματα να μείνουν στο δίκτυό μας;','Ναι. Εσείς ορίζετε τι επιτρέπεται στο cloud. Τα ευαίσθητα αιτήματα μπορούν να εξυπηρετούνται από τοπικά μοντέλα μέσω Ollama.'],
   ['Τι γίνεται πριν από μια αλλαγή;','Η αλλαγή δεδομένων ή ρυθμίσεων χρειάζεται ανθρώπινη έγκριση. Καταγράφονται το αίτημα, τα εργαλεία, το μοντέλο, η απόφαση και το αποτέλεσμα.'],
   ['Πώς ελέγχουμε το κόστος;','Ο Orchestrator μπορεί να επιλέγει το οικονομικότερο κατάλληλο μοντέλο. Οι διαχειριστές βλέπουν χρήση και κόστος ανά τμήμα.']
  ],
  cta:'Δείτε μια δική σας διαδικασία στην πράξη.',minutes:'Σε 30 λεπτά θα δείτε πώς το KYRONIQ χειρίζεται ένα αίτημα στα συστήματά σας, από την έγκριση μέχρι την καταγραφή. Χωρίς δέσμευση.',
  demoTitle:'Παρουσίαση 30 λεπτών',booking:'Δοκιμάστε ένα παράδειγμα εδώ ή μεταβείτε στο KYRONIQ για να ζητήσετε μια παρουσίαση στα μέτρα σας. Η προεπισκόπηση δεν στέλνει αίτημα.'
 },
 bg:{
  heading:'Вашите системи.',accent:'Едно AI пространство.',
  auditLabels:['Примерен одитен запис','Източник','Предложено действие','Прегледано от','Решение','ИТ администратор','Пряк ръководител','Ръководител на снабдяването','Одобрено','Отказано'],
  lead:'Решавайте ИТ проблеми, одобрявайте покупки и създавайте отчети от ERP с едно запитване в Teams, по имейл или в KYRONIQ.',
  deploymentProof:'В облака или локално',approvalProof:'Човешко одобрение',auditProof:'Пълен одит',native:'Връзка с Microsoft 365',
  connect:'Работи със системите, които вече използвате',allTools:'Вижте интеграциите',moreTools:'Всички връзки',custom:'Свържете вътрешни приложения чрез MCP, REST API или база данни.',
  orchestration:'Как работи',analytics:'Продажби и отчети',invoices:'Финанси и фактури',pause:'Пауза на интеграциите',play:'Пускане на интеграциите',
  scenario:'Как работи KYRONIQ',ask:'Екипът пита. Вие одобрявате.',
  explain:'AI Orchestrator проверява кой пита, избира модел и свързва нужните системи. Виждате предложената промяна преди изпълнението ѝ.',
  practice:'Изпробвайте одобрение или отказ с примерни данни. Няма връзка с реални системи.',
  inside:'Шест модула. Започнете с един.',
  modIntro:'ИТ екипът сортира заявки. Счетоводството изпраща фактури за одобрение преди въвеждането им в ERP системата. Всеки екип влиза веднъж и запазва правата си за достъп.',
  moduleNav:['Предишен модул','Следващ модул'],
  items:[
   ['AI ИТ администратор','Отворете заявка за поддръжка в Zammad. Проверете Active Directory, сървърите и FortiGate и прегледайте предложеното решение.'],
   ['Личен AI асистент','Подгответе се за срещи с имейли, файлове и разговори в Teams според правата си в Microsoft 365.'],
   ['BI & Dashboard Studio','Питайте за продажби или производство. Създавайте графики от ERP, SQL Server, Fabric и Power BI с права за достъп на ниво ред.'],
   ['Процеси и одобрения','Изпращайте заявки за отпуск, разходи и покупки до ръководителя или заместника му чрез Entra ID. Одобрявайте в Teams или от телефона.'],
   ['Обработка на документи','Прехвърляйте данни от сканирани фактури в Excel, проверявайте стойностите и търсете отговори с връзки към източниците.'],
   ['AI Orchestrator','Определете моделите и инструментите за всеки отдел. Изберете най-евтиния подходящ модел и следете потреблението.']
  ],
  cases:[
   ['ИТ поддръжка','„Защо нощната смяна не може да се свърже с VPN?“'],
   ['Обслужване на клиенти','„Намери последната оферта и подготви имейл за утрешната среща.“'],
   ['Производство','„Сравни продажбите на заводите ни. Кои продукти са под целта?“'],
   ['Снабдяване','„Провери сумата по фактурата и поискай одобрение преди въвеждането ѝ в ERP системата.“'],
   ['Финанси','„Събери позициите от тези фактури в една таблица.“'],
   ['ИТ управление','„Обработвай документите на ЧР локално и ми покажи разходите за всеки екип.“']
  ],
  connections:[
   'Подгответе се за среща с календара, имейлите и файловете, до които вече имате достъп.',
   'Насочете заявките за покупки и отпуск към точния ръководител според текущата йерархия.',
   'Намерете действащата фирмена политика и връзка към документа според правата за достъп.',
   'Заявете отпуск в чата и получете решение от ръководителя си в Teams.',
   'Превърнете въпрос за продажбите в графика, като запазите достъпа на ниво ред.',
   'Сравнете продажбите за месеца с миналата година чрез наличните за екипа данни във Fabric.',
   'Попитайте кои линии не са постигнали целта. KYRONIQ проверява базата данни и обяснява резултата.',
   'Сортирайте заявките за поддръжка, предложете решение и запишете резултата в първоначалната заявка.',
   'Използвайте събитията от защитната стена и VPN заедно със статуса на профила, за да откриете причината за неуспешна връзка.',
   'Проверете дали профилът е заключен и поискайте от администратор да одобри отключването.',
   'Разрешете модел на OpenAI за одобрени задачи и следете използването по отдели.',
   'Разрешете модели на Anthropic за определени задачи със същите правила за достъп и разходи.',
   'Дайте достъп до Gemini на избрани екипи и определете кога е разрешено използването на облака.',
   'Насочвайте чувствителните заявки към модел, който работи във вашата мрежа.'
  ],
  hostIntro:'Започнете с пилотен проект в един отдел. Свържете системите, задайте права и разширете обхвата, когато екипът е готов.',
  guard:'Кой вижда и променя данните ви?',
  faq:[
   ['Може ли AI да вижда повече от служителя?','KYRONIQ спазва правата в Microsoft 365, ERP и файловете. Входът е чрез Entra ID или Active Directory. ИТ отделът може да ограничи достъпа по роля, отдел и система.'],
   ['Могат ли чувствителните заявки да останат в мрежата ни?','Да. Вие решавате кои данни могат да отидат в облака. Чувствителните заявки могат да се обработват локално чрез Ollama.'],
   ['Какво става преди промяна?','Човек одобрява промените в данните или настройките. Одитът записва заявката, инструментите, модела, решението и резултата.'],
   ['Как да управляваме разходите?','Orchestrator може да избере най-евтиния подходящ модел. Администраторите виждат потреблението и разходите по отдели.']
  ],
  cta:'Вижте свой процес в действие.',minutes:'За 30 минути вижте как KYRONIQ обработва заявка във вашите системи, от одобрението до одита. Без ангажимент.',
  demoTitle:'Планирайте 30-минутна демонстрация',booking:'Изпробвайте пример тук или отворете сайта на KYRONIQ за демонстрация според нуждите си. Този преглед не изпраща заявка.'
 }
}
