'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';

type Card = { h: string; items: string[] };
type Data = { h: string; lead: string; cards: Card[] };

const DATA: Record<string, Data> = {
  en: {
    h: 'Why a fleet, not one model',
    lead: 'Separation is a safety and quality decision, not an accident of history.',
    cards: [
      { h: 'Right tool, right job', items: ['Fast 4B models detect; deep models reason', 'Command models are platform-aware (AWS / GCP / Azure / on-prem)', 'Source-code models are kept separate from sysadmin models', 'Each model is tuned for one job — and good at it'] },
      { h: 'The right model for each role', items: ['The ITDR officer is our own trained model, running on our GPU in AWS', 'Other roles use the best models via API, with a fallback model for every role', 'Doctrine search (embedder and reranker) runs on our own machine in AWS', 'Data sent to model providers is limited to what the task needs; secrets are masked by the agent'] },
      { h: 'Separation is safety', items: ['Sysadmin models generate shell commands only', 'Source-code changes go through a separate generator + reviewer', 'An officer reviews every command before it runs', 'Doctrine retrieval is its own embedding model'] },
      { h: 'A dedicated check on high risk', items: ['The validator reviews the riskiest changes', 'Consulted only at MEDIUM / HIGH risk — never on every change', 'A second, independent opinion before anything irreversible', 'You keep the final word'] },
    ],
  },
  ru: {
    h: 'Почему парк, а не одна модель',
    lead: 'Разделение — это решение про безопасность и качество, а не случайность истории.',
    cards: [
      { h: 'Каждой задаче — своя модель', items: ['Быстрые 4B детектят; глубокие модели рассуждают', 'Командные модели знают платформу (AWS / GCP / Azure / on-prem)', 'Модели исходного кода отделены от сисадминских', 'Каждая модель заточена под одну задачу — и хороша в ней'] },
      { h: 'Под каждую роль — своя модель', items: ['ITDR-офицер — наша собственная обученная модель на нашем GPU в AWS', 'Остальные роли — лучшие модели по API, у каждой роли есть запасная модель', 'Поиск по доктрине (embedder и reranker) работает на нашей машине в AWS', 'Модели получают только то, что нужно для задачи; секреты агент маскирует'] },
      { h: 'Разделение = безопасность', items: ['Сисадминские модели генерируют только shell-команды', 'Изменения кода идут через отдельный генератор + ревьюер', 'Офицер проверяет каждую команду до исполнения', 'Поиск по доктрине — это своя embedding-модель'] },
      { h: 'Отдельная проверка на риске', items: ['Валидатор проверяет самые рискованные изменения', 'Подключается только на MEDIUM / HIGH риске — не на каждом', 'Второе независимое мнение перед необратимым', 'Последнее слово остаётся за вами'] },
    ],
  },
  zh: {
    h: '為何是艦隊，而非單一模型',
    lead: '分離是一項關於安全與品質的決策，而非歷史的偶然。',
    cards: [
      { h: '專事專模', items: ['輕量 4B 模型負責偵測；深度模型負責推理', '指令模型貼合平台（AWS / GCP / Azure / 地端）', '原始碼模型與系統管理模型分離', '每個模型只專注一件事——並做到極致'] },
      { h: '每個角色配最合適的模型', items: ['ITDR 安全官是我們自行訓練的模型，運行於我們在 AWS 的 GPU 上', '其餘角色透過 API 使用最佳模型，每個角色都有備援模型', '知識庫檢索（嵌入與重排序）運行於我們在 AWS 的自有機器上', '傳送給模型供應商的資料僅限於任務所需；機密由代理遮蔽'] },
      { h: '分離即安全', items: ['系統管理模型僅生成 shell 指令', '程式碼變更經由獨立的生成器 + 審查器', '安全官在每條指令執行前進行審查', '知識庫檢索使用專屬嵌入模型'] },
      { h: '高風險時的專屬把關', items: ['驗證模型審查風險最高的變更', '僅在 MEDIUM / HIGH 風險時引入——而非每次', '在任何不可逆操作前提供第二個獨立意見', '最終決定權始終屬於您'] },
    ],
  },
  fr: {
    h: 'Pourquoi une flotte, pas un seul modèle',
    lead: "La séparation est une décision de sécurité et de qualité, pas un accident de l'histoire.",
    cards: [
      { h: 'Le bon outil pour la bonne tâche', items: ['Des modèles 4B rapides détectent ; des modèles profonds raisonnent', 'Les modèles de commandes connaissent la plateforme (AWS / GCP / Azure / on-prem)', 'Les modèles de code source sont séparés des modèles sysadmin', 'Chaque modèle est ajusté pour une tâche — et y excelle'] },
      { h: 'Le bon modèle pour chaque rôle', items: ['L\'officer ITDR est notre propre modèle entraîné, sur notre GPU dans AWS', 'Les autres rôles utilisent les meilleurs modèles via API, avec un modèle de secours pour chaque rôle', 'La recherche de doctrine (embedder et reranker) tourne sur notre propre machine dans AWS', 'Les données envoyées aux fournisseurs de modèles se limitent à ce que la tâche exige ; les secrets sont masqués par l\'agent'] },
      { h: 'La séparation, c\'est la sécurité', items: ['Les modèles sysadmin génèrent uniquement des commandes shell', 'Les changements de code source passent par un générateur + réviseur distinct', 'Un officer vérifie chaque commande avant exécution', 'La récupération de la doctrine a son propre modèle d\'embedding'] },
      { h: 'Un contrôle dédié sur les risques élevés', items: ['Le validateur examine les changements les plus risqués', 'Consulté uniquement en risque MEDIUM / HIGH — jamais à chaque changement', 'Un second avis indépendant avant tout ce qui est irréversible', 'Vous gardez le dernier mot'] },
    ],
  },
  de: {
    h: 'Warum eine Flotte, kein Einzelmodell',
    lead: 'Trennung ist eine Sicherheits- und Qualitätsentscheidung, kein Zufall der Geschichte.',
    cards: [
      { h: 'Das richtige Werkzeug für die richtige Aufgabe', items: ['Schnelle 4B-Modelle erkennen; tiefe Modelle schlussfolgern', 'Befehlsmodelle sind plattformbewusst (AWS / GCP / Azure / On-Prem)', 'Quellcode-Modelle sind von Sysadmin-Modellen getrennt', 'Jedes Modell ist auf eine Aufgabe abgestimmt — und darin gut'] },
      { h: 'Das passende Modell für jede Rolle', items: ['Der ITDR-Officer ist unser eigenes trainiertes Modell auf unserer GPU in AWS', 'Die übrigen Rollen nutzen die besten Modelle per API, mit einem Ersatzmodell für jede Rolle', 'Die Doktrin-Suche (Embedder und Reranker) läuft auf unserer eigenen Maschine in AWS', 'An Modellanbieter gehen nur die Daten, die die Aufgabe braucht; Secrets maskiert der Agent'] },
      { h: 'Trennung ist Sicherheit', items: ['Sysadmin-Modelle generieren ausschließlich Shell-Befehle', 'Quellcode-Änderungen laufen über einen separaten Generator + Reviewer', 'Ein Officer prüft jeden Befehl vor der Ausführung', 'Die Doktrin-Suche hat ihr eigenes Embedding-Modell'] },
      { h: 'Eine dedizierte Prüfung bei hohem Risiko', items: ['Der Validator prüft die riskantesten Änderungen', 'Nur bei MEDIUM- / HIGH-Risiko hinzugezogen — nie bei jeder Änderung', 'Eine zweite, unabhängige Meinung vor allem Irreversiblen', 'Sie behalten das letzte Wort'] },
    ],
  },
  es: {
    h: 'Por qué una flota, no un solo modelo',
    lead: 'La separación es una decisión de seguridad y calidad, no un accidente de la historia.',
    cards: [
      { h: 'La herramienta adecuada para cada tarea', items: ['Los modelos 4B rápidos detectan; los modelos profundos razonan', 'Los modelos de comandos conocen la plataforma (AWS / GCP / Azure / on-prem)', 'Los modelos de código fuente están separados de los modelos sysadmin', 'Cada modelo está ajustado para una tarea — y es bueno en ella'] },
      { h: 'El modelo adecuado para cada rol', items: ['El officer ITDR es nuestro propio modelo entrenado, en nuestra GPU en AWS', 'Los demás roles usan los mejores modelos vía API, con un modelo de respaldo para cada rol', 'La búsqueda de doctrina (embedder y reranker) corre en nuestra propia máquina en AWS', 'Los datos enviados a los proveedores de modelos se limitan a lo que la tarea necesita; el agente enmascara los secretos'] },
      { h: 'La separación es seguridad', items: ['Los modelos sysadmin solo generan comandos shell', 'Los cambios de código fuente pasan por un generador + revisor independiente', 'Un officer revisa cada comando antes de ejecutarlo', 'La recuperación de doctrina tiene su propio modelo de embedding'] },
      { h: 'Una verificación dedicada en alto riesgo', items: ['El validador revisa los cambios más riesgosos', 'Se consulta solo en riesgo MEDIUM / HIGH — nunca en cada cambio', 'Una segunda opinión independiente antes de cualquier acción irreversible', 'Usted conserva la última palabra'] },
    ],
  },
  it: {
    h: 'Perché una flotta, non un solo modello',
    lead: 'La separazione è una decisione di sicurezza e qualità, non un caso della storia.',
    cards: [
      { h: 'Lo strumento giusto per il compito giusto', items: ['I modelli 4B veloci rilevano; i modelli profondi ragionano', 'I modelli di comando conoscono la piattaforma (AWS / GCP / Azure / on-prem)', 'I modelli di codice sorgente sono separati dai modelli sysadmin', 'Ogni modello è ottimizzato per un compito — ed è bravo in quello'] },
      { h: 'Il modello giusto per ogni ruolo', items: ['L\'officer ITDR è il nostro modello addestrato, sulla nostra GPU in AWS', 'Gli altri ruoli usano i migliori modelli via API, con un modello di riserva per ogni ruolo', 'La ricerca nella dottrina (embedder e reranker) gira sulla nostra macchina in AWS', 'I dati inviati ai fornitori dei modelli sono limitati a ciò che serve al compito; i segreti sono mascherati dall\'agente'] },
      { h: 'La separazione è sicurezza', items: ['I modelli sysadmin generano solo comandi shell', 'Le modifiche al codice sorgente passano da un generatore + revisore separato', 'Un officer verifica ogni comando prima dell\'esecuzione', 'Il recupero della dottrina ha un proprio modello di embedding'] },
      { h: 'Un controllo dedicato sui rischi elevati', items: ['Il validatore esamina le modifiche più rischiose', 'Consultato solo su rischio MEDIUM / HIGH — mai su ogni modifica', 'Un secondo parere indipendente prima di qualsiasi azione irreversibile', 'L\'ultima parola resta a voi'] },
    ],
  },
  ja: {
    h: 'なぜ艦隊なのか、単一モデルではなく',
    lead: '分離は安全性と品質のための決定であり、歴史の偶然ではありません。',
    cards: [
      { h: '適材適所', items: ['高速な4Bモデルが検知し、深いモデルが推論する', 'コマンドモデルはプラットフォームを理解する（AWS / GCP / Azure / オンプレミス）', 'ソースコードモデルはシステム管理モデルと分離されている', '各モデルは一つの任務に特化し、それを高い精度でこなす'] },
      { h: 'ロールごとに最適なモデル', items: ['ITDRオフィサーは当社訓練の独自モデルで、AWS上の当社GPUで稼働', 'その他のロールはAPI経由の最良モデルを使用し、各ロールにバックアップ用モデルを用意', 'ドクトリン検索（埋め込みとリランカー）はAWS上の当社マシンで稼働', 'モデル提供元に送るデータはタスクに必要なものに限定され、シークレットはエージェントがマスクします'] },
      { h: '分離が安全性である', items: ['システム管理モデルはシェルコマンドのみを生成', 'ソースコードの変更は専用の生成モデル＋レビューモデルを経由', 'すべてのコマンドは実行前にオフィサーが確認', 'ドクトリン検索は専用の埋め込みモデルが担う'] },
      { h: '高リスク時の専用チェック', items: ['バリデーターが最もリスクの高い変更を確認', 'MEDIUM / HIGH リスクの場合のみ参照——毎回ではない', '不可逆な操作の前に第二の独立した見解を提供', '最終判断は常にお客様に委ねられる'] },
    ],
  },
  uk: {
    h: 'Чому флот, а не одна модель',
    lead: 'Розділення — це рішення про безпеку та якість, а не випадковість історії.',
    cards: [
      { h: 'Кожному завданню — свою модель', items: ['Швидкі 4B моделі виявляють; глибокі моделі міркують', 'Командні моделі знають платформу (AWS / GCP / Azure / on-prem)', 'Моделі вихідного коду відокремлені від моделей sysadmin', 'Кожна модель заточена під одне завдання — і добре з ним справляється'] },
      { h: 'Під кожну роль — своя модель', items: ['ITDR-офіцер — наша власна навчена модель на нашому GPU в AWS', 'Решта ролей — найкращі моделі через API, у кожної ролі є запасна модель', 'Пошук за доктриною (embedder і reranker) працює на нашій машині в AWS', 'Постачальникам моделей передається лише те, що потрібно для завдання; секрети агент маскує'] },
      { h: 'Розділення = безпека', items: ['Моделі sysadmin генерують лише shell-команди', 'Зміни коду проходять через окремий генератор + рев\'юер', 'Офіцер перевіряє кожну команду до виконання', 'Пошук за доктриною має власну embedding-модель'] },
      { h: 'Окрема перевірка на високому ризику', items: ['Валідатор перевіряє найризикованіші зміни', 'Підключається лише при MEDIUM / HIGH ризику — не на кожній зміні', 'Друга незалежна думка перед будь-якою незворотною дією', 'Останнє слово залишається за вами'] },
    ],
  },
  sr: {
    h: 'Зашто флота, а не један модел',
    lead: 'Раздвајање је одлука о безбедности и квалитету, а не случајност историје.',
    cards: [
      { h: 'Прави алат за прави посао', items: ['Брзи 4B модели детектују; дубоки модели закључују', 'Командни модели познају платформу (AWS / GCP / Azure / on-prem)', 'Модели изворног кода одвојени су од sysadmin модела', 'Сваки модел је прилагођен једном задатку — и добар је у томе'] },
      { h: 'Прави модел за сваку улогу', items: ['ITDR официр је наш сопствени обучени модел на нашем GPU у AWS-у', 'Остале улоге користе најбоље моделе преко API-ја, са резервним моделом за сваку улогу', 'Претрага доктрине (embedder и reranker) ради на нашој машини у AWS-у', 'Провајдерима модела шаљу се само подаци потребни за задатак; тајне агент маскира'] },
      { h: 'Раздвајање је безбедност', items: ['Sysadmin модели генеришу само shell команде', 'Промене изворног кода пролазе кроз посебан генератор + рецензента', 'Официр проверава сваку команду пре извршења', 'Претрага доктрине има сопствени embedding модел'] },
      { h: 'Посебна провера код високог ризика', items: ['Валидатор прегледа најризичније промене', 'Консултује се само код MEDIUM / HIGH ризика — не код сваке промене', 'Друго, независно мишљење пре сваке неповратне радње', 'Последња реч остаје вама'] },
    ],
  },
  pt: {
    h: 'Por que uma frota, não um único modelo',
    lead: 'A separação é uma decisão de segurança e qualidade, não um acidente da história.',
    cards: [
      { h: 'A ferramenta certa para a tarefa certa', items: ['Modelos 4B rápidos detectam; modelos profundos raciocinam', 'Modelos de comando conhecem a plataforma (AWS / GCP / Azure / on-prem)', 'Modelos de código-fonte ficam separados dos modelos sysadmin', 'Cada modelo é ajustado para uma tarefa — e é bom nela'] },
      { h: 'O modelo certo para cada papel', items: ['O officer ITDR é o nosso próprio modelo treinado, na nossa GPU na AWS', 'Os demais papéis usam os melhores modelos via API, com um modelo de reserva para cada papel', 'A busca de doutrina (embedder e reranker) roda na nossa própria máquina na AWS', 'Os dados enviados aos provedores de modelos se limitam ao que a tarefa precisa; o agente mascara os segredos'] },
      { h: 'Separação é segurança', items: ['Os modelos sysadmin geram apenas comandos shell', 'Mudanças de código-fonte passam por um gerador + revisor separado', 'Um officer revisa cada comando antes da execução', 'A busca de doutrina tem seu próprio modelo de embedding'] },
      { h: 'Uma verificação dedicada em alto risco', items: ['O validador revisa as mudanças mais arriscadas', 'Consultado apenas em risco MEDIUM / HIGH — nunca em toda mudança', 'Uma segunda opinião independente antes de qualquer ação irreversível', 'A última palavra é sempre sua'] },
    ],
  },
  hi: {
    h: 'एक मॉडल क्यों नहीं, बेड़ा क्यों',
    lead: 'यह अलगाव सुरक्षा और गुणवत्ता का निर्णय है, इतिहास की कोई दुर्घटना नहीं।',
    cards: [
      { h: 'सही काम के लिए सही उपकरण', items: ['तेज़ 4B मॉडल डिटेक्ट करते हैं; गहरे मॉडल तर्क करते हैं', 'कमांड मॉडल प्लेटफ़ॉर्म को समझते हैं (AWS / GCP / Azure / ऑन-प्रेम)', 'सोर्स-कोड मॉडल sysadmin मॉडलों से अलग रखे जाते हैं', 'हर मॉडल एक काम के लिए ट्यून किया गया है — और उसमें माहिर है'] },
      { h: 'हर भूमिका के लिए सही मॉडल', items: ['ITDR ऑफ़िसर हमारा अपना प्रशिक्षित मॉडल है, जो AWS में हमारे GPU पर चलता है', 'बाकी भूमिकाएँ API के ज़रिए सर्वश्रेष्ठ मॉडल इस्तेमाल करती हैं, हर भूमिका के लिए बैकअप मॉडल के साथ', 'सिद्धांत (doctrine) की खोज (एम्बेडर और रीरैंकर) AWS में हमारी अपनी मशीन पर चलती है', 'मॉडल प्रदाताओं को केवल वही डेटा भेजा जाता है जो काम के लिए ज़रूरी है; सीक्रेट्स को एजेंट मास्क करता है'] },
      { h: 'अलगाव ही सुरक्षा है', items: ['Sysadmin मॉडल केवल शेल कमांड जनरेट करते हैं', 'सोर्स-कोड बदलाव एक अलग जनरेटर + रिव्यूअर से होकर गुजरते हैं', 'हर कमांड चलाने से पहले एक ऑफ़िसर उसकी समीक्षा करता है', 'सिद्धांत (doctrine) की खोज का अपना अलग एम्बेडिंग मॉडल है'] },
      { h: 'उच्च जोखिम पर एक समर्पित जांच', items: ['वैलिडेटर सबसे जोखिम भरे बदलावों की समीक्षा करता है', 'केवल MEDIUM / HIGH जोखिम पर परामर्श किया जाता है — हर बदलाव पर नहीं', 'किसी भी अपरिवर्तनीय कार्रवाई से पहले एक दूसरी, स्वतंत्र राय', 'अंतिम निर्णय हमेशा आपके पास रहता है'] },
    ],
  },
  tr: {
    h: 'Neden tek model değil, filo',
    lead: 'Ayrım, tarihin bir tesadüfü değil; bir güvenlik ve kalite kararıdır.',
    cards: [
      { h: 'Doğru iş için doğru araç', items: ["Hızlı 4B modeller tespit eder; derin modeller akıl yürütür", 'Komut modelleri platformu tanır (AWS / GCP / Azure / on-prem)', 'Kaynak kodu modelleri sysadmin modellerinden ayrı tutulur', 'Her model tek bir iş için ayarlanmıştır — ve o işte iyidir'] },
      { h: 'Her rol için doğru model', items: ['ITDR subayı, AWS\'deki GPU\'muzda çalışan kendi eğittiğimiz modeldir', 'Diğer roller API üzerinden en iyi modelleri kullanır; her rolün bir yedek modeli vardır', 'Doktrin araması (embedding ve reranker) AWS\'deki kendi makinemizde çalışır', 'Model sağlayıcılarına yalnızca görevin ihtiyaç duyduğu veri gönderilir; sırları ajan maskeler'] },
      { h: 'Ayrım, güvenliktir', items: ['Sysadmin modelleri yalnızca shell komutları üretir', 'Kaynak kodu değişiklikleri ayrı bir üretici + inceleyiciden geçer', 'Her komut çalıştırılmadan önce bir subay tarafından incelenir', 'Doktrin erişimi kendi gömme (embedding) modeline sahiptir'] },
      { h: 'Yüksek riskte özel bir kontrol', items: ['Doğrulayıcı en riskli değişiklikleri inceler', 'Yalnızca MEDIUM / HIGH riskte danışılır — her değişiklikte değil', 'Geri alınamaz herhangi bir işlemden önce ikinci, bağımsız bir görüş', 'Son söz her zaman sizindir'] },
    ],
  },
  ar: {
    h: 'لماذا أسطول لا نموذج واحد',
    lead: 'الفصل قرار متعلق بالأمان والجودة، وليس مصادفة تاريخية.',
    cards: [
      { h: 'الأداة الصحيحة للمهمة الصحيحة', items: ['نماذج 4B السريعة تكتشف؛ النماذج العميقة تستدلّ', 'نماذج الأوامر تراعي المنصة (AWS / GCP / Azure / on-prem)', 'نماذج الشيفرة المصدرية منفصلة عن نماذج إدارة النظام', 'كل نموذج مضبوط لمهمة واحدة — وبارع فيها'] },
      { h: 'النموذج المناسب لكل دور', items: ['ضابط ITDR هو نموذجنا الخاص المدرَّب، ويعمل على وحدة GPU لدينا في AWS', 'بقية الأدوار تستخدم أفضل النماذج عبر API، مع نموذج احتياطي لكل دور', 'البحث في العقيدة (التضمين وإعادة الترتيب) يعمل على جهازنا الخاص في AWS', 'البيانات المرسلة إلى مزوّدي النماذج تقتصر على ما تحتاجه المهمة؛ والوكيل يخفي الأسرار'] },
      { h: 'الفصل هو الأمان', items: ['نماذج إدارة النظام تولّد أوامر shell فقط', 'تغييرات الشيفرة المصدرية تمر عبر مولّد ومراجِع منفصلين', 'يراجع الضابط كل أمر قبل تنفيذه', 'استرجاع العقيدة له نموذج تضمين خاص به'] },
      { h: 'فحص مخصص عند الخطر المرتفع', items: ['يراجع المدقق التغييرات الأكثر خطورة', 'يُستشار فقط عند خطر MEDIUM / HIGH — وليس عند كل تغيير', 'رأي ثانٍ ومستقل قبل أي إجراء لا رجعة فيه', 'تحتفظون دومًا بالكلمة الأخيرة'] },
    ],
  },
  el: {
    h: 'Γιατί στόλος, όχι ένα μοντέλο',
    lead: 'Ο διαχωρισμός είναι απόφαση ασφάλειας και ποιότητας, όχι τυχαίο ιστορικό γεγονός.',
    cards: [
      { h: 'Το σωστό εργαλείο για τη σωστή δουλειά', items: ['Τα γρήγορα μοντέλα 4B εντοπίζουν· τα βαθιά μοντέλα συλλογίζονται', 'Τα μοντέλα εντολών γνωρίζουν την πλατφόρμα (AWS / GCP / Azure / on-prem)', 'Τα μοντέλα πηγαίου κώδικα διαχωρίζονται από τα μοντέλα sysadmin', 'Κάθε μοντέλο είναι συντονισμένο για μία δουλειά — και είναι καλό σε αυτήν'] },
      { h: 'Το σωστό μοντέλο για κάθε ρόλο', items: ['Ο αξιωματικός ITDR είναι το δικό μας εκπαιδευμένο μοντέλο, στη GPU μας στο AWS', 'Οι υπόλοιποι ρόλοι χρησιμοποιούν τα καλύτερα μοντέλα μέσω API, με εφεδρικό μοντέλο για κάθε ρόλο', 'Η αναζήτηση δόγματος (embedder και reranker) τρέχει στο δικό μας μηχάνημα στο AWS', 'Στους παρόχους μοντέλων στέλνονται μόνο όσα χρειάζεται η εργασία· τα μυστικά τα καλύπτει ο πράκτορας'] },
      { h: 'Ο διαχωρισμός είναι ασφάλεια', items: ['Τα μοντέλα sysadmin παράγουν μόνο εντολές shell', 'Οι αλλαγές πηγαίου κώδικα περνούν από ξεχωριστό generator + reviewer', 'Ένας αξιωματικός ελέγχει κάθε εντολή πριν την εκτέλεση', 'Η ανάκτηση δόγματος έχει το δικό της μοντέλο ενσωμάτωσης'] },
      { h: 'Ένας αποκλειστικός έλεγχος σε υψηλό κίνδυνο', items: ['Ο επικυρωτής εξετάζει τις πιο ριψοκίνδυνες αλλαγές', 'Συμβουλεύεται μόνο σε κίνδυνο MEDIUM / HIGH — ποτέ σε κάθε αλλαγή', 'Μια δεύτερη, ανεξάρτητη γνώμη πριν από οτιδήποτε μη αναστρέψιμο', 'Η τελική απόφαση παραμένει πάντα δική σας'] },
    ],
  },
};

export default function AiModelsWhyFleet() {
  const { locale } = useLocale();
  const d = DATA[locale] ?? DATA.en;

  return (
    <section className="border-b border-white/5 py-16">
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">{d.h}</h2>
        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-white/80">{d.lead}</p>

        <div className="grid gap-4 md:grid-cols-2">
          {d.cards.map((c) => (
            <div key={c.h} className="rounded-2xl border border-cyan-500/25 bg-gradient-to-b from-cyan-900/15 to-gray-900/30 p-6">
              <h3 className="mb-3 text-lg font-bold text-white">{c.h}</h3>
              <ul className="space-y-2">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-2 text-sm text-white/75">
                    <span className="mt-0.5 text-cyan-400">▸</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
