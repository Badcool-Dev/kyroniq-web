// English, Greek, Bulgarian. Example scenarios are illustrative and carry no performance claims.
const buyerWords=Object.fromEntries(`
teams|Departments|Τμήματα|Отдели
byTeam|Explore by team|Ανά ομάδα|По екип
shortDemo|Demo|Demo|Демо
bringApi|Add monthly API estimate|Προσθήκη εκτίμησης API ανά μήνα|Добави месечния разход за API
changeApi|Edit API assumptions|Αλλαγή εκτίμησης API|Промени допусканията за API
baseSpend|Other monthly costs (€)|Άλλες μηνιαίες δαπάνες (€)|Други месечни разходи (€)
netShort|Year one · net|Καθαρό όφελος έτους|Нетно за годината
rate|API cost per month|Κόστος API ανά μήνα|Разход за API на месец
sectors|Industries|Κλάδοι|Отрасли
work|Where does your team lose time?|Πού χάνει χρόνο η ομάδα σας;|Къде екипът ви губи време?
calculator|ROI calculator|Υπολογισμός απόδοσης|Калкулатор за ROI
plan|Plan your 30-minute demo|Σχεδιάστε ένα demo 30 λεπτών|Планирайте демо за 30 минути
seeApp|View the module|Δείτε την ενότητα|Вижте модула
illustrative|Example workflows for a pilot. Screens show the KYRONIQ product.|Ενδεικτικές ροές για πιλοτική εφαρμογή με εικόνες του KYRONIQ.|Примерни процеси за пилотен проект с екрани от KYRONIQ.
estimate|Estimate the time saved|Υπολογίστε το όφελος σε χρόνο|Изчислете спестеното време
measure|What to measure|Τι να μετρήσετε|Какво да измерите
tailor|Plan a demo|Ζητήστε demo|Планирайте демо
who0|Production|Παραγωγή|Производство
title0|Which plant missed its target?|Ποιο εργοστάσιο έμεινε πίσω;|Кой завод изостава от плана?
story0|Compare output across sites with ERP and Power BI data. Ask which lines fell short and take the report into the shift meeting.|Συγκρίνετε την παραγωγή ανά εργοστάσιο με στοιχεία από ERP και Power BI. Εντοπίστε τις γραμμές που έμειναν πίσω πριν από τη σύσκεψη βάρδιας.|Сравнете производството по обекти с данни от ERP и Power BI. Открийте изоставащите линии преди срещата на смяната.
metric0|Time to prepare a shift report|Χρόνος προετοιμασίας αναφοράς βάρδιας|Време за изготвяне на сменен отчет
who1|Finance|Οικονομικά|Финанси
title1|Can this invoice go to the ERP?|Είναι έτοιμο το τιμολόγιο για το ERP;|Готова ли е фактурата за ERP?
story1|Extract line items from a PDF. Check the total, send it to the right manager and record the approval before posting.|Εξαγάγετε τις γραμμές από το PDF. Ελέγξτε το ποσό, στείλτε το στον αρμόδιο και καταγράψτε την έγκριση πριν από την καταχώριση.|Извлечете редовете от PDF. Проверете сумата, изпратете я на отговорния ръководител и запишете одобрението преди осчетоводяване.
metric1|Minutes per invoice and entry errors|Λεπτά ανά τιμολόγιο και λάθη καταχώρισης|Минути за фактура и грешки при въвеждане
who2|HR|Ανθρώπινο δυναμικό|Човешки ресурси
title2|Who approves leave this week?|Ποιος εγκρίνει τις άδειες αυτή την εβδομάδα;|Кой одобрява отпуските тази седмица?
story2|Start a leave request in Teams. Follow the reporting line in Entra ID to the manager or their delegate and keep the decision on record.|Ξεκινήστε ένα αίτημα άδειας στο Teams. Το Entra ID δείχνει τον υπεύθυνο ή τον αναπληρωτή του. Η απόφαση καταγράφεται.|Заявете отпуск в Teams. Използвайте йерархията в Entra ID за одобрение от ръководителя или заместника му и запазете решението.
metric2|Time from request to decision|Χρόνος από το αίτημα έως την απόφαση|Време от заявката до решението
who3|Sales|Πωλήσεις|Продажби
title3|What did we promise this client?|Τι υποσχεθήκαμε στον πελάτη;|Какво обещахме на клиента?
story3|Pull the latest proposal, email thread and Teams discussion into a meeting brief. Each rep sees only the files they can already open.|Συγκεντρώστε την προσφορά, τα email και τη συζήτηση στο Teams πριν από τη συνάντηση. Κάθε πωλητής βλέπει μόνο τα αρχεία που ήδη δικαιούται.|Съберете последната оферта, имейли и разговори в Teams преди срещата. Всеки вижда само файловете, до които вече има достъп.
metric3|Preparation time per meeting|Χρόνος προετοιμασίας ανά συνάντηση|Подготовка за една среща
who4|IT support|Υποστήριξη IT|ИТ поддръжка
title4|Why is the night shift offline?|Γιατί δεν συνδέεται η νυχτερινή βάρδια;|Защо нощната смяна няма връзка?
story4|Start with a Zammad ticket. Compare account status with VPN events in FortiGate and let an administrator review the proposed fix.|Από ένα αίτημα στο Zammad, συγκρίνετε την κατάσταση λογαριασμού με συμβάντα VPN στο FortiGate. Ο διαχειριστής ελέγχει την προτεινόμενη ενέργεια.|От заявка в Zammad сравнете състоянието на акаунта със събитията за VPN във FortiGate. Администратор преглежда предложеното действие.
metric4|Time to diagnose a ticket|Χρόνος διάγνωσης ανά αίτημα|Време за диагностика на заявка
who5|Management|Διοίκηση|Ръководство
title5|What changed since last Monday?|Τι άλλαξε από την περασμένη Δευτέρα;|Какво се промени от миналия понеделник?
story5|Bring weekly sales and production indicators together from ERP and BI. Ask which regions drove the change before the board meeting.|Συγκεντρώστε εβδομαδιαίους δείκτες πωλήσεων και παραγωγής από ERP και BI. Εντοπίστε τις περιοχές με τις μεγαλύτερες μεταβολές πριν από το συμβούλιο.|Съберете седмичните показатели за продажби и производство от ERP и BI. Вижте кои региони стоят зад промяната преди заседанието.
metric5|Hours spent on weekly reporting|Ώρες για τις εβδομαδιαίες αναφορές|Часове за седмичните отчети
who6|Manufacturing|Βιομηχανία|Промишленост
title6|Which procedure applies on this line?|Ποια διαδικασία ισχύει για τη γραμμή;|Коя процедура важи за тази линия?
story6|Find the relevant maintenance instructions across technical documents. Give the shift supervisor a link to the source for review.|Εντοπίστε τις οδηγίες συντήρησης στα τεχνικά έγγραφα και δώστε στον υπεύθυνο βάρδιας σύνδεσμο προς το πρωτότυπο για έλεγχο.|Намерете указанията за поддръжка в техническите документи. Дайте на отговорника на смяната връзка към източника за проверка.
metric6|Time to locate the source document|Χρόνος εντοπισμού πρωτότυπου εγγράφου|Време за откриване на документа
who7|Professional services|Υπηρεσίες|Услуги
title7|Where is the signed scope of work?|Πού είναι η υπογεγραμμένη συμφωνία;|Къде е подписаното задание?
story7|Search proposals and project files across Microsoft 365. Prepare a client update from the documents your consultant can access.|Αναζητήστε προσφορές και αρχεία έργων στο Microsoft 365. Ετοιμάστε ενημέρωση πελάτη με τα έγγραφα στα οποία έχει πρόσβαση ο σύμβουλος.|Търсете в оферти и проектни файлове в Microsoft 365. Подгответе информация за клиента от документите, достъпни за консултанта.
metric7|Time to compile a client update|Χρόνος ενημέρωσης πελάτη|Време за подготовка на информацията
who8|Public sector|Δημόσιος τομέας|Публичен сектор
title8|Can we search records on our network?|Γίνεται αναζήτηση εντός του δικτύου;|Можем ли да търсим във вътрешния архив?
story8|Use a local model to search decisions and archives within existing permissions. Review the source document and the audit record together.|Χρησιμοποιήστε τοπικό μοντέλο για αναζήτηση αποφάσεων και αρχείων με τα ισχύοντα δικαιώματα. Ελέγξτε μαζί την πηγή και το ιστορικό.|Използвайте локален модел за търсене в решения и архиви със съществуващите права. Прегледайте източника и одитния запис заедно.
metric8|Time to find and verify a record|Χρόνος εύρεσης και ελέγχου απόφασης|Време за намиране и проверка на запис
who9|Multinational groups|Όμιλοι επιχειρήσεων|Международни групи
title9|Can each subsidiary set its own limits?|Έχει κάθε θυγατρική τα δικά της όρια;|Може ли всяко дружество да има свои лимити?
story9|Set access by company, choose which models teams may use and review usage centrally across the group.|Ορίστε πρόσβαση ανά εταιρεία και μοντέλα ανά ομάδα. Παρακολουθήστε τη χρήση κεντρικά για όλο τον όμιλο.|Задайте права по дружества и модели по екипи. Следете потреблението централизирано за цялата група.
metric9|Model spend by team|Δαπάνη μοντέλων ανά ομάδα|Разходи за модели по екипи
governance|Enterprise controls|Έλεγχος και πρόσβαση|Контрол за организации
rules|Your data. Your rules.|Δικά σας δεδομένα, δικοί σας κανόνες.|Вашите данни. Вашите правила.
testRule|Example policy check|Παράδειγμα ελέγχου πολιτικής|Примерна проверка на политика
trace0|Payroll|Μισθοδοσία|Заплати
trace1|Sales report|Πωλήσεις|Продажби
trace2|Unlock|Ξεκλείδωμα|Отключване
action0|Summarise payroll changes|Σύνοψη αλλαγών μισθοδοσίας|Обобщи промените в заплатите
action1|Show sales for all regions|Πωλήσεις όλων των περιοχών|Покажи продажбите за всички региони
action2|Unlock an employee account|Ξεκλείδωμα λογαριασμού εργαζομένου|Отключи акаунт на служител
identity|Identity and role|Ταυτότητα και ρόλος|Самоличност и роля
policy|Data policy|Πολιτική δεδομένων|Политика за данни
audit|Audit record|Ιστορικό ελέγχου|Одитен запис
actor0|HR manager · Entra ID|Υπεύθυνος HR · Entra ID|Ръководител ЧР · Entra ID
actor1|Regional sales lead · Entra ID|Περιφερειακός διευθυντής · Entra ID|Регионален мениджър · Entra ID
actor2|Helpdesk · Active Directory|Υποστήριξη · Active Directory|Поддръжка · Active Directory
check0|Personal data stays on a local model. Only permitted files are read.|Τοπικό μοντέλο για προσωπικά δεδομένα. Ανάγνωση μόνο επιτρεπόμενων αρχείων.|Личните данни остават в локален модел. Четат се само разрешените файлове.
check1|The ERP role covers one region. Records for other regions are excluded.|Ο ρόλος στο ERP καλύπτει μία περιοχή. Οι υπόλοιπες εξαιρούνται.|Ролята в ERP обхваща един регион. Данните от останалите са изключени.
check2|An administrator must confirm the change with MFA.|Απαιτείται επιβεβαίωση διαχειριστή με MFA.|Администратор трябва да потвърди промяната с MFA.
status0|Local only|Μόνο τοπικά|Само локално
status1|Access limited|Περιορισμένη πρόσβαση|Ограничен достъп
status2|Pending approval|Σε αναμονή έγκρισης|Очаква одобрение
record0|Request, source files and model logged|Καταγραφή αιτήματος, αρχείων και μοντέλου|Записани заявка, файлове и модел
record1|Read access · Regional results only|Ανάγνωση μόνο για τη συγκεκριμένη περιοχή|Четене само за разрешения регион
record2|Proposed unlock logged · No change yet|Καταγραφή πρότασης · Χωρίς αλλαγή|Записано предложение · Без промяна
compareBoth|Compare both deployments side by side|Συγκρίνετε τις δύο εγκαταστάσεις|Сравнете двата варианта
choice0|Avoid managing new servers|Χωρίς διαχείριση νέων διακομιστών|Без администриране на нови сървъри
choice1|Keep processing on our network|Επεξεργασία στο δίκτυό μας|Обработка в нашата мрежа
fit|Suggested starting point|Προτεινόμενη αφετηρία|Предложение за начало
base|Infrastructure|Υποδομή|Инфраструктура
infra0|An isolated environment managed by KYRONIQ|Απομονωμένο περιβάλλον με διαχείριση από την KYRONIQ|Изолирана среда, управлявана от KYRONIQ
infra1|Your physical server or VM, with an optional GPU for local models|Δικός σας διακομιστής ή VM, με προαιρετική GPU για τοπικά μοντέλα|Ваш сървър или VM с GPU по избор за локални модели
prepare|What you provide|Τι χρειάζεστε|Какво осигурявате
prep0|An administrator, Entra ID accounts and a secure connection to internal systems|Διαχειριστή, λογαριασμούς Entra ID και ασφαλή σύνδεση στα συστήματά σας|Администратор, акаунти в Entra ID и защитена връзка с вътрешните системи
prep1|Server capacity, directory access and connections to the selected systems|Πόρους διακομιστή, πρόσβαση στον κατάλογο και συνδέσεις στα επιλεγμένα συστήματα|Сървърен капацитет, достъп до директорията и връзки с избраните системи
operate|Operations|Λειτουργία|Експлоатация
ops0|The KYRONIQ team handles updates, monitoring and backups.|Η ομάδα της KYRONIQ αναλαμβάνει ενημερώσεις, παρακολούθηση και αντίγραφα ασφαλείας.|Екипът на KYRONIQ поема обновяването, наблюдението и архивите.
ops1|Run local models inside your network. Allow cloud models only by policy.|Εκτελέστε τοπικά μοντέλα στο δίκτυό σας. Επιτρέψτε cloud μόνο με ρητή πολιτική.|Използвайте локални модели в мрежата си. Разрешавайте облачни модели само по политика.
common|Both options support roles, human approvals and audit records.|Και οι δύο επιλογές υποστηρίζουν ρόλους, εγκρίσεις από ανθρώπους και ιστορικό ελέγχου.|И двата варианта поддържат роли, одобрение от човек и одитни записи.
usePlan|Use in my demo|Επιλογή για το demo|Избери за демото
modelHead|Which requests need a paid model?|Πότε χρειάζεται μοντέλο με χρέωση;|Кога е нужен платен модел?
modelText|Set a monthly budget and choose an order for approved models. If one is unavailable, the next permitted model can take over.|Ορίστε μηνιαίο προϋπολογισμό και σειρά μοντέλων. Αν ένα μοντέλο δεν είναι διαθέσιμο, αναλαμβάνει το επόμενο επιτρεπόμενο.|Изберете месечен бюджет и ред на разрешените модели. Ако един отпадне, следващият може да поеме заявката.
mode0|Free first|Δωρεάν πρώτα|Първо безплатен
mode1|Paid cloud|Cloud με χρέωση|Платен облак
catalogue|Explore Model Center|Δείτε το Model Center|Разгледайте Model Center
simulation|API cost simulation|Προσομοίωση κόστους API|Симулация на разходите за API
vendor|Paid provider|Πάροχος με χρέωση|Платен доставчик
modelName|Model name (optional)|Όνομα μοντέλου (προαιρετικό)|Име на модел (по избор)
apiNote|Illustrative rates per 1,000 requests. Actual provider charges vary with tokens and models. Excludes hardware, energy and platform fees.|Ενδεικτικές χρεώσεις ανά 1.000 αιτήματα. Το κόστος εξαρτάται από τα token και τα μοντέλα. Δεν περιλαμβάνει υλικό, ενέργεια ή πλατφόρμα.|Примерна цена за 1 000 заявки. Разходите зависят от токените и моделите. Без хардуер, енергия и такси за платформата.
calls|Requests / month|Αιτήματα / μήνα|Заявки / месец
unit|€ / 1,000 requests|€ / 1.000 αιτήματα|€ / 1 000 заявки
fallback|Paid fallback (%)|Εφεδρικό με χρέωση (%)|Платен резервен модел (%)
budget|Budget / month (€)|Μηνιαίο όριο (€)|Месечен бюджет (€)
paid|paid requests|αιτήματα με χρέωση|платени заявки
over|Over budget|Υπέρβαση ορίου|Над бюджета
within|Within budget|Εντός ορίου|В рамките на бюджета
offline|No paid API calls. Local infrastructure still has a cost.|Χωρίς χρεώσεις API. Η τοπική υποδομή έχει κόστος.|Без платени API заявки. Локалната инфраструктура има разходи.
pilot|What would one workflow save?|Τι κερδίζετε από μία ροή εργασίας;|Какво спестява един процес?
restore|Reset example|Αρχικές τιμές|Нулирай примера
terms|Try your own numbers. These sample costs are assumptions, not a KYRONIQ quote. Time saved represents capacity your team could reuse.|Δοκιμάστε δικές σας τιμές. Τα ποσά είναι υποθετικά και δεν αποτελούν προσφορά της KYRONIQ. Η ομάδα μπορεί να αξιοποιήσει τον χρόνο σε άλλες εργασίες.|Въведете ваши стойности. Примерните суми са допускания, а не оферта от KYRONIQ. Освободеното време може да се използва за други задачи.
volume|Tasks per month|Εργασίες ανά μήνα|Задачи месечно
saved|Minutes saved per task|Λεπτά ανά εργασία που κερδίζετε|Спестени минути на задача
hour|Hourly labor cost (€)|Ωριαίο κόστος εργασίας (€)|Разход за час труд (€)
running|All monthly costs (€)|Σύνολο μηνιαίων δαπανών (€)|Общо месечни разходи (€)
setup|One-time setup (€)|Εφάπαξ εγκατάσταση (€)|Еднократна настройка (€)
method|How we calculate it|Πώς γίνεται ο υπολογισμός|Как изчисляваме
formula|Monthly tasks × minutes saved ÷ 60 × 12 gives hours freed in year one. Multiply by hourly cost for their value. Subtract setup and 12 months of operating costs, including licenses, infrastructure and AI usage. ROI divides that net value by total cost. Payback assumes constant monthly use.|Εργασίες ανά μήνα × λεπτά ανά εργασία ÷ 60 × 12 δίνουν τις ετήσιες ώρες που κερδίζετε. Πολλαπλασιάζουμε με το ωριαίο κόστος και αφαιρούμε την εγκατάσταση και 12 μήνες λειτουργίας, μαζί με άδειες, υποδομή και AI. Η απόδοση ισούται με καθαρό όφελος διά συνολικό κόστος. Η απόσβεση υποθέτει σταθερή χρήση.|Задачи на месец × спестени минути ÷ 60 × 12 дава спестените часове за година. Умножаваме по цената на труда и изваждаме настройката и 12 месеца разходи за лицензи, инфраструктура и AI. ROI е нетната стойност, разделена на всички разходи. Срокът приема постоянна употреба.
net|Estimated net value in year one|Εκτιμώμενο καθαρό όφελος πρώτου έτους|Очаквана нетна стойност за година
gross|Value of time freed|Αξία χρόνου|Стойност на времето
cost|First-year cost|Κόστος πρώτου έτους|Разход за първата година
capacity|Hours freed / year|Ώρες ανά έτος|Спестени часове годишно
payback|Payback (months)|Απόσβεση (μήνες)|Изплащане (месеци)
never|No payback|Δεν καλύπτεται|Няма
invalid|Use a number within the range shown for each field.|Συμπληρώστε κάθε πεδίο με αριθμό εντός ορίων.|Въведете число в указания диапазон за всяко поле.
discuss|Bring this estimate to a demo|Συζήτηση εκτίμησης στο demo|Обсъдете оценката на демо
companyTitle|The team behind KYRONIQ|Η ομάδα πίσω από το KYRONIQ|Екипът зад KYRONIQ
meet|About dnnZONE|Σχετικά με την dnnZONE|За dnnZONE
companyBody|Based in Greece, dnnZONE has built business software since 2013. The same team develops, deploys and supports KYRONIQ in Greek and English.|Η dnnZONE αναπτύσσει επιχειρηματικό λογισμικό στην Ελλάδα από το 2013. Η ίδια ομάδα αναπτύσσει, εγκαθιστά και υποστηρίζει το KYRONIQ στα ελληνικά και τα αγγλικά.|Базираната в Гърция dnnZONE разработва бизнес софтуер от 2013 г. Същият екип внедрява и поддържа KYRONIQ на гръцки и английски.
companyBody2|Start with one team. Agree on a measure, run a pilot and compare the results with your current process before expanding.|Ξεκινήστε με μία ομάδα. Συμφωνήστε τι θα μετρήσετε και συγκρίνετε το πιλοτικό αποτέλεσμα με τη σημερινή διαδικασία πριν επεκταθείτε.|Започнете с един екип. Изберете показател и сравнете пилотния резултат с текущия процес преди разширяване.
invite|Choose one real task. We’ll shape a brief you can take to the KYRONIQ team.|Επιλέξτε μια εργασία και ετοιμάστε μια σύντομη περιγραφή για την ομάδα της KYRONIQ.|Изберете конкретна задача и подгответе кратко описание за екипа на KYRONIQ.
department|Department or industry|Τμήμα ή κλάδος|Отдел или отрасъл
wherePlan|Deployment preference|Προτίμηση εγκατάστασης|Предпочитано внедряване
both|Compare both options|Σύγκριση επιλογών|Сравнение на двата варианта
systems|Systems you use|Συστήματα που χρησιμοποιείτε|Вашите системи
goal|What would you like to see?|Τι θέλετε να δείτε;|Какво искате да видите?
include|Include my ROI estimate in the brief|Προσθήκη εκτίμησης απόδοσης|Добави оценката за ROI
wish|Preferred demo time|Προτιμώμενη ώρα επίδειξης|Предпочитан час за демо
optionalTime|Optional|Προαιρετικό|По желание
timeNote|For your brief only. No time is reserved.|Μόνο για την περιγραφή σας. Δεν γίνεται κράτηση.|Само за описанието ви. Часът не е резервиран.
dayWheel|Preferred date|Προτιμώμενη ημερομηνία|Предпочитана дата
hourWheel|Hour|Ώρα|Час
minWheel|Minutes|Λεπτά|Минути
clearTime|Clear|Εκκαθάριση|Изчисти
useTime|Use this time|Επιλογή ώρας|Избери часа
agenda|Suggested agenda · 30 min|Πρόγραμμα επίδειξης · 30 λεπτά|Предложена програма · 30 мин
first|Map the request and its data sources|Χαρτογράφηση αιτήματος και πηγών|Заявка и източници на данни
then|Walk through the workflow|Επίδειξη της ροής|Демонстрация на процеса
last|Review permissions, cost and deployment|Δικαιώματα, κόστος και εγκατάσταση|Права, разходи и внедряване
copy|Copy brief|Αντιγραφή|Копиране
save|Save brief (.txt)|Αποθήκευση (.txt)|Запиши (.txt)
copied|Brief copied|Η περιγραφή αντιγράφηκε|Копирано
blocked|Use Save brief to keep a copy.|Χρησιμοποιήστε την αποθήκευση για αντίγραφο.|Запазете копие чрез бутона за запис.
noSend|This plan stays on your device. Copy it to paste into the official form. Nothing is sent automatically.|Το σχέδιο μένει στη συσκευή σας. Αντιγράψτε το για επικόλληση στην επίσημη φόρμα. Δεν αποστέλλεται τίποτα αυτόματα.|Планът остава на устройството ви. Копирайте го в официалния формуляр. Нищо не се изпраща автоматично.
request|Continue to KYRONIQ’s demo form|Επίσημη φόρμα για demo|Към формуляра на KYRONIQ
followup|Opens kyroniq.ai in a new tab. After you submit the form, the team calls within one business day to arrange a time.|Ανοίγει το kyroniq.ai σε νέα καρτέλα. Μετά την υποβολή η ομάδα καλεί εντός μίας εργάσιμης ημέρας για το ραντεβού.|Отваря kyroniq.ai в нов раздел. След подаване екипът се обажда до един работен ден, за да уговорите час.
`.trim().split('\n').map(row=>{const [key,...values]=row.trim().split('|');return [key,values]}))
