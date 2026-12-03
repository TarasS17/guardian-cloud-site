'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';
import VideoBackground from '@/components/VideoBackground';
import StatusBadge from '@/components/StatusBadge';
import { MODEL_FAMILIES } from '@/lib/modelFamilies';

type Intro = { sub: string; paras: string[] };

const INTRO: Record<string, Intro> = {
  en: {
    sub: 'specialised models — the right one for each job',
    paras: [
      'Guardian doesn’t call one general model for everything. It runs a fleet of specialised roles, each with the model best suited to its job. The ITDR officer is our own trained model on our GPU in AWS; the other roles use leading models via API, each with a fallback model.',
      'Detection is fast, reasoning is deep, command generation is platform-aware, and source-code work is kept apart from system administration. The right model answers each question — and a dedicated validator is consulted on higher-risk changes.',
      'Every model is tested before it touches a server — and the fleet keeps improving through our daily briefings.',
    ],
  },
  ru: {
    sub: 'специализированные модели — каждой задаче своя',
    paras: [
      'Guardian не зовёт одну универсальную модель на всё. Он держит парк специализированных ролей, и у каждой — модель, лучше всего подходящая под задачу. ITDR-офицер — наша собственная обученная модель на нашем GPU в AWS; остальные роли работают на ведущих моделях по API, и у каждой есть запасная модель.',
      'Детекция быстрая, reasoning глубокий, генерация команд знает вашу платформу, а работа с исходным кодом отделена от системного администрирования. На каждый вопрос отвечает своя модель — а отдельный валидатор подключается на изменениях повышенного риска.',
      'Каждая модель проходит проверку, прежде чем коснуться сервера, — а парк постоянно улучшается на наших ежедневных брифингах.',
    ],
  },
  zh: {
    sub: '專業化模型——每項任務各用最合適的模型',
    paras: [
      'Guardian 不會用單一通用模型處理一切。它運行一支專業化角色艦隊，每個角色配備最適合該任務的模型。ITDR 安全官是我們自行訓練的模型，運行於我們在 AWS 的 GPU 上；其餘角色透過 API 使用領先模型，且每個角色都有備援模型。',
      '偵測求快、推理求深、指令生成貼合您的平台，而原始碼工作則與系統管理分離。每個問題都由專屬模型作答——對於風險較高的變更，還會引入專門的驗證模型。',
      '每一個模型在接觸伺服器之前都會經過測試——艦隊也透過我們的每日簡報持續改進。',
    ],
  },
  fr: {
    sub: 'des modèles spécialisés — le bon pour chaque tâche',
    paras: [
      'Guardian ne fait pas appel à un modèle généraliste unique pour tout. Il exploite une flotte de rôles spécialisés, chacun avec le modèle le mieux adapté à sa tâche. L\'officer ITDR est notre propre modèle entraîné, sur notre GPU dans AWS ; les autres rôles utilisent des modèles de pointe via API, chacun avec un modèle de secours.',
      'La détection est rapide, le raisonnement est approfondi, la génération de commandes s\'adapte à la plateforme, et le travail sur le code source reste séparé de l\'administration système. Le bon modèle répond à chaque question — et un validateur dédié est consulté pour les changements à plus haut risque.',
      'Chaque modèle est testé avant de toucher un serveur — et la flotte continue de s\'améliorer grâce à nos briefings quotidiens.',
    ],
  },
  de: {
    sub: 'spezialisierte Modelle — das passende für jede Aufgabe',
    paras: [
      'Guardian setzt nicht ein einziges Universalmodell für alles ein. Es betreibt eine Flotte spezialisierter Rollen, jede mit dem Modell, das am besten zu ihrer Aufgabe passt. Der ITDR-Officer ist unser eigenes trainiertes Modell auf unserer GPU in AWS; die übrigen Rollen nutzen führende Modelle per API, jeweils mit einem Ersatzmodell.',
      'Erkennung ist schnell, Reasoning ist tiefgehend, die Befehlsgenerierung ist plattformbewusst, und die Arbeit am Quellcode bleibt von der Systemadministration getrennt. Das richtige Modell beantwortet jede Frage — und bei Änderungen mit höherem Risiko wird ein eigener Validator hinzugezogen.',
      'Jedes Modell wird getestet, bevor es einen Server berührt — und die Flotte verbessert sich kontinuierlich durch unsere täglichen Briefings.',
    ],
  },
  es: {
    sub: 'modelos especializados — el adecuado para cada tarea',
    paras: [
      'Guardian no recurre a un único modelo generalista para todo. Opera una flota de roles especializados, cada uno con el modelo que mejor se ajusta a su tarea. El officer ITDR es nuestro propio modelo entrenado, en nuestra GPU en AWS; los demás roles usan modelos líderes vía API, cada uno con un modelo de respaldo.',
      'La detección es rápida, el razonamiento es profundo, la generación de comandos conoce la plataforma, y el trabajo con código fuente se mantiene separado de la administración de sistemas. El modelo adecuado responde a cada pregunta — y un validador dedicado se consulta en los cambios de mayor riesgo.',
      'Cada modelo se prueba antes de tocar un servidor — y la flota sigue mejorando gracias a nuestros briefings diarios.',
    ],
  },
  it: {
    sub: 'modelli specializzati — quello giusto per ogni compito',
    paras: [
      'Guardian non affida tutto a un unico modello generalista. Gestisce una flotta di ruoli specializzati, ciascuno con il modello più adatto al suo compito. L\'officer ITDR è il nostro modello addestrato, sulla nostra GPU in AWS; gli altri ruoli usano modelli leader via API, ciascuno con un modello di riserva.',
      'Il rilevamento è rapido, il ragionamento è profondo, la generazione di comandi conosce la piattaforma e il lavoro sul codice sorgente resta separato dall\'amministrazione di sistema. Il modello giusto risponde a ogni domanda — e un validatore dedicato viene consultato sulle modifiche a rischio più alto.',
      'Ogni modello viene testato prima di toccare un server — e la flotta continua a migliorare grazie ai nostri briefing quotidiani.',
    ],
  },
  ja: {
    sub: '専用モデル群——任務ごとに最適なモデルを',
    paras: [
      'Guardianはすべてを一つの汎用モデルに任せません。各任務に最も適したモデルを割り当てた、専門ロールの艦隊として動作します。ITDRオフィサーは当社が訓練した独自モデルで、AWS上の当社GPUで稼働します。その他のロールはAPI経由の主要モデルを使い、各ロールにバックアップ用モデルを備えています。',
      '検知は高速、推論は深く、コマンド生成はプラットフォームを理解し、ソースコードの作業はシステム管理から分離されています。各質問には最適なモデルが答え、リスクの高い変更では専用のバリデーターが参照されます。',
      'すべてのモデルはサーバーに触れる前にテストされ、日々のブリーフィングを通じて改善を続けます。',
    ],
  },
  uk: {
    sub: 'спеціалізовані моделі — кожному завданню своя',
    paras: [
      'Guardian не використовує одну універсальну модель для всього. Він працює з флотом спеціалізованих ролей, і в кожної — модель, що найкраще підходить під завдання. ITDR-офіцер — наша власна навчена модель на нашому GPU в AWS; решта ролей працюють на провідних моделях через API, і в кожної є запасна модель.',
      'Виявлення швидке, міркування глибоке, генерація команд знає вашу платформу, а робота з вихідним кодом відокремлена від системного адміністрування. На кожне питання відповідає своя модель — а окремий валідатор підключається на змінах підвищеного ризику.',
      'Кожна модель проходить перевірку, перш ніж торкнутися сервера, — а флот постійно вдосконалюється завдяки нашим щоденним брифінгам.',
    ],
  },
  sr: {
    sub: 'специјализовани модели — прави за сваки задатак',
    paras: [
      'Guardian не позива један универзални модел за све. Он покреће флоту специјализованих улога, а свака има модел који јој најбоље одговара. ITDR официр је наш сопствени обучени модел на нашем GPU у AWS-у; остале улоге користе водеће моделе преко API-ја, свака са резервним моделом.',
      'Детекција је брза, закључивање дубоко, генерисање команди познаје платформу, а рад на изворном коду одвојен је од системске администрације. На свако питање одговара прави модел — а посебан валидатор се консултује код промена вишег ризика.',
      'Сваки модел се тестира пре него што дотакне сервер — а флота се стално побољшава кроз наше дневне брифинге.',
    ],
  },
  pt: {
    sub: 'modelos especializados — o certo para cada tarefa',
    paras: [
      'O Guardian não recorre a um único modelo generalista para tudo. Ele opera uma frota de papéis especializados, cada um com o modelo mais adequado à sua tarefa. O officer ITDR é o nosso próprio modelo treinado, na nossa GPU na AWS; os demais papéis usam modelos líderes via API, cada um com um modelo de reserva.',
      'A detecção é rápida, o raciocínio é profundo, a geração de comandos conhece a plataforma e o trabalho com código-fonte fica separado da administração de sistemas. O modelo certo responde a cada pergunta — e um validador dedicado é consultado nas mudanças de maior risco.',
      'Cada modelo é testado antes de tocar em um servidor — e a frota continua melhorando por meio dos nossos briefings diários.',
    ],
  },
  hi: {
    sub: 'विशेषीकृत मॉडल — हर काम के लिए सही मॉडल',
    paras: [
      'Guardian हर काम के लिए एक ही सामान्य मॉडल का इस्तेमाल नहीं करता। यह विशेषीकृत भूमिकाओं का एक बेड़ा चलाता है, जिनमें हर एक के पास उसके काम के लिए सबसे उपयुक्त मॉडल है। ITDR ऑफ़िसर हमारा अपना प्रशिक्षित मॉडल है, जो AWS में हमारे GPU पर चलता है; बाकी भूमिकाएँ API के ज़रिए अग्रणी मॉडल इस्तेमाल करती हैं, और हर एक के पास एक बैकअप मॉडल है।',
      'डिटेक्शन तेज़ है, तर्क गहरा है, कमांड जनरेशन प्लेटफ़ॉर्म को समझता है, और सोर्स-कोड का काम सिस्टम एडमिनिस्ट्रेशन से अलग रखा जाता है। हर सवाल का जवाब सही मॉडल देता है — और अधिक जोखिम वाले बदलावों पर एक समर्पित वैलिडेटर से परामर्श किया जाता है।',
      'हर मॉडल सर्वर को छूने से पहले परखा जाता है — और बेड़ा हमारी दैनिक ब्रीफिंग के ज़रिए बेहतर होता रहता है।',
    ],
  },
  tr: {
    sub: 'uzmanlaşmış modeller — her iş için doğru olanı',
    paras: [
      'Guardian her şey için tek bir genel model kullanmaz. Her biri kendi işine en uygun modelle çalışan uzmanlaşmış rollerden oluşan bir filo işletir. ITDR subayı, AWS\'deki GPU\'muzda çalışan kendi eğittiğimiz modeldir; diğer roller API üzerinden öncü modelleri kullanır ve her birinin yedek bir modeli vardır.',
      'Tespit hızlı, akıl yürütme derindir, komut üretimi platformu tanır ve kaynak kodu çalışması sistem yönetiminden ayrı tutulur. Her soruyu doğru model yanıtlar — daha yüksek riskli değişikliklerde ise özel bir doğrulayıcıya danışılır.',
      'Her model bir sunucuya dokunmadan önce test edilir — ve filo günlük brifinglerimiz sayesinde gelişmeye devam eder.',
    ],
  },
  ar: {
    sub: 'نماذج متخصصة — النموذج المناسب لكل مهمة',
    paras: [
      'لا يعتمد Guardian على نموذج عام واحد لكل شيء. بل يشغّل أسطولًا من الأدوار المتخصصة، لكل منها النموذج الأنسب لمهمته. ضابط ITDR هو نموذجنا الخاص المدرَّب، ويعمل على وحدة GPU لدينا في AWS؛ أما بقية الأدوار فتستخدم نماذج رائدة عبر API، ولكل منها نموذج احتياطي.',
      'الاكتشاف سريع، والاستدلال عميق، وتوليد الأوامر يراعي المنصة، وعمل الشيفرة المصدرية منفصل عن إدارة النظم. يجيب النموذج المناسب عن كل سؤال — ويُستشار مدقق مخصص في التغييرات الأعلى خطورة.',
      'يُختبر كل نموذج قبل أن يلمس أي خادم — ويواصل الأسطول التحسن من خلال إحاطاتنا اليومية.',
    ],
  },
  el: {
    sub: 'εξειδικευμένα μοντέλα — το σωστό για κάθε εργασία',
    paras: [
      'Το Guardian δεν καλεί ένα ενιαίο γενικό μοντέλο για όλα. Λειτουργεί έναν στόλο εξειδικευμένων ρόλων, καθένας με το μοντέλο που ταιριάζει καλύτερα στη δουλειά του. Ο αξιωματικός ITDR είναι το δικό μας εκπαιδευμένο μοντέλο, στη GPU μας στο AWS· οι υπόλοιποι ρόλοι χρησιμοποιούν κορυφαία μοντέλα μέσω API, καθένας με εφεδρικό μοντέλο.',
      'Ο εντοπισμός είναι γρήγορος, ο συλλογισμός βαθύς, η δημιουργία εντολών γνωρίζει την πλατφόρμα και η εργασία στον πηγαίο κώδικα παραμένει χωριστή από τη διαχείριση συστημάτων. Το σωστό μοντέλο απαντά σε κάθε ερώτηση — και ένας αποκλειστικός επικυρωτής συμβουλεύεται στις αλλαγές υψηλότερου κινδύνου.',
      'Κάθε μοντέλο δοκιμάζεται πριν αγγίξει έναν διακομιστή — και ο στόλος συνεχίζει να βελτιώνεται μέσα από τις καθημερινές μας ενημερώσεις.',
    ],
  },
};

/** Localized hero + intro for the AI Models module page (en / ru / zh). */
export default function AiModelsIntro() {
  const { locale } = useLocale();
  const t = INTRO[locale] ?? INTRO.en;

  return (
    <>
      <VideoBackground
        videoSrc="/videos/fm_hero.mp4"
        loop={false}
        objectFit="contain"
        className="flex min-h-[68vh] items-center border-b border-white/5"
      >
        <div className="container mx-auto max-w-5xl px-4 py-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400/80">
            α-Cloud · Module
          </p>
          <div className="mb-4 flex flex-wrap items-center justify-center gap-4">
            <h1 className="gradient-text text-5xl font-bold md:text-7xl">AI Models</h1>
            <StatusBadge status="live" />
          </div>
          <p className="text-2xl font-semibold text-cyan-300">{t.sub}</p>
        </div>
      </VideoBackground>

      <section className="border-b border-white/5 py-16">
        <div className="container mx-auto max-w-4xl space-y-6 px-4 text-lg leading-relaxed text-white/80">
          {t.paras.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p>{MODEL_FAMILIES[locale] ?? MODEL_FAMILIES.en}</p>
        </div>
      </section>
    </>
  );
}
