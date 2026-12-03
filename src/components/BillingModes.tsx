'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';

type Row = { h: string; d: string; prices: string[] };
type Data = { h: string; lead: string; per: string; rows: Row[] };

// Node prices per month: 2 modes x 3 levels (billing + owner 2026-12-03). Prices are constant across locales.
const LEVELS = ['Sysadmin', 'ITDR', 'Full'];

const DATA: Record<string, Data> = {
  "en": {
    "h": "Two modes, three levels",
    "lead": "Price per node, per month. Each node runs in one mode, at one of three levels.",
    "per": "per node / month",
    "rows": [
      {
        "h": "Monitoring",
        "d": "We find and diagnose problems and send you the fix commands. You apply them.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Automation",
        "d": "α-Cloud fixes problems itself and verifies the result. All fixes are included in the plan.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "ru": {
    "h": "Два режима, три уровня",
    "lead": "Цена за нод в месяц. Каждый нод работает в одном режиме и на одном из трёх уровней.",
    "per": "за нод / месяц",
    "rows": [
      {
        "h": "Мониторинг",
        "d": "Находим, диагностируем, присылаем команды исправления — применяете вы.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Автоматизация",
        "d": "α-Cloud исправляет сам и проверяет результат. Все исправления входят в тариф.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "zh": {
    "h": "兩種模式，三個等級",
    "lead": "按節點按月計價。每個節點採用一種模式，並屬於三個等級之一。",
    "per": "每節點／月",
    "rows": [
      {
        "h": "監控",
        "d": "我們發現並診斷問題，並將修復指令傳送給您，由您自行執行。",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "自動化",
        "d": "α-Cloud 自行修復問題並驗證結果。所有修復均已包含在方案內。",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "fr": {
    "h": "Deux modes, trois niveaux",
    "lead": "Prix par nœud et par mois. Chaque nœud fonctionne dans un mode, à l'un des trois niveaux.",
    "per": "par nœud / mois",
    "rows": [
      {
        "h": "Surveillance",
        "d": "Nous détectons et diagnostiquons les problèmes et vous envoyons les commandes de correction. Vous les appliquez.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Automatisation",
        "d": "α-Cloud corrige lui-même les problèmes et vérifie le résultat. Toutes les corrections sont incluses dans le plan.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "de": {
    "h": "Zwei Modi, drei Stufen",
    "lead": "Preis pro Node und Monat. Jeder Node läuft in einem Modus auf einer der drei Stufen.",
    "per": "pro Node / Monat",
    "rows": [
      {
        "h": "Monitoring",
        "d": "Wir finden und diagnostizieren Probleme und senden Ihnen die Befehle zur Behebung. Sie wenden sie an.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Automatisierung",
        "d": "α-Cloud behebt Probleme selbst und prüft das Ergebnis. Alle Korrekturen sind im Tarif enthalten.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "es": {
    "h": "Dos modos, tres niveles",
    "lead": "Precio por nodo y mes. Cada nodo funciona en un modo y en uno de los tres niveles.",
    "per": "por nodo / mes",
    "rows": [
      {
        "h": "Monitorización",
        "d": "Detectamos y diagnosticamos los problemas y le enviamos los comandos de corrección. Usted los aplica.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Automatización",
        "d": "α-Cloud corrige los problemas por sí mismo y verifica el resultado. Todas las correcciones están incluidas en el plan.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "it": {
    "h": "Due modalità, tre livelli",
    "lead": "Prezzo per nodo e per mese. Ogni nodo funziona in una modalità e a uno dei tre livelli.",
    "per": "per nodo / mese",
    "rows": [
      {
        "h": "Monitoraggio",
        "d": "Rileviamo e diagnostichiamo i problemi e vi inviamo i comandi di correzione. Li applicate voi.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Automazione",
        "d": "α-Cloud corregge i problemi da solo e verifica il risultato. Tutte le correzioni sono incluse nel piano.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "ja": {
    "h": "2つのモード、3つのレベル",
    "lead": "ノードごとの月額料金です。各ノードは1つのモードで、3つのレベルのいずれかで稼働します。",
    "per": "ノード／月",
    "rows": [
      {
        "h": "監視",
        "d": "問題を検出・診断し、修正コマンドをお送りします。適用するのはお客様です。",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "自動化",
        "d": "α-Cloud が自ら問題を修正し、結果を検証します。すべての修正はプランに含まれます。",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "uk": {
    "h": "Два режими, три рівні",
    "lead": "Ціна за нод на місяць. Кожен нод працює в одному режимі та на одному з трьох рівнів.",
    "per": "за нод / місяць",
    "rows": [
      {
        "h": "Моніторинг",
        "d": "Знаходимо, діагностуємо, надсилаємо команди виправлення — застосовуєте ви.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Автоматизація",
        "d": "α-Cloud виправляє сам і перевіряє результат. Усі виправлення входять у тариф.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "sr": {
    "h": "Dva režima, tri nivoa",
    "lead": "Cena po nodu mesečno. Svaki nod radi u jednom režimu i na jednom od tri nivoa.",
    "per": "po nodu / mesec",
    "rows": [
      {
        "h": "Monitoring",
        "d": "Pronalazimo i dijagnostikujemo probleme i šaljemo vam komande za ispravku. Primenjujete ih vi.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Automatizacija",
        "d": "α-Cloud sam ispravlja probleme i proverava rezultat. Sve ispravke su uključene u tarifu.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "pt": {
    "h": "Dois modos, três níveis",
    "lead": "Preço por nó, por mês. Cada nó funciona em um modo e em um dos três níveis.",
    "per": "por nó / mês",
    "rows": [
      {
        "h": "Monitoramento",
        "d": "Encontramos e diagnosticamos os problemas e enviamos os comandos de correção. Você os aplica.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Automação",
        "d": "A α-Cloud corrige os problemas sozinha e verifica o resultado. Todas as correções estão incluídas no plano.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "hi": {
    "h": "दो मोड, तीन स्तर",
    "lead": "कीमत प्रति नोड, प्रति माह। हर नोड एक मोड में और तीन में से एक स्तर पर चलता है।",
    "per": "प्रति नोड / माह",
    "rows": [
      {
        "h": "मॉनिटरिंग",
        "d": "हम समस्याएँ ढूँढते और जाँचते हैं, और सुधार के कमांड भेजते हैं। उन्हें आप लागू करते हैं।",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "ऑटोमेशन",
        "d": "α-Cloud समस्याएँ खुद ठीक करता है और परिणाम जाँचता है। सभी सुधार योजना में शामिल हैं।",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "tr": {
    "h": "İki mod, üç seviye",
    "lead": "Düğüm başına aylık fiyat. Her düğüm tek bir modda ve üç seviyeden birinde çalışır.",
    "per": "düğüm / ay",
    "rows": [
      {
        "h": "İzleme",
        "d": "Sorunları buluyor ve teşhis ediyor, düzeltme komutlarını size gönderiyoruz. Bunları siz uygularsınız.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Otomasyon",
        "d": "α-Cloud sorunları kendisi düzeltir ve sonucu doğrular. Tüm düzeltmeler plana dahildir.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "ar": {
    "h": "وضعان وثلاثة مستويات",
    "lead": "السعر لكل عقدة في الشهر. تعمل كل عقدة في وضع واحد وعلى أحد المستويات الثلاثة.",
    "per": "لكل عقدة / شهر",
    "rows": [
      {
        "h": "المراقبة",
        "d": "نكتشف المشكلات ونشخّصها ونرسل إليك أوامر الإصلاح، وأنت من يطبّقها.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "الأتمتة",
        "d": "تُصلح α-Cloud المشكلات بنفسها وتتحقق من النتيجة. جميع الإصلاحات مشمولة في الخطة.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  },
  "el": {
    "h": "Δύο λειτουργίες, τρία επίπεδα",
    "lead": "Τιμή ανά κόμβο, ανά μήνα. Κάθε κόμβος λειτουργεί σε μία λειτουργία και σε ένα από τα τρία επίπεδα.",
    "per": "ανά κόμβο / μήνα",
    "rows": [
      {
        "h": "Παρακολούθηση",
        "d": "Εντοπίζουμε και διαγιγνώσκουμε προβλήματα και σας στέλνουμε τις εντολές διόρθωσης. Τις εφαρμόζετε εσείς.",
        "prices": [
          "$20",
          "$35",
          "$49"
        ]
      },
      {
        "h": "Αυτοματοποίηση",
        "d": "Το α-Cloud διορθώνει μόνο του τα προβλήματα και επαληθεύει το αποτέλεσμα. Όλες οι διορθώσεις περιλαμβάνονται στο πλάνο.",
        "prices": [
          "$250",
          "$250",
          "$450"
        ]
      }
    ]
  }
};

export default function BillingModes() {
  const { locale } = useLocale();
  const d = DATA[locale] ?? DATA.en;
  const tone = [
    { box: 'border-sky-500/30 from-sky-900/15', head: 'text-sky-300/80' },
    { box: 'border-emerald-500/40 from-emerald-900/20', head: 'text-emerald-300/80' },
  ];

  return (
    <section className="border-b border-white/5 py-16">
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">{d.h}</h2>
        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-white/80">{d.lead}</p>

        <div className="space-y-4">
          {d.rows.map((r, ri) => (
            <div
              key={r.h}
              className={`min-w-0 rounded-2xl border bg-gradient-to-b to-gray-900/30 p-4 sm:p-6 ${tone[ri].box}`}
            >
              <h3 className="text-lg font-bold text-white">{r.h}</h3>
              <p className="mb-4 text-sm leading-relaxed text-white/70">{r.d}</p>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {r.prices.map((p, i) => (
                  <div key={LEVELS[i]} className="min-w-0 rounded-xl bg-white/[0.04] px-2 py-3 text-center sm:px-4">
                    <p className={`truncate text-[11px] font-semibold uppercase tracking-wider sm:text-xs ${tone[ri].head}`}>
                      {LEVELS[i]}
                    </p>
                    <p className="gradient-text mt-1 text-2xl font-bold sm:text-3xl">{p}</p>
                    <p className="mt-0.5 text-[10px] leading-tight text-white/50 sm:text-[11px]">{d.per}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
