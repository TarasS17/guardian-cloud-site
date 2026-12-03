'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';

type Addon = { name: string; desc: string; price: string };
type Data = { h: string; lead: string; addons: Addon[] };

// On-request checks (α-Tester on a working node) and Enterprise. Prices are constant across locales.
const DATA: Record<string, Data> = {
  "en": {
    "h": "On request",
    "lead": "Checks you run when you decide, and Enterprise.",
    "addons": [
      {
        "name": "Server audit",
        "desc": "α-Tester checks on a working node",
        "price": "$105 one-off"
      },
      {
        "name": "Vulnerability test",
        "desc": "α-Tester checks on a working node",
        "price": "$525 one-off"
      },
      {
        "name": "Full package",
        "desc": "α-Tester checks on a working node",
        "price": "$1,715 one-off"
      },
      {
        "name": "Audit storage, 12 months",
        "desc": "",
        "price": "$1 /node/mo"
      },
      {
        "name": "Enterprise",
        "desc": "Our module inside your perimeter.",
        "price": "by contract"
      }
    ]
  },
  "ru": {
    "h": "По заказу",
    "lead": "Проверки, которые вы запускаете, когда решите, и Enterprise.",
    "addons": [
      {
        "name": "Аудит сервера",
        "desc": "Проверки α-Tester на рабочем ноде",
        "price": "$105 разово"
      },
      {
        "name": "Тест на уязвимости",
        "desc": "Проверки α-Tester на рабочем ноде",
        "price": "$525 разово"
      },
      {
        "name": "Полный пакет",
        "desc": "Проверки α-Tester на рабочем ноде",
        "price": "$1,715 разово"
      },
      {
        "name": "Хранение аудита, 12 месяцев",
        "desc": "",
        "price": "$1 /нод/мес"
      },
      {
        "name": "Enterprise",
        "desc": "Наш модуль внутри вашего периметра.",
        "price": "по договору"
      }
    ]
  },
  "zh": {
    "h": "依訂單",
    "lead": "由您決定何時執行的檢查，以及 Enterprise。",
    "addons": [
      {
        "name": "伺服器稽核",
        "desc": "在運行節點上的 α-Tester 檢查",
        "price": "$105 一次性"
      },
      {
        "name": "漏洞測試",
        "desc": "在運行節點上的 α-Tester 檢查",
        "price": "$525 一次性"
      },
      {
        "name": "完整套餐",
        "desc": "在運行節點上的 α-Tester 檢查",
        "price": "$1,715 一次性"
      },
      {
        "name": "稽核資料保存 12 個月",
        "desc": "",
        "price": "$1 /節點/月"
      },
      {
        "name": "Enterprise",
        "desc": "我們的模組部署在您的內部網路邊界之內。",
        "price": "依合約"
      }
    ]
  },
  "fr": {
    "h": "Sur commande",
    "lead": "Des vérifications que vous lancez quand vous le décidez, et Enterprise.",
    "addons": [
      {
        "name": "Audit du serveur",
        "desc": "Vérifications α-Tester sur un nœud en production",
        "price": "$105 unique"
      },
      {
        "name": "Test de vulnérabilités",
        "desc": "Vérifications α-Tester sur un nœud en production",
        "price": "$525 unique"
      },
      {
        "name": "Pack complet",
        "desc": "Vérifications α-Tester sur un nœud en production",
        "price": "$1,715 unique"
      },
      {
        "name": "Conservation de l'audit, 12 mois",
        "desc": "",
        "price": "$1 /nœud/mois"
      },
      {
        "name": "Enterprise",
        "desc": "Notre module à l'intérieur de votre périmètre.",
        "price": "sur contrat"
      }
    ]
  },
  "de": {
    "h": "Auf Bestellung",
    "lead": "Prüfungen, die Sie starten, wann Sie wollen — und Enterprise.",
    "addons": [
      {
        "name": "Server-Audit",
        "desc": "α-Tester-Prüfungen auf einem laufenden Node",
        "price": "$105 einmalig"
      },
      {
        "name": "Schwachstellentest",
        "desc": "α-Tester-Prüfungen auf einem laufenden Node",
        "price": "$525 einmalig"
      },
      {
        "name": "Komplettpaket",
        "desc": "α-Tester-Prüfungen auf einem laufenden Node",
        "price": "$1,715 einmalig"
      },
      {
        "name": "Audit-Aufbewahrung, 12 Monate",
        "desc": "",
        "price": "$1 /Node/Monat"
      },
      {
        "name": "Enterprise",
        "desc": "Unser Modul innerhalb Ihres Perimeters.",
        "price": "nach Vertrag"
      }
    ]
  },
  "es": {
    "h": "Por encargo",
    "lead": "Comprobaciones que usted lanza cuando decide, y Enterprise.",
    "addons": [
      {
        "name": "Auditoría del servidor",
        "desc": "Comprobaciones de α-Tester en un nodo en producción",
        "price": "$105 único"
      },
      {
        "name": "Prueba de vulnerabilidades",
        "desc": "Comprobaciones de α-Tester en un nodo en producción",
        "price": "$525 único"
      },
      {
        "name": "Paquete completo",
        "desc": "Comprobaciones de α-Tester en un nodo en producción",
        "price": "$1,715 único"
      },
      {
        "name": "Conservación de la auditoría, 12 meses",
        "desc": "",
        "price": "$1 /nodo/mes"
      },
      {
        "name": "Enterprise",
        "desc": "Nuestro módulo dentro de su perímetro.",
        "price": "por contrato"
      }
    ]
  },
  "it": {
    "h": "Su ordinazione",
    "lead": "Verifiche che avviate quando decidete voi, ed Enterprise.",
    "addons": [
      {
        "name": "Audit del server",
        "desc": "Verifiche α-Tester su un nodo in produzione",
        "price": "$105 una tantum"
      },
      {
        "name": "Test di vulnerabilità",
        "desc": "Verifiche α-Tester su un nodo in produzione",
        "price": "$525 una tantum"
      },
      {
        "name": "Pacchetto completo",
        "desc": "Verifiche α-Tester su un nodo in produzione",
        "price": "$1,715 una tantum"
      },
      {
        "name": "Conservazione dell'audit, 12 mesi",
        "desc": "",
        "price": "$1 /nodo/mese"
      },
      {
        "name": "Enterprise",
        "desc": "Il nostro modulo all'interno del vostro perimetro.",
        "price": "a contratto"
      }
    ]
  },
  "ja": {
    "h": "オーダー対応",
    "lead": "お客様の判断で実施するチェックと、Enterprise です。",
    "addons": [
      {
        "name": "サーバー監査",
        "desc": "稼働ノードでの α-Tester チェック",
        "price": "$105 1回のみ"
      },
      {
        "name": "脆弱性テスト",
        "desc": "稼働ノードでの α-Tester チェック",
        "price": "$525 1回のみ"
      },
      {
        "name": "フルパッケージ",
        "desc": "稼働ノードでの α-Tester チェック",
        "price": "$1,715 1回のみ"
      },
      {
        "name": "監査の保管（12か月）",
        "desc": "",
        "price": "$1 /ノード/月"
      },
      {
        "name": "Enterprise",
        "desc": "当社のモジュールをお客様の境界内に設置します。",
        "price": "契約による"
      }
    ]
  },
  "uk": {
    "h": "За замовленням",
    "lead": "Перевірки, які ви запускаєте, коли вирішите, та Enterprise.",
    "addons": [
      {
        "name": "Аудит сервера",
        "desc": "Перевірки α-Tester на робочому ноді",
        "price": "$105 разово"
      },
      {
        "name": "Тест на вразливості",
        "desc": "Перевірки α-Tester на робочому ноді",
        "price": "$525 разово"
      },
      {
        "name": "Повний пакет",
        "desc": "Перевірки α-Tester на робочому ноді",
        "price": "$1,715 разово"
      },
      {
        "name": "Зберігання аудиту, 12 місяців",
        "desc": "",
        "price": "$1 /нод/міс"
      },
      {
        "name": "Enterprise",
        "desc": "Наш модуль усередині вашого периметра.",
        "price": "за договором"
      }
    ]
  },
  "sr": {
    "h": "Po porudžbini",
    "lead": "Provere koje pokrećete kada odlučite, i Enterprise.",
    "addons": [
      {
        "name": "Revizija servera",
        "desc": "α-Tester provere na radnom nodu",
        "price": "$105 jednokratno"
      },
      {
        "name": "Test ranjivosti",
        "desc": "α-Tester provere na radnom nodu",
        "price": "$525 jednokratno"
      },
      {
        "name": "Kompletan paket",
        "desc": "α-Tester provere na radnom nodu",
        "price": "$1,715 jednokratno"
      },
      {
        "name": "Čuvanje revizije, 12 meseci",
        "desc": "",
        "price": "$1 /nod/mes"
      },
      {
        "name": "Enterprise",
        "desc": "Naš modul unutar vašeg perimetra.",
        "price": "po ugovoru"
      }
    ]
  },
  "pt": {
    "h": "Sob encomenda",
    "lead": "Verificações que você executa quando decidir, e o Enterprise.",
    "addons": [
      {
        "name": "Auditoria do servidor",
        "desc": "Verificações do α-Tester em um nó em produção",
        "price": "$105 único"
      },
      {
        "name": "Teste de vulnerabilidades",
        "desc": "Verificações do α-Tester em um nó em produção",
        "price": "$525 único"
      },
      {
        "name": "Pacote completo",
        "desc": "Verificações do α-Tester em um nó em produção",
        "price": "$1,715 único"
      },
      {
        "name": "Armazenamento da auditoria, 12 meses",
        "desc": "",
        "price": "$1 /nó/mês"
      },
      {
        "name": "Enterprise",
        "desc": "Nosso módulo dentro do seu perímetro.",
        "price": "por contrato"
      }
    ]
  },
  "hi": {
    "h": "ऑर्डर पर",
    "lead": "जाँचें जो आप अपने निर्णय पर चलाते हैं, और Enterprise।",
    "addons": [
      {
        "name": "सर्वर ऑडिट",
        "desc": "चालू नोड पर α-Tester जाँचें",
        "price": "$105 एक बार"
      },
      {
        "name": "भेद्यता परीक्षण",
        "desc": "चालू नोड पर α-Tester जाँचें",
        "price": "$525 एक बार"
      },
      {
        "name": "पूर्ण पैकेज",
        "desc": "चालू नोड पर α-Tester जाँचें",
        "price": "$1,715 एक बार"
      },
      {
        "name": "ऑडिट का भंडारण, 12 माह",
        "desc": "",
        "price": "$1 /नोड/माह"
      },
      {
        "name": "Enterprise",
        "desc": "हमारा मॉड्यूल आपके परिधि के भीतर।",
        "price": "अनुबंध के अनुसार"
      }
    ]
  },
  "tr": {
    "h": "Sipariş üzerine",
    "lead": "Siz karar verdiğinizde çalıştırdığınız kontroller ve Enterprise.",
    "addons": [
      {
        "name": "Sunucu denetimi",
        "desc": "Çalışan düğümde α-Tester kontrolleri",
        "price": "$105 tek seferlik"
      },
      {
        "name": "Güvenlik açığı testi",
        "desc": "Çalışan düğümde α-Tester kontrolleri",
        "price": "$525 tek seferlik"
      },
      {
        "name": "Tam paket",
        "desc": "Çalışan düğümde α-Tester kontrolleri",
        "price": "$1,715 tek seferlik"
      },
      {
        "name": "Denetim saklama, 12 ay",
        "desc": "",
        "price": "$1 /düğüm/ay"
      },
      {
        "name": "Enterprise",
        "desc": "Modülümüz sizin çevrenizin içinde.",
        "price": "sözleşmeyle"
      }
    ]
  },
  "ar": {
    "h": "حسب الطلب",
    "lead": "فحوص تشغّلها متى شئت، وEnterprise.",
    "addons": [
      {
        "name": "تدقيق الخادم",
        "desc": "فحوص α-Tester على عقدة عاملة",
        "price": "$105 مرة واحدة"
      },
      {
        "name": "اختبار الثغرات",
        "desc": "فحوص α-Tester على عقدة عاملة",
        "price": "$525 مرة واحدة"
      },
      {
        "name": "الحزمة الكاملة",
        "desc": "فحوص α-Tester على عقدة عاملة",
        "price": "$1,715 مرة واحدة"
      },
      {
        "name": "تخزين التدقيق، 12 شهرًا",
        "desc": "",
        "price": "$1 /عقدة/شهر"
      },
      {
        "name": "Enterprise",
        "desc": "وحدتنا داخل محيطك.",
        "price": "بموجب عقد"
      }
    ]
  },
  "el": {
    "h": "Κατόπιν παραγγελίας",
    "lead": "Έλεγχοι που εκτελείτε όταν αποφασίσετε, και Enterprise.",
    "addons": [
      {
        "name": "Έλεγχος διακομιστή",
        "desc": "Έλεγχοι α-Tester σε λειτουργικό κόμβο",
        "price": "$105 εφάπαξ"
      },
      {
        "name": "Έλεγχος ευπαθειών",
        "desc": "Έλεγχοι α-Tester σε λειτουργικό κόμβο",
        "price": "$525 εφάπαξ"
      },
      {
        "name": "Πλήρες πακέτο",
        "desc": "Έλεγχοι α-Tester σε λειτουργικό κόμβο",
        "price": "$1,715 εφάπαξ"
      },
      {
        "name": "Αποθήκευση ελέγχου, 12 μήνες",
        "desc": "",
        "price": "$1 /κόμβο/μήνα"
      },
      {
        "name": "Enterprise",
        "desc": "Η μονάδα μας εντός της περιμέτρου σας.",
        "price": "βάσει σύμβασης"
      }
    ]
  }
};

export default function BillingAddons() {
  const { locale } = useLocale();
  const d = DATA[locale] ?? DATA.en;

  return (
    <section className="border-b border-white/5 py-16">
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">{d.h}</h2>
        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-white/80">{d.lead}</p>

        <div className="grid gap-3 md:grid-cols-2">
          {d.addons.map((a) => (
            <div key={a.name} className="min-w-0 rounded-xl border border-white/10 bg-white/5 px-4 py-4 sm:px-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="min-w-0 break-words font-semibold text-white">{a.name}</span>
                <span className="text-sm font-bold text-cyan-300">{a.price}</span>
              </div>
              {a.desc && <p className="mt-1 text-sm text-white/55">{a.desc}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
