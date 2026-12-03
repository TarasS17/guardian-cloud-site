'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';

type Maker = { name: string; models: string; note: string };
type Data = { h: string; lead: string; makers: Maker[]; anthropicH: string; anthropic: string };

const DATA: Record<string, Data> = {
  en: {
    h: 'Model credits & thanks',
    lead: 'Guardian’s fleet is built on the work of leading model labs. Our thanks to the teams whose models we fine-tune and self-host — each adapted for its own specialization.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'This platform was engineered together with Claude — Opus 4.7 and Opus 4.8. Our special thanks to Anthropic; their models helped us shape the architecture, write and harden the code.',
  },
  ru: {
    h: 'Благодарности и используемые модели',
    lead: 'Парк Guardian построен на труде ведущих модельных лабораторий. Спасибо командам, чьи модели мы дообучаем и держим на собственных серверах — каждую под свою специализацию.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'Эту платформу мы проектировали вместе с Claude — Opus 4.7 и Opus 4.8. Отдельная благодарность Anthropic: их модели помогли с архитектурой, написанием и защитой кода.',
  },
  zh: {
    h: '致謝與所用模型',
    lead: 'Guardian 艦隊建立在頂尖模型實驗室的成果之上。感謝這些團隊——我們對其模型進行微調並自託管，每一個都針對其專屬領域。',
    makers: [
      { name: 'Qwen 團隊 — 阿里巴巴', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: '此平台由我們與 Claude（Opus 4.7 與 Opus 4.8）共同打造。特別感謝 Anthropic——其模型協助我們構建架構、撰寫並強化程式碼。',
  },
  fr: {
    h: 'Crédits et remerciements des modèles',
    lead: "La flotte de Guardian s'appuie sur le travail des principaux laboratoires de modèles. Merci aux équipes dont nous affinons et hébergeons nous-mêmes les modèles — chacun adapté à sa propre spécialisation.",
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: "Cette plateforme a été conçue avec Claude — Opus 4.7 et Opus 4.8. Un remerciement spécial à Anthropic ; leurs modèles nous ont aidés à façonner l'architecture, écrire et durcir le code.",
  },
  de: {
    h: 'Modell-Credits & Danksagungen',
    lead: 'Die Flotte von Guardian basiert auf der Arbeit führender Modelllabore. Unser Dank gilt den Teams, deren Modelle wir feinabstimmen und selbst hosten — jedes für seine eigene Spezialisierung angepasst.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'Diese Plattform wurde gemeinsam mit Claude — Opus 4.7 und Opus 4.8 — entwickelt. Besonderer Dank an Anthropic; ihre Modelle halfen uns, die Architektur zu gestalten sowie Code zu schreiben und zu härten.',
  },
  es: {
    h: 'Créditos de modelos y agradecimientos',
    lead: 'La flota de Guardian se construye sobre el trabajo de los principales laboratorios de modelos. Nuestro agradecimiento a los equipos cuyos modelos ajustamos y alojamos nosotros mismos — cada uno adaptado a su propia especialización.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'Esta plataforma se diseñó junto con Claude — Opus 4.7 y Opus 4.8. Un agradecimiento especial a Anthropic; sus modelos nos ayudaron a dar forma a la arquitectura, escribir y reforzar el código.',
  },
  it: {
    h: 'Crediti dei modelli e ringraziamenti',
    lead: "La flotta di Guardian si basa sul lavoro dei principali laboratori di modelli. Un ringraziamento ai team i cui modelli affiniamo e ospitiamo autonomamente — ciascuno adattato alla propria specializzazione.",
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: "Questa piattaforma è stata progettata insieme a Claude — Opus 4.7 e Opus 4.8. Un ringraziamento speciale ad Anthropic; i loro modelli ci hanno aiutato a definire l'architettura, scrivere e rafforzare il codice.",
  },
  ja: {
    h: 'モデルへの謝辞とクレジット',
    lead: 'Guardianのフリートは、主要なモデル研究機関の成果の上に構築されています。私たちがファインチューニングし自社ホストしているモデルのチームに感謝します——それぞれが独自の専門分野に適応しています。',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'このプラットフォームはClaude（Opus 4.7およびOpus 4.8）と共に構築されました。Anthropicに特に感謝します。彼らのモデルはアーキテクチャの構築、コードの記述と強化に役立ちました。',
  },
  uk: {
    h: 'Подяки та використані моделі',
    lead: 'Флот Guardian побудований на роботі провідних модельних лабораторій. Дякуємо командам, чиї моделі ми донавчаємо та тримаємо на власних серверах — кожну під свою спеціалізацію.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'Цю платформу ми проєктували разом із Claude — Opus 4.7 та Opus 4.8. Окрема подяка Anthropic: їхні моделі допомогли з архітектурою, написанням і захистом коду.',
  },
  sr: {
    h: 'Захвалнице и коришћени модели',
    lead: 'Guardian флота је изграђена на раду водећих модел лабораторија. Хвала тимовима чије моделе фино подешавамо и хостујемо сами — сваки прилагођен својој специјализацији.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'Ову платформу смо пројектовали заједно са Claude — Opus 4.7 и Opus 4.8. Посебна захвалност Anthropic-у: њихови модели су помогли у архитектури, писању и учвршћивању кода.',
  },
  pt: {
    h: 'Créditos de modelos e agradecimentos',
    lead: 'A frota da Guardian é construída sobre o trabalho de laboratórios de modelos líderes. Os nossos agradecimentos às equipas cujos modelos afinamos e alojamos nós próprios — cada um adaptado à sua especialização.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'Esta plataforma foi concebida em conjunto com o Claude — Opus 4.7 e Opus 4.8. Um agradecimento especial à Anthropic; os seus modelos ajudaram-nos a moldar a arquitetura, escrever e reforçar o código.',
  },
  hi: {
    h: 'मॉडल क्रेडिट और धन्यवाद',
    lead: 'Guardian का फ्लीट अग्रणी मॉडल लैब्स के काम पर आधारित है। उन टीमों का धन्यवाद जिनके मॉडल हम फाइन-ट्यून करके स्वयं होस्ट करते हैं — प्रत्येक अपनी विशेषज्ञता के अनुसार अनुकूलित।',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'यह प्लेटफ़ॉर्म Claude — Opus 4.7 और Opus 4.8 के साथ मिलकर इंजीनियर किया गया। Anthropic को विशेष धन्यवाद; उनके मॉडलों ने आर्किटेक्चर बनाने, कोड लिखने और मज़बूत करने में मदद की।',
  },
  tr: {
    h: 'Model teşekkürleri ve katkıları',
    lead: "Guardian'ın filosu önde gelen model laboratuvarlarının çalışmaları üzerine kuruludur. İnce ayar yaptığımız ve kendi sunucularımızda barındırdığımız modellerin ekiplerine teşekkür ederiz — her biri kendi uzmanlığına göre uyarlanmıştır.",
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: "Bu platform Claude — Opus 4.7 ve Opus 4.8 ile birlikte tasarlandı. Anthropic'e özel teşekkürler; modelleri mimariyi şekillendirmemize, kodu yazıp güçlendirmemize yardımcı oldu.",
  },
  ar: {
    h: 'شكر وتقدير للنماذج',
    lead: 'يعتمد أسطول Guardian على عمل مختبرات النماذج الرائدة. شكرًا للفرق التي نقوم بضبط نماذجها واستضافتها ذاتيًا — كل واحدة مُكيّفة لتخصصها الخاص.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'صُممت هذه المنصة مع Claude — Opus 4.7 وOpus 4.8. شكر خاص لـ Anthropic؛ ساعدتنا نماذجهم في تشكيل البنية، وكتابة الكود وتحصينه.',
  },
  el: {
    h: 'Ευχαριστίες και μοντέλα που χρησιμοποιήθηκαν',
    lead: 'Ο στόλος του Guardian βασίζεται στη δουλειά κορυφαίων εργαστηρίων μοντέλων. Ευχαριστούμε τις ομάδες των οποίων τα μοντέλα βελτιστοποιούμε και φιλοξενούμε οι ίδιοι — το καθένα προσαρμοσμένο στην εξειδίκευσή του.',
    makers: [
      { name: 'Qwen Team — Alibaba', models: 'Qwen3-Coder-30B-A3B-Instruct · Qwen3-30B-A3B-Thinking-2507 · Qwen3-4B-Instruct-2507 · Qwen3-VL-Embedding-8B · Qwen3-VL-Reranker-2B', note: '' },
      { name: 'Google DeepMind', models: 'Gemma-4-26B-A4B · Gemma-4-26B-A4B-it', note: '' },
      { name: 'Z.ai', models: 'GLM-5.2', note: '' },
    ],
    anthropicH: 'Anthropic',
    anthropic: 'Αυτή η πλατφόρμα σχεδιάστηκε μαζί με το Claude — Opus 4.7 και Opus 4.8. Ιδιαίτερες ευχαριστίες στην Anthropic· τα μοντέλα τους μας βοήθησαν να διαμορφώσουμε την αρχιτεκτονική, να γράψουμε και να θωρακίσουμε τον κώδικα.',
  },
};

export default function ModelCredits() {
  const { locale } = useLocale();
  const d = DATA[locale] ?? DATA.en;

  return (
    <section className="py-16">
      <div className="container mx-auto max-w-4xl px-4">
        <h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">{d.h}</h2>
        <p className="mb-8 max-w-3xl leading-relaxed text-white/70">{d.lead}</p>

        <div className="space-y-3">
          {d.makers.map((m) => (
            <div key={m.name} className="rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="font-semibold text-white">{m.name}</p>
              <p className="mt-1 text-sm font-medium text-cyan-200">{m.models}</p>
              {m.note ? <p className="mt-1 text-sm text-white/55">— {m.note}</p> : null}
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-violet-500/30 bg-gradient-to-b from-violet-900/20 to-gray-900/30 p-5">
          <p className="font-semibold text-white">{d.anthropicH}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{d.anthropic}</p>
        </div>
      </div>
    </section>
  );
}
