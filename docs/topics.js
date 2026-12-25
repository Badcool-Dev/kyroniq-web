// Each entry has a localized title and brief, followed by the technical sections.
// The two paths map to the product pages on kyroniq.ai (English/Bulgarian and Greek).
const guideTopics = [
  {
    id: 'platform', group: 0, icon: 'layers',
    path: 'platform', greek: 'platforma',
    en: [
      ["Platform architecture","How a request moves from Teams or Workspace to a company system."],
      ["Entry points","Employees can ask in Workspace, Teams or email. An application can also submit a request through the API. Each request carries the user’s identity and the context the platform needs to evaluate it."],
      ["Policy and tools","The Orchestrator checks the user’s role and the data involved before choosing a model, agent or workflow. A connector then gives the agent access to the permitted operations in a system such as Microsoft Graph or an ERP."],
      ["Result and review","A read request can return an answer with sources. For a change, the workflow can stop for human review and record the decision. Administrators manage the modules, permissions and activity history in one place."]
    ],
    el: [
      ["Αρχιτεκτονική πλατφόρμας","Η διαδρομή ενός αιτήματος από το Teams ή το Workspace σε ένα εταιρικό σύστημα."],
      ["Σημεία εισόδου","Οι εργαζόμενοι υποβάλλουν αιτήματα στο Workspace, στο Teams ή μέσω email. Οι εφαρμογές μπορούν να χρησιμοποιούν το API. Κάθε αίτημα συνοδεύεται από την ταυτότητα του χρήστη και το σχετικό πλαίσιο."],
      ["Πολιτική και εργαλεία","Ο Orchestrator ελέγχει τον ρόλο και τα δεδομένα πριν επιλέξει μοντέλο, agent ή ροή εργασίας. Μέσω μιας σύνδεσης, ο agent εκτελεί μόνο επιτρεπόμενες λειτουργίες στο Microsoft Graph ή σε ένα ERP."],
      ["Αποτέλεσμα και έλεγχος","Μια αναζήτηση μπορεί να δώσει απάντηση με πηγές. Για αλλαγές, η ροή μπορεί να περιμένει ανθρώπινη έγκριση και να καταγράψει την απόφαση. Ο διαχειριστής ελέγχει κεντρικά τις ενότητες, τα δικαιώματα και το ιστορικό."]
    ],
    bg: [
      ["Архитектура на платформата","Как заявка от Teams или Workspace стига до фирмена система."],
      ["Входни канали","Служителите подават заявки през Workspace, Teams или имейл. Приложенията могат да използват API. Всяка заявка включва самоличността на потребителя и контекста за проверка."],
      ["Правила и инструменти","Оркестраторът проверява ролята и данните, преди да избере модел, агент или процес. Конекторът дава на агента достъп до разрешените операции в Microsoft Graph или ERP."],
      ["Резултат и преглед","При търсене потребителят може да получи отговор с източници. При промяна процесът може да изчака човешко одобрение и да запише решението. Администраторите управляват модулите, правата и историята на едно място."]
    ]
  },
  {
    id: 'workspace', group: 0, icon: 'panels-top-left',
    path: 'platform/workspace', greek: 'platforma/workspace',
    en: [
      ["Workspace","How project files, instructions and team roles shape a conversation."],
      ["Daily work","The home screen brings together upcoming meetings, emails, Teams discussions and recent files. An employee can join a meeting or start a conversation with the assistant from the same view."],
      ["Project context","A project groups conversations with instructions, files, members and approved tools. The assistant uses that context across the project. Users can inspect the sources and tools behind its answers."],
      ["Team handoff","Share a project with teammates according to their roles. Track tasks on a board or list and review outstanding decisions in the approvals inbox."]
    ],
    el: [
      ["Workspace","Πώς τα αρχεία, οι οδηγίες και οι ρόλοι ενός έργου επηρεάζουν τη συνομιλία."],
      ["Καθημερινή εργασία","Η αρχική οθόνη συνδυάζει συναντήσεις, email, συνομιλίες Teams και πρόσφατα αρχεία. Ο εργαζόμενος μπορεί να μπει σε συνάντηση ή να μιλήσει με τον βοηθό από την ίδια οθόνη."],
      ["Πλαίσιο έργου","Το έργο συνδέει συνομιλίες με οδηγίες, αρχεία, μέλη και εγκεκριμένα εργαλεία. Ο βοηθός χρησιμοποιεί αυτό το πλαίσιο. Ο χρήστης μπορεί να ελέγχει τις πηγές και τα εργαλεία κάθε απάντησης."],
      ["Συνεργασία","Μοιραστείτε ένα έργο ανάλογα με τους ρόλους της ομάδας. Παρακολουθήστε εργασίες σε πίνακα ή λίστα και δείτε τις εκκρεμείς αποφάσεις στα εισερχόμενα εγκρίσεων."]
    ],
    bg: [
      ["Workspace","Как файловете, указанията и ролите по проект определят контекста на разговора."],
      ["Ежедневна работа","Началният екран събира срещи, имейли, разговори в Teams и последните файлове. Служителят може да се включи в среща или да започне разговор с асистента от същия екран."],
      ["Контекст на проекта","Проектът обединява разговори, указания, файлове, участници и разрешени инструменти. Асистентът използва този контекст, а потребителите могат да проверят източниците и инструментите зад отговора."],
      ["Работа в екип","Споделете проект според ролите на участниците. Следете задачите в списък или на табло и преглеждайте чакащите решения във входящите одобрения."]
    ]
  },
  {
    id: 'ai-studio', group: 0, icon: 'settings-2',
    path: 'platform/ai-studio', greek: 'platforma/ai-studio',
    en: [
      ["AI Studio","Build a workflow from approved tools, agents and review steps."],
      ["Skills","A skill gives the assistant a specific capability, such as searching SharePoint or looking up an ERP record. Administrators decide which projects and teams can use each skill."],
      ["Agents","Give an agent a role, instructions, a preferred model and selected skills. Define what it can read, what it may change and when an approver must step in."],
      ["Testing and release","Connect steps in the visual editor. A request, incoming email or schedule can start a run. Configure conditions, approvers and notifications, simulate the workflow, then publish a version and review its run history."]
    ],
    el: [
      ["AI Studio","Σχεδιάστε ροές με εγκεκριμένα εργαλεία, agents και στάδια ελέγχου."],
      ["Δεξιότητες","Κάθε δεξιότητα επιτρέπει μια συγκεκριμένη ενέργεια, όπως αναζήτηση στο SharePoint ή ανάκτηση εγγραφής ERP. Ο διαχειριστής επιλέγει ποια έργα και ομάδες τη χρησιμοποιούν."],
      ["Agents","Ορίστε ρόλο, οδηγίες, προτιμώμενο μοντέλο και δεξιότητες. Καθορίστε τι διαβάζει και τι αλλάζει ο agent και πότε απαιτείται έγκριση."],
      ["Δοκιμή και δημοσίευση","Συνδέστε τα βήματα στον οπτικό σχεδιαστή. Ένα αίτημα, email ή χρονοδιάγραμμα ξεκινά τη ροή. Ρυθμίστε συνθήκες, εγκρίσεις και ειδοποιήσεις, κάντε προσομοίωση, δημοσιεύστε την έκδοση και ελέγξτε το ιστορικό εκτέλεσης."]
    ],
    bg: [
      ["AI Studio","Създайте процес с одобрени инструменти, агенти и стъпки за преглед."],
      ["Умения","Всяко умение дава конкретна възможност, например търсене в SharePoint или справка в ERP. Администраторите определят кои проекти и екипи могат да го използват."],
      ["Агенти","Задайте роля, указания, предпочитан модел и умения. Определете какво може да чете и променя агентът и кога се изисква одобрение."],
      ["Проверка и публикуване","Свържете стъпките във визуалния редактор. Заявка, имейл или график може да стартира процеса. Задайте условия, одобряващи и известия, направете симулация, публикувайте версията и прегледайте изпълненията."]
    ]
  },
  {
    id: 'model-center', group: 0, icon: 'brain-circuit',
    path: 'platform/model-center', greek: 'platforma/kentro-montelon',
    en: [
      ["Model Center","Choose cloud or local models and set the order for fallback."],
      ["Model selection","Compare supported inputs, context size, tool access and response time. Test a model with the documents, images or tools the task actually requires before recommending it to the team."],
      ["Providers and routing","Connect a cloud provider with your own API key or run models through Ollama on your servers. Define an ordered group of models. If one is unavailable, the next permitted option can handle the request."],
      ["Usage review","Inspect requests, token use and latency by model or provider. Administrators can set usage limits and review recorded consumption when deciding which models to keep available."]
    ],
    el: [
      ["Model Center","Επιλέξτε μοντέλα τοπικά ή στο cloud και ορίστε σειρά εναλλαγής."],
      ["Επιλογή μοντέλου","Συγκρίνετε τους τύπους εισόδου, το μέγεθος συμφραζομένων, τα εργαλεία και τον χρόνο απόκρισης. Δοκιμάστε το μοντέλο με τα έγγραφα, τις εικόνες ή τα εργαλεία που απαιτεί η εργασία."],
      ["Πάροχοι και δρομολόγηση","Συνδέστε έναν πάροχο cloud με δικό σας κλειδί API ή εκτελέστε μοντέλα μέσω Ollama στους διακομιστές σας. Ορίστε σειρά προτεραιότητας. Αν ένα μοντέλο δεν είναι διαθέσιμο, μπορεί να αναλάβει το επόμενο επιτρεπόμενο."],
      ["Έλεγχος χρήσης","Παρακολουθήστε αιτήματα, token και χρόνο απόκρισης ανά μοντέλο ή πάροχο. Οι διαχειριστές ορίζουν όρια χρήσης και αξιολογούν τα στοιχεία κατανάλωσης για να επιλέξουν ποια μοντέλα θα παραμείνουν διαθέσιμα."]
    ],
    bg: [
      ["Model Center","Изберете локални и облачни модели и задайте резервни варианти."],
      ["Избор на модел","Сравнете видовете входни данни, размера на контекста, инструментите и времето за отговор. Тествайте модела с документите, изображенията или инструментите, които задачата изисква."],
      ["Доставчици и маршрутизация","Свържете облачен доставчик със свой API ключ или използвайте Ollama на собствени сървъри. Подредете моделите по приоритет. При недостъпен модел следващият разрешен вариант може да поеме заявката."],
      ["Преглед на употребата","Следете заявки, токени и време за отговор по модел или доставчик. Администраторите могат да задават лимити и да преценят кои модели да оставят достъпни според отчетеното потребление."]
    ]
  },
  {
    id: 'it-administrator', group: 1, icon: 'monitor-check', image: 'it-home.jpg',
    path: 'modules/it-administrator', greek: 'el-gr/modules/it-administrator',
    en: [
      ["AI IT Administrator","Trace a ticket across identity, VPN and servers before approving a fix."],
      ["Triage","Zammad is the helpdesk system. KYRONIQ can classify an incoming ticket, suggest its priority and assign it to the relevant team. A VPN complaint could involve a locked account or a firewall issue."],
      ["Diagnosis","The assistant can compare Active Directory account status with FortiGate logs, VPN policies and server health. The team can use its own runbooks to guide troubleshooting."],
      ["Approval and evidence","An administrator reviews the proposed change, target and parameters. A write requires explicit approval. The history records the decision and the state before and after the action."]
    ],
    el: [
      ["Διαχειριστής IT με AI","Ελέγξτε λογαριασμό, VPN και διακομιστές πριν εγκρίνετε μια λύση."],
      ["Ταξινόμηση","Το Zammad είναι το σύστημα υποστήριξης. Το KYRONIQ μπορεί να ταξινομήσει ένα αίτημα, να προτείνει προτεραιότητα και να το αναθέσει στην αρμόδια ομάδα. Ένα πρόβλημα VPN μπορεί να οφείλεται σε κλειδωμένο λογαριασμό ή στο firewall."],
      ["Διάγνωση","Ο βοηθός συγκρίνει την κατάσταση του λογαριασμού στο Active Directory με τα αρχεία καταγραφής FortiGate, τις πολιτικές VPN και την κατάσταση των διακομιστών. Η ομάδα μπορεί να ακολουθήσει τις δικές της διαδικασίες διάγνωσης."],
      ["Έγκριση και τεκμηρίωση","Ο διαχειριστής εξετάζει την αλλαγή, τον στόχο και τις παραμέτρους. Η εγγραφή απαιτεί ρητή έγκριση. Το ιστορικό κρατά την απόφαση και την κατάσταση πριν και μετά την ενέργεια."]
    ],
    bg: [
      ["AI ИТ администратор","Проверете профила, VPN и сървърите, преди да одобрите промяна."],
      ["Разпределение","Zammad е системата за поддръжка. KYRONIQ може да класифицира заявката, да предложи приоритет и да я възложи на конкретен екип. Проблем с VPN може да се дължи на заключен профил или защитна стена."],
      ["Диагностика","Асистентът сравнява състоянието в Active Directory с дневниците на FortiGate, правилата за VPN и състоянието на сървърите. Екипът може да използва собствените си процедури за диагностика."],
      ["Одобрение и отчет","Администраторът преглежда предложеното действие, целта и параметрите. Записът изисква изрично одобрение. Историята пази решението и състоянието преди и след действието."]
    ]
  },
  {
    id: 'personal-assistant', group: 1, icon: 'inbox', image: 'home.jpg',
    path: 'modules/personal-assistant', greek: 'modules/prosopikos-voithos',
    en: [
      ["Personal AI Assistant","Prepare a meeting brief using the employee’s Microsoft 365 access."],
      ["Preparation","A calendar entry provides the starting point. The assistant can pull together a recent email thread, the relevant OneDrive or SharePoint file and decisions from Teams."],
      ["Access boundary","The employee’s Microsoft 365 permissions determine which messages and files can contribute to the answer. Different participants may see different context for the same meeting."],
      ["Follow-up","Review a draft reply or turn a meeting decision into a task in Planner or To Do with a due date. The employee approves the action before execution."]
    ],
    el: [
      ["Προσωπικός βοηθός AI","Προετοιμασία συνάντησης με τα δικαιώματα Microsoft 365 του εργαζομένου."],
      ["Προετοιμασία","Ο βοηθός ξεκινά από μια εγγραφή ημερολογίου και συνδυάζει σχετική αλληλογραφία, αρχεία από OneDrive ή SharePoint και αποφάσεις από το Teams."],
      ["Όρια πρόσβασης","Τα δικαιώματα Microsoft 365 του εργαζομένου καθορίζουν ποια μηνύματα και αρχεία συμβάλλουν στην απάντηση. Οι συμμετέχοντες στην ίδια συνάντηση ενδέχεται να βλέπουν διαφορετικό υλικό."],
      ["Επόμενα βήματα","Ελέγξτε ένα προσχέδιο απάντησης ή μετατρέψτε μια απόφαση σε εργασία στο Planner ή το To Do με προθεσμία. Ο εργαζόμενος εγκρίνει την εκτέλεση."]
    ],
    bg: [
      ["Личен AI асистент","Подгответе среща с правата на служителя в Microsoft 365."],
      ["Подготовка","Асистентът започва от събитие в календара и може да събере кореспонденция, подходящ файл от OneDrive или SharePoint и решения от Teams."],
      ["Граници на достъпа","Правата на служителя в Microsoft 365 определят кои съобщения и файлове участват в отговора. Участниците в една и съща среща могат да получат различен контекст."],
      ["След срещата","Прегледайте чернова на отговор или превърнете решение в задача със срок в Planner или To Do. Служителят одобрява действието преди изпълнение."]
    ]
  },
  {
    id: 'business-intelligence', group: 1, icon: 'chart-no-axes-combined', image: 'bi-exec.jpg',
    path: 'modules/business-intelligence', greek: 'el-gr/modules/business-intelligence',
    en: [
      ["BI & Dashboard Studio","Turn an ERP question into a report that respects row-level access."],
      ["Data sources","Use the semantic models already defined in Power BI and Fabric. SQL Server and ERP connections can use read-only accounts for analysis."],
      ["From question to chart","Ask how sales changed by region. The agent generates and checks a query, then explains the comparison alongside a chart or table. Row-level restrictions limit the results to data the viewer can access."],
      ["Distribution","Save a dashboard for refresh or schedule a report for delivery through email or Teams. Drill into unusual changes to see which categories contributed."]
    ],
    el: [
      ["BI & Dashboard Studio","Μετατρέψτε ερωτήσεις για το ERP σε αναφορές με δικαιώματα ανά γραμμή."],
      ["Πηγές δεδομένων","Αξιοποιήστε τα υπάρχοντα σημασιολογικά μοντέλα Power BI και Fabric. Οι συνδέσεις με SQL Server και ERP μπορούν να χρησιμοποιούν λογαριασμούς μόνο για ανάγνωση."],
      ["Από την ερώτηση στο γράφημα","Ρωτήστε πώς άλλαξαν οι πωλήσεις ανά περιοχή. Ο agent δημιουργεί και ελέγχει το ερώτημα και εξηγεί τη σύγκριση με γράφημα ή πίνακα. Τα δικαιώματα ανά γραμμή περιορίζουν τα αποτελέσματα."],
      ["Διανομή","Αποθηκεύστε πίνακα με ανανέωση ή προγραμματίστε αποστολή αναφοράς με email ή Teams. Αναλύστε μια ασυνήθιστη μεταβολή ανά κατηγορία."]
    ],
    bg: [
      ["BI & Dashboard Studio","Превърнете въпрос за ERP в отчет с права на ниво ред."],
      ["Източници","Използвайте съществуващите семантични модели в Power BI и Fabric. Връзките към SQL Server и ERP могат да ползват профили само за четене."],
      ["От въпрос до графика","Попитайте как се променят продажбите по региони. Агентът създава и проверява заявката, после обяснява сравнението с графика или таблица. Правата на ниво ред ограничават видимите резултати."],
      ["Разпространение","Запазете табло с обновяване или планирайте отчет по имейл или Teams. Разгледайте кои категории стоят зад необичайна промяна."]
    ]
  },
  {
    id: 'workflows-approvals', group: 1, icon: 'workflow', image: 'wfb-steps.jpg',
    path: 'modules/workflows-approvals', greek: 'modules/roes-egkriseis',
    en: [
      ["Workflows & Approvals","Route leave, expenses and purchases to the right manager or delegate."],
      ["Request intake","An employee describes a request in everyday language. A leave request can trigger a balance check, an expense can use a receipt photo and a purchase can be checked against the requester’s limit."],
      ["Decision path","Entra ID supplies the management hierarchy and substitutes. Reviewers can approve or decline from Teams, email or mobile. A task tracks ownership and the deadline."],
      ["After the decision","The configured workflow can record approved leave or create a purchase order in the ERP. The history connects the original request and its data to the reviewer, decision and time."]
    ],
    el: [
      ["Ροές εργασίας και εγκρίσεις","Δρομολόγηση αδειών, εξόδων και αγορών στον υπεύθυνο ή τον αναπληρωτή."],
      ["Υποβολή","Ο εργαζόμενος περιγράφει το αίτημα με απλά λόγια. Η ροή μπορεί να ελέγξει το υπόλοιπο άδειας, να διαβάσει φωτογραφία απόδειξης ή να ελέγξει το όριο αγορών του αιτούντος."],
      ["Διαδρομή έγκρισης","Το Entra ID δίνει την ιεραρχία και τους αναπληρωτές. Ο υπεύθυνος εγκρίνει ή απορρίπτει από Teams, email ή κινητό. Η εργασία έχει κάτοχο και προθεσμία."],
      ["Μετά την απόφαση","Ανάλογα με τη ρύθμιση, η ροή καταχωρίζει την άδεια ή δημιουργεί εντολή αγοράς στο ERP. Το ιστορικό συνδέει το αίτημα και τα στοιχεία του με τον υπεύθυνο, την απόφαση και τον χρόνο."]
    ],
    bg: [
      ["Процеси и одобрения","Насочете отпуски, разходи и покупки към ръководителя или заместника му."],
      ["Подаване","Служителят описва заявката със свои думи. Процесът може да провери оставащ отпуск, да прочете снимка на касова бележка или да сравни покупка с лимита на заявителя."],
      ["Решение","Entra ID предоставя йерархията и заместниците. Ръководителят одобрява или отказва през Teams, имейл или телефон. Задачата има отговорник и срок."],
      ["След решението","Според настройките процесът може да запише отпуск или да създаде поръчка в ERP. Историята свързва заявката и данните с проверяващия, решението и часа."]
    ]
  },
  {
    id: 'document-intelligence', group: 1, icon: 'scan-text', image: 'doc-ocr.jpg',
    path: 'modules/document-intelligence', greek: 'el-gr/modules/document-intelligence',
    en: [
      ["Document Intelligence","Read scanned documents, verify extracted tables and trace answers to sources."],
      ["Capture","Optical character recognition (OCR) reads text in photos, scans and PDFs in Greek, English and Bulgarian. The platform identifies document types and extracts fields such as supplier, date and invoice lines."],
      ["Validation","Compare the sum of extracted lines with the totals on the original. Review discrepancies against the source before exporting a table to Excel."],
      ["Search with sources","Search email, file servers and SharePoint within the user’s existing access. Retrieval-augmented generation (RAG) uses relevant passages to answer a question and points back to the documents."]
    ],
    el: [
      ["Document Intelligence","Ανάγνωση σαρώσεων, έλεγχος πινάκων και απαντήσεις με παραπομπές."],
      ["Αναγνώριση","Η οπτική αναγνώριση χαρακτήρων (OCR) διαβάζει φωτογραφίες, σαρώσεις και PDF στα ελληνικά, αγγλικά και βουλγαρικά. Η πλατφόρμα εντοπίζει τον τύπο εγγράφου και εξάγει προμηθευτή, ημερομηνία και γραμμές τιμολογίου."],
      ["Επαλήθευση","Συγκρίνετε το άθροισμα των γραμμών με το σύνολο του πρωτοτύπου. Ελέγξτε αποκλίσεις στην πηγή πριν από την εξαγωγή στο Excel."],
      ["Αναζήτηση με πηγές","Η αναζήτηση σε email, διακομιστές αρχείων και SharePoint ακολουθεί τα δικαιώματα χρήστη. Η τεχνική RAG αξιοποιεί σχετικά αποσπάσματα στην απάντηση και παραπέμπει στα έγγραφα."]
    ],
    bg: [
      ["Document Intelligence","Разчитане на сканирани документи, проверка на таблици и отговори с източници."],
      ["Разпознаване","Оптичното разпознаване на символи (OCR) чете снимки, сканирани документи и PDF на гръцки, английски и български. Платформата разпознава вида документ и извлича доставчик, дата и редове на фактура."],
      ["Проверка","Сравнете сбора на извлечените редове с общата сума в оригинала. Проверете разминаванията спрямо източника преди експорт в Excel."],
      ["Търсене с източници","Търсенето в имейли, файлови сървъри и SharePoint зачита правата на потребителя. Технологията RAG използва подходящи откъси в отговора и посочва документите."]
    ]
  },
  {
    id: 'orchestrator', group: 1, icon: 'brain-circuit', image: 'usage.jpg',
    path: 'modules/orchestrator', greek: 'el-gr/modules/orchestrator',
    en: [
      ["AI Orchestrator","See how the platform chooses a model, tools and approval path for each request."],
      ["Routing","The Orchestrator checks role, department, module and data sensitivity. These rules narrow the set of models that can answer. A personnel review, for example, can be restricted to a local model."],
      ["Execution","Agents use selected tools through connectors with their own permissions. The workflow orders the steps, handles retries and pauses at checkpoints that need a person’s decision."],
      ["Review","The activity record connects the request to model usage, tool calls and approvals. Administrators can review consumption by user or department and set limits and alerts."]
    ],
    el: [
      ["AI Orchestrator","Πώς η πλατφόρμα επιλέγει μοντέλο, εργαλεία και διαδικασία έγκρισης."],
      ["Δρομολόγηση","Ο Orchestrator ελέγχει ρόλο, τμήμα, ενότητα και ευαισθησία δεδομένων. Οι κανόνες περιορίζουν τα επιτρεπόμενα μοντέλα. Μια αξιολόγηση προσωπικού μπορεί να απαιτεί τοπικό μοντέλο."],
      ["Εκτέλεση","Οι agents χρησιμοποιούν εργαλεία μέσω συνδέσεων με ξεχωριστά δικαιώματα. Η ροή ορίζει τη σειρά, χειρίζεται επαναλήψεις και σταματά στα σημεία που χρειάζονται ανθρώπινη απόφαση."],
      ["Έλεγχος","Το ιστορικό συνδέει το αίτημα με τη χρήση μοντέλων, τις κλήσεις εργαλείων και τις εγκρίσεις. Οι διαχειριστές ελέγχουν την κατανάλωση ανά χρήστη ή τμήμα και ορίζουν όρια και ειδοποιήσεις."]
    ],
    bg: [
      ["AI Orchestrator","Как платформата избира модел, инструменти и път за одобрение на заявката."],
      ["Маршрутизация","Оркестраторът проверява ролята, отдела, модула и чувствителността на данните. Тези правила определят допустимите модели. Оценка на служители може да изисква локален модел."],
      ["Изпълнение","Агентите ползват инструменти чрез конектори със собствени права. Процесът подрежда стъпките, управлява повторните опити и спира там, където е нужно човешко решение."],
      ["Преглед","Историята свързва заявката с използваните модели, извиканите инструменти и одобренията. Администраторите проверяват потреблението по служител или отдел и задават лимити и известия."]
    ]
  },
  {
    id: 'security', group: 2, icon: 'shield-check',
    path: 'security', greek: 'asfaleia',
    en: [
      ["Security & governance","Inspect identity checks, data access, approval rules and the audit trail."],
      ["Identity and roles","Sign in with a company account through Entra ID or Active Directory, with SSO and MFA. Administrators map directory groups to roles that determine access to modules and connectors. Disabling a directory account removes its access."],
      ["Data boundaries","Source permissions still apply to Microsoft 365, ERP records and files. Server-side checks isolate organisations and environments. A policy can restrict sensitive data to local models."],
      ["Changes and approval","Both the connector and platform policy must permit a change. The IT administrator module requires human approval for writes. Approval covers a specific action, target and parameters, expires, and is checked again before execution."],
      ["Evidence","The audit history connects the user, time, data and model to the request, response, tool calls and decisions. For a change, administrators can review the before and after states."]
    ],
    el: [
      ["Ασφάλεια και διακυβέρνηση","Ταυτοποίηση, πρόσβαση σε δεδομένα, κανόνες έγκρισης και ίχνος ελέγχου."],
      ["Ταυτότητα και ρόλοι","Σύνδεση με εταιρικό λογαριασμό μέσω Entra ID ή Active Directory, με SSO και MFA. Ο διαχειριστής αντιστοιχίζει ομάδες σε ρόλους που ελέγχουν τις ενότητες και τις συνδέσεις. Η απενεργοποίηση του λογαριασμού καταργεί την πρόσβαση."],
      ["Όρια δεδομένων","Τα δικαιώματα της πηγής ισχύουν για Microsoft 365, ERP και αρχεία. Ο διακομιστής διαχωρίζει οργανισμούς και περιβάλλοντα. Η πολιτική μπορεί να περιορίζει τα ευαίσθητα δεδομένα σε τοπικά μοντέλα."],
      ["Αλλαγές και έγκριση","Η σύνδεση και η πολιτική πρέπει να επιτρέπουν την αλλαγή. Η ενότητα IT απαιτεί ανθρώπινη έγκριση για εγγραφές. Η έγκριση αφορά συγκεκριμένη ενέργεια, στόχο και παραμέτρους, έχει λήξη και επανελέγχεται πριν από την εκτέλεση."],
      ["Τεκμηρίωση","Το ιστορικό συνδέει χρήστη, χρόνο, δεδομένα και μοντέλο με το αίτημα, την απάντηση, τις κλήσεις εργαλείων και τις αποφάσεις. Ο διαχειριστής μπορεί να συγκρίνει την κατάσταση πριν και μετά την αλλαγή."]
    ],
    bg: [
      ["Сигурност и управление","Проверки на самоличността, достъп до данни, правила за одобрение и одит."],
      ["Самоличност и роли","Вход с фирмен профил през Entra ID или Active Directory със SSO и MFA. Администраторите свързват групи с роли за достъп до модули и конектори. Деактивирането на профила в директорията прекратява достъпа."],
      ["Граници на данните","Правата в Microsoft 365, ERP и файловете остават в сила. Сървърът разделя организациите и средите. Правилата могат да ограничат чувствителни данни до локални модели."],
      ["Промени и одобрение","Промяната трябва да е разрешена от конектора и от политиката. ИТ модулът изисква човешко одобрение при запис. То важи за конкретно действие, цел и параметри, има срок и се проверява отново преди изпълнение."],
      ["Одит","Историята свързва потребителя, времето, данните и модела със заявката, отговора, инструментите и решенията. Администраторите могат да сравнят състоянието преди и след промяната."]
    ]
  },
  {
    id: 'integrations', group: 2, icon: 'plug',
    path: 'integrations', greek: 'diasyndeseis',
    en: [
      ["Integrations","Connect business systems while keeping user access and connector permissions separate."],
      ["User accounts","An employee’s own permissions define what the assistant can read from email, calendar and files. Microsoft 365 uses Graph. Exchange and IMAP are also supported for mail."],
      ["Company connections","Administrators configure shared connections, test availability and select services. A report might combine Fabric and ERP data while a service ticket uses Zammad, Active Directory and FortiGate."],
      ["Custom tools","Model Context Protocol (MCP) exposes approved tools to an agent. Internal applications can also connect through REST APIs or databases. Define permitted operations, identify the approver for changes and review the log of tool calls."]
    ],
    el: [
      ["Διασυνδέσεις","Συνδέστε συστήματα με ξεχωριστά δικαιώματα ανά χρήστη και σύνδεση."],
      ["Λογαριασμοί χρηστών","Τα δικαιώματα του εργαζομένου καθορίζουν τι διαβάζει ο βοηθός από email, ημερολόγιο και αρχεία. Το Microsoft 365 χρησιμοποιεί Graph. Για αλληλογραφία υποστηρίζονται επίσης Exchange και IMAP."],
      ["Εταιρικές συνδέσεις","Οι διαχειριστές ρυθμίζουν κοινές συνδέσεις, ελέγχουν τη διαθεσιμότητα και επιλέγουν υπηρεσίες. Μια αναφορά μπορεί να συνδυάζει Fabric και ERP, ενώ ένα αίτημα υποστήριξης χρησιμοποιεί Zammad, Active Directory και FortiGate."],
      ["Εσωτερικά εργαλεία","Το Model Context Protocol (MCP) δίνει στον agent πρόσβαση σε εγκεκριμένα εργαλεία. Υπάρχει επίσης σύνδεση μέσω REST API ή βάσης δεδομένων. Ορίστε ενέργειες και υπεύθυνο έγκρισης και ελέγξτε το ιστορικό κλήσεων."]
    ],
    bg: [
      ["Интеграции","Свържете фирмени системи с отделни права за потребителя и конектора."],
      ["Потребителски профили","Правата на служителя определят кои имейли, събития и файлове може да чете асистентът. Microsoft 365 използва Graph. За поща се поддържат и Exchange и IMAP."],
      ["Фирмени връзки","Администраторите настройват общи връзки, тестват наличността и избират услуги. Отчет може да комбинира Fabric и ERP, а заявка за поддръжка да използва Zammad, Active Directory и FortiGate."],
      ["Вътрешни инструменти","Model Context Protocol (MCP) дава на агента достъп до разрешени инструменти. Вътрешни приложения могат да се свързват и през REST API или база данни. Определете операциите, изберете одобряващ за промени и прегледайте дневника на извикванията."]
    ]
  },
  {
    id: 'deployment', group: 2, icon: 'server',
    path: 'deployment', greek: 'egkatastasi',
    en: [
      ["Deployment","Compare infrastructure, network access and operations for cloud and on-premises installations."],
      ["Managed cloud","KYRONIQ provides an isolated company environment and handles monitoring, updates and backups. Your team provides an administrator, Microsoft 365 or Entra ID accounts and a secure route to internal systems."],
      ["On your network","The platform and database run on a physical or virtual server. Provide access to the systems you want to connect. Local models can use an optional GPU. Your policy controls whether requests can use cloud models."],
      ["Rollout","Map one workflow, identify the people involved and connect the directory. Test connectors, permissions, model choices and approval steps with a pilot team before expanding access."],
      ["Operations","Administrators can check network settings, configure HTTPS certificates and test email delivery. For local updates, the platform verifies signed packages, takes a backup and supports rollback if installation fails."]
    ],
    el: [
      ["Εγκατάσταση","Σύγκριση υποδομής, πρόσβασης και λειτουργίας στο cloud ή στο δίκτυό σας."],
      ["Διαχειριζόμενο cloud","Το KYRONIQ παρέχει απομονωμένο περιβάλλον και αναλαμβάνει παρακολούθηση, ενημερώσεις και αντίγραφα ασφαλείας. Η ομάδα σας διαθέτει διαχειριστή, λογαριασμούς Microsoft 365 ή Entra ID και ασφαλή σύνδεση με τα εσωτερικά συστήματα."],
      ["Στο δίκτυό σας","Η πλατφόρμα και η βάση λειτουργούν σε φυσικό ή εικονικό διακομιστή. Δώστε πρόσβαση στα επιλεγμένα συστήματα. Για τοπικά μοντέλα μπορεί να χρησιμοποιηθεί GPU. Η πολιτική σας ορίζει αν επιτρέπονται μοντέλα cloud."],
      ["Πιλοτική εφαρμογή","Χαρτογραφήστε μία διαδικασία, εντοπίστε τους εμπλεκομένους και συνδέστε τον εταιρικό κατάλογο. Δοκιμάστε συνδέσεις, δικαιώματα, μοντέλα και εγκρίσεις σε μία ομάδα πριν επεκτείνετε την πρόσβαση."],
      ["Λειτουργία","Ο διαχειριστής ελέγχει δίκτυο, πιστοποιητικά HTTPS και αποστολή email. Για τοπικές ενημερώσεις η πλατφόρμα ελέγχει την υπογραφή πακέτων, κρατά αντίγραφο ασφαλείας και επιτρέπει επαναφορά σε περίπτωση αποτυχίας."]
    ],
    bg: [
      ["Внедряване","Сравнете инфраструктурата, мрежовия достъп и поддръжката в облака и на място."],
      ["Управляван облак","KYRONIQ осигурява изолирана среда и поема наблюдението, актуализациите и архивирането. Екипът ви предоставя администратор, профили в Microsoft 365 или Entra ID и защитена връзка с вътрешните системи."],
      ["В собствената мрежа","Платформата и базата данни работят на физически или виртуален сървър. Осигурете достъп до избраните системи. Локалните модели могат да използват GPU. Политиката определя дали се допускат облачни модели."],
      ["Пилотно внедряване","Опишете един процес, определете участниците и свържете директорията. Изпробвайте връзките, правата, моделите и одобренията с един екип преди разширяване."],
      ["Поддръжка","Администраторът проверява мрежата, HTTPS сертификатите и изпращането на имейли. При локално обновяване платформата проверява подписаните пакети, прави архив и позволява връщане при неуспех."]
    ]
  }
]

if (typeof module !== "undefined") module.exports = guideTopics
