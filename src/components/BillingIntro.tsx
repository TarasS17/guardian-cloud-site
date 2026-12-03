'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';
import TestRequest from '@/components/TestRequest';
import StatusBadge from '@/components/StatusBadge';

type Intro = { sub: string; paras: string[] };

const INTRO: Record<string, Intro> = {
  en: {
    sub: 'one platform, sized to your fleet',
    paras: [
      "Pay per node, per month. Two modes — Monitoring and Automation — and three levels: Sysadmin, ITDR and Full.",
      "Capacity is onboarded only when it is paid for, and every billing-gate decision is written to your service history.",
    ],
  },
  ru: {
    sub: 'одна платформа под размер вашего парка',
    paras: [
      "Оплата за нод в месяц. Два режима — мониторинг и автоматизация — и три уровня: Sysadmin, ITDR и Full.",
      "Мощность подключается только когда оплачена, и каждое решение billing-гейта пишется в вашу Историю обслуживания.",
    ],
  },
  zh: {
    sub: '一個平台，依您的規模量身而設',
    paras: [
      "按節點按月計費。兩種模式——監控與自動化——三個等級：Sysadmin、ITDR 與 Full。",
      "唯有付費後才會接入相應容量，且每一次計費閘門的決策都會寫入您的維運歷史。",
    ],
  },
  fr: {
    sub: 'une plateforme, adaptée à votre parc',
    paras: [
      "Un prix par nœud et par mois. Deux modes — surveillance et automatisation — et trois niveaux : Sysadmin, ITDR et Full.",
      "La capacité n'est activée que si elle est payée, et chaque décision du billing gate est consignée dans votre historique de service.",
    ],
  },
  de: {
    sub: 'eine Plattform, passend zu Ihrer Flotte',
    paras: [
      "Preis pro Node und Monat. Zwei Modi — Monitoring und Automatisierung — und drei Stufen: Sysadmin, ITDR und Full.",
      "Kapazität wird nur freigeschaltet, wenn sie bezahlt ist, und jede Entscheidung des Billing-Gates wird in Ihrer Service-Historie protokolliert.",
    ],
  },
  es: {
    sub: 'una plataforma, a la medida de su flota',
    paras: [
      "Un precio por nodo y mes. Dos modos — monitorización y automatización — y tres niveles: Sysadmin, ITDR y Full.",
      "La capacidad solo se habilita cuando está pagada, y cada decisión del billing gate queda registrada en su historial de servicio.",
    ],
  },
  it: {
    sub: 'una piattaforma, su misura per la vostra flotta',
    paras: [
      "Un prezzo per nodo e per mese. Due modalità — monitoraggio e automazione — e tre livelli: Sysadmin, ITDR e Full.",
      "La capacità viene attivata solo se pagata, e ogni decisione del billing gate viene scritta nella cronologia del servizio.",
    ],
  },
  ja: {
    sub: '規模に合わせた1つのプラットフォーム',
    paras: [
      "料金はノードごとの月額です。2つのモード（監視と自動化）と3つのレベル（Sysadmin、ITDR、Full）があります。",
      "容量は支払われた分だけオンボードされ、課金ゲートのすべての判断はサービス履歴に記録されます。",
    ],
  },
  uk: {
    sub: 'одна платформа під розмір вашого парку',
    paras: [
      "Оплата за нод на місяць. Два режими — моніторинг і автоматизація — та три рівні: Sysadmin, ITDR і Full.",
      "Потужність підключається лише коли оплачена, і кожне рішення billing-гейта записується у вашу Історію обслуговування.",
    ],
  },
  sr: {
    sub: 'jedna platforma, prilagođena vašoj floti',
    paras: [
      "Cena po nodu mesečno. Dva režima — monitoring i automatizacija — i tri nivoa: Sysadmin, ITDR i Full.",
      "Kapacitet se aktivira tek kada je plaćen, a svaka odluka billing gate-a se upisuje u vašu istoriju servisa.",
    ],
  },
  pt: {
    sub: 'uma plataforma, dimensionada para sua frota',
    paras: [
      "Preço por nó, por mês. Dois modos — monitoramento e automação — e três níveis: Sysadmin, ITDR e Full.",
      "A capacidade só é ativada quando está paga, e cada decisão do billing gate é registrada no seu histórico de serviço.",
    ],
  },
  hi: {
    sub: 'एक प्लेटफ़ॉर्म, आपके फ़्लीट के अनुरूप',
    paras: [
      "कीमत प्रति नोड, प्रति माह। दो मोड — मॉनिटरिंग और ऑटोमेशन — और तीन स्तर: Sysadmin, ITDR और Full।",
      "क्षमता केवल भुगतान होने पर ही ऑनबोर्ड होती है, और बिलिंग गेट का हर निर्णय आपके सर्विस इतिहास में दर्ज होता है।",
    ],
  },
  tr: {
    sub: 'filonuzun boyutuna göre tek platform',
    paras: [
      "Düğüm başına, aylık fiyat. İki mod — izleme ve otomasyon — ve üç seviye: Sysadmin, ITDR ve Full.",
      "Kapasite yalnızca ödendiğinde etkinleştirilir ve her billing gate kararı hizmet geçmişinize yazılır.",
    ],
  },
  ar: {
    sub: 'منصة واحدة، بحجم أسطولك',
    paras: [
      "السعر لكل عقدة في الشهر. وضعان — المراقبة والأتمتة — وثلاثة مستويات: Sysadmin وITDR وFull.",
      "يتم تفعيل السعة فقط عند الدفع، ويُسجَّل كل قرار لبوابة الفوترة في سجل الخدمة الخاص بك.",
    ],
  },
  el: {
    sub: 'μία πλατφόρμα, στο μέγεθος του στόλου σας',
    paras: [
      "Τιμή ανά κόμβο, ανά μήνα. Δύο λειτουργίες — παρακολούθηση και αυτοματοποίηση — και τρία επίπεδα: Sysadmin, ITDR και Full.",
      "Η χωρητικότητα ενεργοποιείται μόνο όταν πληρωθεί, και κάθε απόφαση της πύλης χρέωσης καταγράφεται στο ιστορικό υπηρεσίας σας.",
    ],
  },
};

/** Static (non-video) hero + intro for the Billing page. */
export default function BillingIntro() {
  const { locale } = useLocale();
  const t = INTRO[locale] ?? INTRO.en;

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/35 via-gray-950 to-violet-900/25" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="bh-bar" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="bh-bar2" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="bh-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>

          {/* faint grid */}
          <g stroke="#ffffff" strokeOpacity="0.05">
            <line x1="0" y1="140" x2="1440" y2="140" />
            <line x1="0" y1="240" x2="1440" y2="240" />
            <line x1="0" y1="340" x2="1440" y2="340" />
            <line x1="0" y1="440" x2="1440" y2="440" />
            <line x1="0" y1="540" x2="1440" y2="540" />
          </g>

          {/* big faint currency glyphs */}
          <text x="640" y="330" fill="#ffffff" fillOpacity="0.03" fontSize="420" fontWeight="800" textAnchor="middle">$</text>

          {/* growth bars, bottom-right */}
          <g>
            <rect x="980" y="470" width="40" height="70" rx="6" fill="url(#bh-bar)" />
            <rect x="1044" y="440" width="40" height="100" rx="6" fill="url(#bh-bar2)" />
            <rect x="1108" y="450" width="40" height="90" rx="6" fill="url(#bh-bar)" />
            <rect x="1172" y="390" width="40" height="150" rx="6" fill="url(#bh-bar2)" />
            <rect x="1236" y="400" width="40" height="140" rx="6" fill="url(#bh-bar)" />
            <rect x="1300" y="340" width="40" height="200" rx="6" fill="url(#bh-bar2)" />
            <rect x="1364" y="290" width="40" height="250" rx="6" fill="url(#bh-bar)" />
          </g>

          {/* upward trend line */}
          <g style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.4))' }}>
            <polyline points="0,470 240,452 480,460 720,408 960,360 1200,300 1380,252" fill="none" stroke="url(#bh-line)" strokeWidth="3" strokeOpacity="0.7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="720" cy="408" r="5" fill="#22d3ee" />
            <circle cx="960" cy="360" r="5" fill="#38bdf8" />
            <circle cx="1200" cy="300" r="5" fill="#a855f7" />
          </g>

          {/* invoice / plan cards, top-left */}
          <g>
            <rect x="150" y="180" width="250" height="160" rx="16" fill="#a855f7" fillOpacity="0.05" stroke="#a855f7" strokeOpacity="0.2" />
            <rect x="110" y="120" width="250" height="160" rx="16" fill="#22d3ee" fillOpacity="0.06" stroke="#22d3ee" strokeOpacity="0.25" />
            <rect x="134" y="150" width="120" height="12" rx="6" fill="#ffffff" fillOpacity="0.14" />
            <rect x="134" y="182" width="202" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.08" />
            <rect x="134" y="200" width="170" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.08" />
            <rect x="134" y="218" width="190" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.08" />
            <text x="312" y="258" fill="#22d3ee" fillOpacity="0.5" fontSize="34" fontWeight="800" textAnchor="end">$</text>
          </g>
        </svg>
        <div className="container relative z-10 mx-auto max-w-5xl px-4 py-24 text-center md:py-28">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400/80">
            α-Cloud · Module
          </p>
          <div className="mb-4 flex flex-wrap items-center justify-center gap-4">
            <h1 className="gradient-text text-5xl font-bold md:text-7xl">Tariffs &amp; Billing</h1>
            <StatusBadge status="live" />
          </div>
          <p className="text-2xl font-semibold text-cyan-300">{t.sub}</p>
        </div>
      </section>

      <section className="border-b border-white/5 py-16">
        <div className="container mx-auto max-w-4xl space-y-6 px-4 text-lg leading-relaxed text-white/80">
          {t.paras.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <TestRequest />
        </div>
      </section>
    </>
  );
}
