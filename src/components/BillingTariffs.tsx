'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';

type Item = { name: string; desc?: string; price: string; unit?: string; hot?: boolean };
type Group = { title: string; note?: string; items: Item[] };
type Data = { h: string; lead: string; groups: Group[] };

// α-Cloud tariffs: one-off, Kubernetes, attacks and incidents. Node-level monthly prices live in BillingModes.
// Prices are constant across locales; only copy is translated. Source of truth: billing + owner 2026-12-03.
const DATA: Record<string, Data> = {
  "en": {
    "h": "Pay-as-you-go",
    "lead": "All plans are pay-as-you-go: services are charged from one prepaid wallet per user, shared by α-Cloud and AI Studio. α-Cloud works with companies under a contract; top up the wallet by card or bank transfer against an invoice.",
    "groups": [
      {
        "title": "Connecting a node",
        "items": [
          {
            "name": "Connect a node — Automation",
            "desc": "Includes the initial α-Tester test; we fix critical and high findings before the start.",
            "price": "$150",
            "unit": "one-off",
            "hot": true
          },
          {
            "name": "Connect a node — Monitoring",
            "price": "$50",
            "unit": "one-off"
          },
          {
            "name": "Test at connection in Monitoring (optional)",
            "price": "$100",
            "unit": "one-off"
          },
          {
            "name": "Reconnect Monitoring → Automation",
            "price": "$100",
            "unit": "/node"
          },
          {
            "name": "Refundable project deposit",
            "desc": "$200 per Automation node, $50 per Monitoring node.",
            "price": "$200 / $50",
            "unit": "/node"
          }
        ]
      },
      {
        "title": "Monitoring: on request",
        "note": "The “α-Cloud” button fixes a specific problem on request. In Automation, fixes and deploys are included in the plan.",
        "items": [
          {
            "name": "Fix — simple",
            "price": "$50",
            "unit": "/fix"
          },
          {
            "name": "Fix — medium",
            "price": "$150",
            "unit": "/fix"
          },
          {
            "name": "Fix — complex",
            "price": "$300",
            "unit": "/fix"
          },
          {
            "name": "Deploy on order",
            "desc": "Refunded if rolled back or failed.",
            "price": "$50",
            "unit": "/order"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Prices: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Base node — Monitoring",
            "price": "$20 / $30 / $40",
            "unit": "/node/mo"
          },
          {
            "name": "Base node — Automation",
            "price": "$200 / $200 / $400",
            "unit": "/node/mo",
            "hot": true
          },
          {
            "name": "Nodes beyond the base",
            "desc": "Hourly: monthly price ÷ 730 (≈ $0.27 per node-hour in Automation Sysadmin). A partial hour counts as a full one; debited once a day.",
            "price": "≈ $0.27",
            "unit": "/node-hour"
          },
          {
            "name": "Cluster connection",
            "desc": "Per base node, Automation; the cluster test is included.",
            "price": "$120",
            "unit": "/node"
          },
          {
            "name": "Cluster audit",
            "price": "$84",
            "unit": "/node"
          },
          {
            "name": "Reconnect Monitoring → Automation",
            "price": "$100",
            "unit": "/base node"
          },
          {
            "name": "Cluster deposit",
            "desc": "Up to 3 nodes $500 · 4–8 nodes $1,000 · over 8 nodes $1,500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Attacks beyond the quota",
        "note": "The ITDR plan includes 1 repelled attack per month. Protection during an attack is never switched off, even if the wallet is empty.",
        "items": [
          {
            "name": "Single attack",
            "price": "$500",
            "unit": "/attack"
          },
          {
            "name": "Persistent attack",
            "price": "$1,500",
            "unit": "/attack"
          },
          {
            "name": "Lateral movement",
            "price": "$5,000",
            "unit": "/attack"
          },
          {
            "name": "Full compromise",
            "price": "$10,000",
            "unit": "/attack"
          },
          {
            "name": "AI attack",
            "desc": "$20,000 for the first node, $10,000 for each next node (per 24 h).",
            "price": "$20,000 / $10,000",
            "unit": "/node"
          }
        ]
      },
      {
        "title": "After containment — your call",
        "note": "Kicks in after ITDR containment. You decide and pay per step.",
        "items": [
          {
            "name": "Investigation",
            "price": "$750",
            "unit": "/incident"
          },
          {
            "name": "Investigation & response",
            "price": "+$1,500",
            "unit": "/incident"
          },
          {
            "name": "Recovery — small",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Recovery — medium",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Recovery — large",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "ru": {
    "h": "Оплата по факту (PAYG)",
    "lead": "Все тарифы — оплата по факту: услуги списываются с единого предоплаченного кошелька пользователя, общего для α-Cloud и AI Studio. α-Cloud работает с компаниями по договору; кошелёк пополняется картой или банковским переводом по счёту.",
    "groups": [
      {
        "title": "Подключение нода",
        "items": [
          {
            "name": "Подключение нода — Автоматизация",
            "desc": "Включает начальный тест α-Tester; критичные и высокие находки исправляем мы до старта.",
            "price": "$150",
            "unit": "разово",
            "hot": true
          },
          {
            "name": "Подключение нода — Мониторинг",
            "price": "$50",
            "unit": "разово"
          },
          {
            "name": "Тест при подключении в мониторинге (по желанию)",
            "price": "$100",
            "unit": "разово"
          },
          {
            "name": "Переподключение Мониторинг → Автоматизация",
            "price": "$100",
            "unit": "/нод"
          },
          {
            "name": "Возвратный депозит проекта",
            "desc": "$200 за нод Автоматизации, $50 за нод Мониторинга.",
            "price": "$200 / $50",
            "unit": "/нод"
          }
        ]
      },
      {
        "title": "Мониторинг: по запросу",
        "note": "Кнопка «α-Cloud» исправляет конкретную проблему по запросу. В Автоматизации исправления и деплой входят в тариф.",
        "items": [
          {
            "name": "Исправление — simple",
            "price": "$50",
            "unit": "/исправление"
          },
          {
            "name": "Исправление — medium",
            "price": "$150",
            "unit": "/исправление"
          },
          {
            "name": "Исправление — complex",
            "price": "$300",
            "unit": "/исправление"
          },
          {
            "name": "Деплой по заказу",
            "desc": "Возврат при откате или сбое.",
            "price": "$50",
            "unit": "/заказ"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Цены: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Нод базы — Мониторинг",
            "price": "$20 / $30 / $40",
            "unit": "/нод/мес"
          },
          {
            "name": "Нод базы — Автоматизация",
            "price": "$200 / $200 / $400",
            "unit": "/нод/мес",
            "hot": true
          },
          {
            "name": "Ноды сверх базы",
            "desc": "Почасово: месячная цена ÷ 730 (≈ $0.27 за нод-час в Автоматизации Sysadmin). Неполный час считается целым; списание раз в сутки.",
            "price": "≈ $0.27",
            "unit": "/нод-час"
          },
          {
            "name": "Подключение кластера",
            "desc": "За нод базы, Автоматизация; тест кластера входит.",
            "price": "$120",
            "unit": "/нод"
          },
          {
            "name": "Аудит кластера",
            "price": "$84",
            "unit": "/нод"
          },
          {
            "name": "Переподключение Мониторинг → Автоматизация",
            "price": "$100",
            "unit": "/нод базы"
          },
          {
            "name": "Депозит кластера",
            "desc": "До 3 нодов $500 · 4–8 нодов $1,000 · больше 8 нодов $1,500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Атаки сверх квоты",
        "note": "В тариф ITDR входит 1 отражённая атака в месяц. Защита во время атаки не выключается никогда, даже если на кошельке нет денег.",
        "items": [
          {
            "name": "Одиночная атака",
            "price": "$500",
            "unit": "/атака"
          },
          {
            "name": "Устойчивая атака",
            "price": "$1,500",
            "unit": "/атака"
          },
          {
            "name": "Горизонтальное перемещение",
            "price": "$5,000",
            "unit": "/атака"
          },
          {
            "name": "Полная компрометация",
            "price": "$10,000",
            "unit": "/атака"
          },
          {
            "name": "Атака ИИ",
            "desc": "$20,000 за первый нод, $10,000 за каждый следующий нод (за 24 ч).",
            "price": "$20,000 / $10,000",
            "unit": "/нод"
          }
        ]
      },
      {
        "title": "После сдерживания — по вашему решению",
        "note": "Начинается после сдерживания ITDR. Решаете и платите за каждый шаг вы.",
        "items": [
          {
            "name": "Расследование",
            "price": "$750",
            "unit": "/инцидент"
          },
          {
            "name": "Расследование и реагирование",
            "price": "+$1,500",
            "unit": "/инцидент"
          },
          {
            "name": "Восстановление — small",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Восстановление — medium",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Восстановление — large",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "zh": {
    "h": "按實際用量付費",
    "lead": "所有方案均按實際用量付費：服務費用從每位使用者的同一個預付錢包中扣除，α-Cloud 與 AI Studio 共用該錢包。α-Cloud 與企業簽約合作；錢包可透過銀行卡，或憑發票以銀行轉帳儲值。",
    "groups": [
      {
        "title": "節點接入",
        "items": [
          {
            "name": "接入節點——自動化",
            "desc": "含 α-Tester 初始測試；啟動前由我們修復嚴重與高風險發現。",
            "price": "$150",
            "unit": "一次性",
            "hot": true
          },
          {
            "name": "接入節點——監控",
            "price": "$50",
            "unit": "一次性"
          },
          {
            "name": "監控接入時測試（選配）",
            "price": "$100",
            "unit": "一次性"
          },
          {
            "name": "重新接入：監控 → 自動化",
            "price": "$100",
            "unit": "/節點"
          },
          {
            "name": "可退還的專案押金",
            "desc": "自動化節點每個 $200，監控節點每個 $50。",
            "price": "$200 / $50",
            "unit": "/節點"
          }
        ]
      },
      {
        "title": "監控：依需求",
        "note": "「α-Cloud」按鈕可依需求修復特定問題。自動化模式下，修復與部署均已包含在方案內。",
        "items": [
          {
            "name": "修復——簡單",
            "price": "$50",
            "unit": "/次修復"
          },
          {
            "name": "修復——中等",
            "price": "$150",
            "unit": "/次修復"
          },
          {
            "name": "修復——複雜",
            "price": "$300",
            "unit": "/次修復"
          },
          {
            "name": "依訂單部署",
            "desc": "回滾或失敗時退款。",
            "price": "$50",
            "unit": "/單"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "價格依序為：Sysadmin／ITDR／Full。",
        "items": [
          {
            "name": "基礎節點——監控",
            "price": "$20 / $30 / $40",
            "unit": "/節點/月"
          },
          {
            "name": "基礎節點——自動化",
            "price": "$200 / $200 / $400",
            "unit": "/節點/月",
            "hot": true
          },
          {
            "name": "超出基礎的節點",
            "desc": "按小時計費：月價 ÷ 730（自動化 Sysadmin 約 $0.27／節點小時）。不足一小時以一小時計；每日扣款一次。",
            "price": "≈ $0.27",
            "unit": "/節點小時"
          },
          {
            "name": "叢集接入",
            "desc": "每個基礎節點（自動化）；含叢集測試。",
            "price": "$120",
            "unit": "/節點"
          },
          {
            "name": "叢集稽核",
            "price": "$84",
            "unit": "/節點"
          },
          {
            "name": "重新接入：監控 → 自動化",
            "price": "$100",
            "unit": "/基礎節點"
          },
          {
            "name": "叢集押金",
            "desc": "最多 3 個節點 $500 · 4–8 個 $1,000 · 超過 8 個 $1,500。",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "超出額度的攻擊",
        "note": "ITDR 方案每月包含 1 次已擊退的攻擊。攻擊期間的防護絕不會關閉，即使錢包餘額不足。",
        "items": [
          {
            "name": "單一攻擊",
            "price": "$500",
            "unit": "/次攻擊"
          },
          {
            "name": "持續性攻擊",
            "price": "$1,500",
            "unit": "/次攻擊"
          },
          {
            "name": "橫向移動",
            "price": "$5,000",
            "unit": "/次攻擊"
          },
          {
            "name": "完全入侵",
            "price": "$10,000",
            "unit": "/次攻擊"
          },
          {
            "name": "AI 攻擊",
            "desc": "首個節點 $20,000，其後每個節點 $10,000（每 24 小時）。",
            "price": "$20,000 / $10,000",
            "unit": "/節點"
          }
        ]
      },
      {
        "title": "遏制之後——由您決定",
        "note": "於 ITDR 遏制後啟動。每一步由您決定並付費。",
        "items": [
          {
            "name": "調查",
            "price": "$750",
            "unit": "/事件"
          },
          {
            "name": "調查與回應",
            "price": "+$1,500",
            "unit": "/事件"
          },
          {
            "name": "復原——小",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "復原——中",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "復原——大",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "fr": {
    "h": "Paiement à l'usage",
    "lead": "Tous les plans sont facturés à l'usage : les services sont débités d'un portefeuille prépayé unique par utilisateur, partagé par α-Cloud et AI Studio. α-Cloud travaille avec les entreprises sous contrat ; rechargez le portefeuille par carte ou par virement bancaire sur facture.",
    "groups": [
      {
        "title": "Connexion d'un nœud",
        "items": [
          {
            "name": "Connexion d'un nœud — Automatisation",
            "desc": "Comprend le test initial α-Tester ; nous corrigeons les failles critiques et élevées avant le démarrage.",
            "price": "$150",
            "unit": "unique",
            "hot": true
          },
          {
            "name": "Connexion d'un nœud — Surveillance",
            "price": "$50",
            "unit": "unique"
          },
          {
            "name": "Test à la connexion en surveillance (facultatif)",
            "price": "$100",
            "unit": "unique"
          },
          {
            "name": "Reconnexion Surveillance → Automatisation",
            "price": "$100",
            "unit": "/nœud"
          },
          {
            "name": "Dépôt de projet remboursable",
            "desc": "$200 par nœud Automatisation, $50 par nœud Surveillance.",
            "price": "$200 / $50",
            "unit": "/nœud"
          }
        ]
      },
      {
        "title": "Surveillance : à la demande",
        "note": "Le bouton « α-Cloud » corrige un problème précis à la demande. En Automatisation, corrections et déploiements sont inclus dans le plan.",
        "items": [
          {
            "name": "Correction — simple",
            "price": "$50",
            "unit": "/correction"
          },
          {
            "name": "Correction — moyenne",
            "price": "$150",
            "unit": "/correction"
          },
          {
            "name": "Correction — complexe",
            "price": "$300",
            "unit": "/correction"
          },
          {
            "name": "Déploiement sur commande",
            "desc": "Remboursé en cas de retour arrière ou d'échec.",
            "price": "$50",
            "unit": "/commande"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Prix : Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Nœud de base — Surveillance",
            "price": "$20 / $30 / $40",
            "unit": "/nœud/mois"
          },
          {
            "name": "Nœud de base — Automatisation",
            "price": "$200 / $200 / $400",
            "unit": "/nœud/mois",
            "hot": true
          },
          {
            "name": "Nœuds au-delà de la base",
            "desc": "À l'heure : prix mensuel ÷ 730 (≈ 0,27 $ par nœud-heure en Automatisation Sysadmin). Toute heure entamée est comptée en entier ; débit une fois par jour.",
            "price": "≈ $0.27",
            "unit": "/nœud-heure"
          },
          {
            "name": "Connexion du cluster",
            "desc": "Par nœud de base, Automatisation ; le test du cluster est inclus.",
            "price": "$120",
            "unit": "/nœud"
          },
          {
            "name": "Audit du cluster",
            "price": "$84",
            "unit": "/nœud"
          },
          {
            "name": "Reconnexion Surveillance → Automatisation",
            "price": "$100",
            "unit": "/nœud de base"
          },
          {
            "name": "Dépôt du cluster",
            "desc": "Jusqu'à 3 nœuds 500 $ · 4–8 nœuds 1 000 $ · plus de 8 nœuds 1 500 $.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Attaques au-delà du quota",
        "note": "Le plan ITDR inclut 1 attaque repoussée par mois. La protection pendant une attaque n'est jamais coupée, même si le portefeuille est vide.",
        "items": [
          {
            "name": "Attaque isolée",
            "price": "$500",
            "unit": "/attaque"
          },
          {
            "name": "Attaque persistante",
            "price": "$1,500",
            "unit": "/attaque"
          },
          {
            "name": "Mouvement latéral",
            "price": "$5,000",
            "unit": "/attaque"
          },
          {
            "name": "Compromission totale",
            "price": "$10,000",
            "unit": "/attaque"
          },
          {
            "name": "Attaque par IA",
            "desc": "20 000 $ pour le premier nœud, 10 000 $ pour chaque nœud suivant (par 24 h).",
            "price": "$20,000 / $10,000",
            "unit": "/nœud"
          }
        ]
      },
      {
        "title": "Après le confinement — à vous de décider",
        "note": "Intervient après le confinement ITDR. Vous décidez et payez chaque étape.",
        "items": [
          {
            "name": "Enquête",
            "price": "$750",
            "unit": "/incident"
          },
          {
            "name": "Enquête et réponse",
            "price": "+$1,500",
            "unit": "/incident"
          },
          {
            "name": "Restauration — petite",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Restauration — moyenne",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Restauration — grande",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "de": {
    "h": "Abrechnung nach Verbrauch",
    "lead": "Alle Tarife werden nach Verbrauch abgerechnet: Leistungen werden von einem vorausbezahlten Wallet pro Nutzer abgebucht, das α-Cloud und AI Studio gemeinsam nutzen. α-Cloud arbeitet mit Unternehmen auf Vertragsbasis; das Wallet laden Sie per Karte oder per Banküberweisung gegen Rechnung auf.",
    "groups": [
      {
        "title": "Node anbinden",
        "items": [
          {
            "name": "Node anbinden — Automatisierung",
            "desc": "Enthält den ersten α-Tester-Test; kritische und hohe Befunde beheben wir vor dem Start.",
            "price": "$150",
            "unit": "einmalig",
            "hot": true
          },
          {
            "name": "Node anbinden — Monitoring",
            "price": "$50",
            "unit": "einmalig"
          },
          {
            "name": "Test beim Anbinden im Monitoring (optional)",
            "price": "$100",
            "unit": "einmalig"
          },
          {
            "name": "Umstellung Monitoring → Automatisierung",
            "price": "$100",
            "unit": "/Node"
          },
          {
            "name": "Erstattbare Projektkaution",
            "desc": "$200 pro Automatisierungs-Node, $50 pro Monitoring-Node.",
            "price": "$200 / $50",
            "unit": "/Node"
          }
        ]
      },
      {
        "title": "Monitoring: auf Anfrage",
        "note": "Die Schaltfläche „α-Cloud“ behebt auf Anfrage ein konkretes Problem. In der Automatisierung sind Korrekturen und Deployments im Tarif enthalten.",
        "items": [
          {
            "name": "Fix — einfach",
            "price": "$50",
            "unit": "/Fix"
          },
          {
            "name": "Fix — mittel",
            "price": "$150",
            "unit": "/Fix"
          },
          {
            "name": "Fix — komplex",
            "price": "$300",
            "unit": "/Fix"
          },
          {
            "name": "Deployment auf Bestellung",
            "desc": "Rückerstattung bei Rollback oder Fehlschlag.",
            "price": "$50",
            "unit": "/Auftrag"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Preise: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Basis-Node — Monitoring",
            "price": "$20 / $30 / $40",
            "unit": "/Node/Monat"
          },
          {
            "name": "Basis-Node — Automatisierung",
            "price": "$200 / $200 / $400",
            "unit": "/Node/Monat",
            "hot": true
          },
          {
            "name": "Nodes über die Basis hinaus",
            "desc": "Stündlich: Monatspreis ÷ 730 (≈ $0,27 pro Node-Stunde in Automatisierung Sysadmin). Angefangene Stunden zählen voll; Abbuchung einmal täglich.",
            "price": "≈ $0.27",
            "unit": "/Node-Stunde"
          },
          {
            "name": "Cluster anbinden",
            "desc": "Pro Basis-Node, Automatisierung; Cluster-Test inklusive.",
            "price": "$120",
            "unit": "/Node"
          },
          {
            "name": "Cluster-Audit",
            "price": "$84",
            "unit": "/Node"
          },
          {
            "name": "Umstellung Monitoring → Automatisierung",
            "price": "$100",
            "unit": "/Basis-Node"
          },
          {
            "name": "Cluster-Kaution",
            "desc": "Bis 3 Nodes $500 · 4–8 Nodes $1.000 · über 8 Nodes $1.500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Angriffe über das Kontingent hinaus",
        "note": "Der ITDR-Tarif enthält 1 abgewehrten Angriff pro Monat. Der Schutz während eines Angriffs wird nie abgeschaltet, auch bei leerem Wallet.",
        "items": [
          {
            "name": "Einzelangriff",
            "price": "$500",
            "unit": "/Angriff"
          },
          {
            "name": "Persistenter Angriff",
            "price": "$1,500",
            "unit": "/Angriff"
          },
          {
            "name": "Laterale Bewegung",
            "price": "$5,000",
            "unit": "/Angriff"
          },
          {
            "name": "Vollständige Kompromittierung",
            "price": "$10,000",
            "unit": "/Angriff"
          },
          {
            "name": "KI-Angriff",
            "desc": "$20.000 für den ersten Node, $10.000 für jeden weiteren Node (pro 24 h).",
            "price": "$20,000 / $10,000",
            "unit": "/Node"
          }
        ]
      },
      {
        "title": "Nach der Eindämmung — Ihre Entscheidung",
        "note": "Beginnt nach der ITDR-Eindämmung. Sie entscheiden und zahlen pro Schritt.",
        "items": [
          {
            "name": "Untersuchung",
            "price": "$750",
            "unit": "/Vorfall"
          },
          {
            "name": "Untersuchung und Reaktion",
            "price": "+$1,500",
            "unit": "/Vorfall"
          },
          {
            "name": "Wiederherstellung — klein",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Wiederherstellung — mittel",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Wiederherstellung — groß",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "es": {
    "h": "Pago por uso",
    "lead": "Todos los planes son de pago por uso: los servicios se cobran de un monedero prepago por usuario, compartido por α-Cloud y AI Studio. α-Cloud trabaja con empresas bajo contrato; recargue el monedero con tarjeta o transferencia bancaria contra factura.",
    "groups": [
      {
        "title": "Conexión de un nodo",
        "items": [
          {
            "name": "Conexión de nodo — Automatización",
            "desc": "Incluye la prueba inicial de α-Tester; corregimos los hallazgos críticos y altos antes del inicio.",
            "price": "$150",
            "unit": "único",
            "hot": true
          },
          {
            "name": "Conexión de nodo — Monitorización",
            "price": "$50",
            "unit": "único"
          },
          {
            "name": "Prueba al conectar en monitorización (opcional)",
            "price": "$100",
            "unit": "único"
          },
          {
            "name": "Reconexión Monitorización → Automatización",
            "price": "$100",
            "unit": "/nodo"
          },
          {
            "name": "Depósito de proyecto reembolsable",
            "desc": "$200 por nodo de Automatización, $50 por nodo de Monitorización.",
            "price": "$200 / $50",
            "unit": "/nodo"
          }
        ]
      },
      {
        "title": "Monitorización: bajo petición",
        "note": "El botón «α-Cloud» corrige un problema concreto bajo petición. En Automatización, las correcciones y los despliegues están incluidos en el plan.",
        "items": [
          {
            "name": "Corrección — simple",
            "price": "$50",
            "unit": "/corrección"
          },
          {
            "name": "Corrección — media",
            "price": "$150",
            "unit": "/corrección"
          },
          {
            "name": "Corrección — compleja",
            "price": "$300",
            "unit": "/corrección"
          },
          {
            "name": "Despliegue por encargo",
            "desc": "Reembolso en caso de reversión o fallo.",
            "price": "$50",
            "unit": "/pedido"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Precios: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Nodo base — Monitorización",
            "price": "$20 / $30 / $40",
            "unit": "/nodo/mes"
          },
          {
            "name": "Nodo base — Automatización",
            "price": "$200 / $200 / $400",
            "unit": "/nodo/mes",
            "hot": true
          },
          {
            "name": "Nodos por encima de la base",
            "desc": "Por horas: precio mensual ÷ 730 (≈ $0,27 por nodo-hora en Automatización Sysadmin). La hora incompleta cuenta como entera; cobro una vez al día.",
            "price": "≈ $0.27",
            "unit": "/nodo-hora"
          },
          {
            "name": "Conexión del clúster",
            "desc": "Por nodo base, Automatización; incluye la prueba del clúster.",
            "price": "$120",
            "unit": "/nodo"
          },
          {
            "name": "Auditoría del clúster",
            "price": "$84",
            "unit": "/nodo"
          },
          {
            "name": "Reconexión Monitorización → Automatización",
            "price": "$100",
            "unit": "/nodo base"
          },
          {
            "name": "Depósito del clúster",
            "desc": "Hasta 3 nodos $500 · 4–8 nodos $1,000 · más de 8 nodos $1,500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Ataques por encima de la cuota",
        "note": "El plan ITDR incluye 1 ataque repelido al mes. La protección durante un ataque nunca se desactiva, ni siquiera con el monedero vacío.",
        "items": [
          {
            "name": "Ataque único",
            "price": "$500",
            "unit": "/ataque"
          },
          {
            "name": "Ataque persistente",
            "price": "$1,500",
            "unit": "/ataque"
          },
          {
            "name": "Movimiento lateral",
            "price": "$5,000",
            "unit": "/ataque"
          },
          {
            "name": "Compromiso total",
            "price": "$10,000",
            "unit": "/ataque"
          },
          {
            "name": "Ataque de IA",
            "desc": "$20,000 por el primer nodo, $10,000 por cada nodo siguiente (por 24 h).",
            "price": "$20,000 / $10,000",
            "unit": "/nodo"
          }
        ]
      },
      {
        "title": "Tras la contención — usted decide",
        "note": "Entra en juego tras la contención de ITDR. Usted decide y paga cada paso.",
        "items": [
          {
            "name": "Investigación",
            "price": "$750",
            "unit": "/incidente"
          },
          {
            "name": "Investigación y respuesta",
            "price": "+$1,500",
            "unit": "/incidente"
          },
          {
            "name": "Recuperación — pequeña",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Recuperación — media",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Recuperación — grande",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "it": {
    "h": "A consumo",
    "lead": "Tutti i piani sono a consumo: i servizi vengono addebitati da un portafoglio prepagato per utente, condiviso da α-Cloud e AI Studio. α-Cloud lavora con le aziende sotto contratto; il portafoglio si ricarica con carta o bonifico bancario su fattura.",
    "groups": [
      {
        "title": "Connessione di un nodo",
        "items": [
          {
            "name": "Connessione nodo — Automazione",
            "desc": "Include il test iniziale α-Tester; correggiamo noi i rilievi critici e alti prima dell'avvio.",
            "price": "$150",
            "unit": "una tantum",
            "hot": true
          },
          {
            "name": "Connessione nodo — Monitoraggio",
            "price": "$50",
            "unit": "una tantum"
          },
          {
            "name": "Test alla connessione in monitoraggio (facoltativo)",
            "price": "$100",
            "unit": "una tantum"
          },
          {
            "name": "Riconnessione Monitoraggio → Automazione",
            "price": "$100",
            "unit": "/nodo"
          },
          {
            "name": "Deposito di progetto rimborsabile",
            "desc": "$200 per nodo Automazione, $50 per nodo Monitoraggio.",
            "price": "$200 / $50",
            "unit": "/nodo"
          }
        ]
      },
      {
        "title": "Monitoraggio: su richiesta",
        "note": "Il pulsante «α-Cloud» corregge un problema specifico su richiesta. In Automazione, correzioni e deploy sono inclusi nel piano.",
        "items": [
          {
            "name": "Correzione — semplice",
            "price": "$50",
            "unit": "/correzione"
          },
          {
            "name": "Correzione — media",
            "price": "$150",
            "unit": "/correzione"
          },
          {
            "name": "Correzione — complessa",
            "price": "$300",
            "unit": "/correzione"
          },
          {
            "name": "Deploy su ordinazione",
            "desc": "Rimborso in caso di rollback o errore.",
            "price": "$50",
            "unit": "/ordine"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Prezzi: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Nodo base — Monitoraggio",
            "price": "$20 / $30 / $40",
            "unit": "/nodo/mese"
          },
          {
            "name": "Nodo base — Automazione",
            "price": "$200 / $200 / $400",
            "unit": "/nodo/mese",
            "hot": true
          },
          {
            "name": "Nodi oltre la base",
            "desc": "A ore: prezzo mensile ÷ 730 (≈ $0,27 per nodo-ora in Automazione Sysadmin). L'ora incompleta conta come intera; addebito una volta al giorno.",
            "price": "≈ $0.27",
            "unit": "/nodo-ora"
          },
          {
            "name": "Connessione del cluster",
            "desc": "Per nodo base, Automazione; test del cluster incluso.",
            "price": "$120",
            "unit": "/nodo"
          },
          {
            "name": "Audit del cluster",
            "price": "$84",
            "unit": "/nodo"
          },
          {
            "name": "Riconnessione Monitoraggio → Automazione",
            "price": "$100",
            "unit": "/nodo base"
          },
          {
            "name": "Deposito del cluster",
            "desc": "Fino a 3 nodi $500 · 4–8 nodi $1.000 · oltre 8 nodi $1.500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Attacchi oltre la quota",
        "note": "Il piano ITDR include 1 attacco respinto al mese. La protezione durante un attacco non si disattiva mai, nemmeno con il portafoglio vuoto.",
        "items": [
          {
            "name": "Attacco singolo",
            "price": "$500",
            "unit": "/attacco"
          },
          {
            "name": "Attacco persistente",
            "price": "$1,500",
            "unit": "/attacco"
          },
          {
            "name": "Movimento laterale",
            "price": "$5,000",
            "unit": "/attacco"
          },
          {
            "name": "Compromissione totale",
            "price": "$10,000",
            "unit": "/attacco"
          },
          {
            "name": "Attacco con IA",
            "desc": "$20.000 per il primo nodo, $10.000 per ogni nodo successivo (ogni 24 h).",
            "price": "$20,000 / $10,000",
            "unit": "/nodo"
          }
        ]
      },
      {
        "title": "Dopo il contenimento — decidete voi",
        "note": "Scatta dopo il contenimento ITDR. Decidete e pagate ogni passo.",
        "items": [
          {
            "name": "Indagine",
            "price": "$750",
            "unit": "/incidente"
          },
          {
            "name": "Indagine e risposta",
            "price": "+$1,500",
            "unit": "/incidente"
          },
          {
            "name": "Ripristino — piccolo",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Ripristino — medio",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Ripristino — grande",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "ja": {
    "h": "従量課金",
    "lead": "すべてのプランは従量課金です。サービス料金は、ユーザーごとに1つのプリペイド・ウォレットから差し引かれ、α-Cloud と AI Studio で共通です。α-Cloud は企業と契約のうえで提供され、ウォレットへはカード、または請求書に基づく銀行振込でチャージできます。",
    "groups": [
      {
        "title": "ノードの接続",
        "items": [
          {
            "name": "ノード接続——自動化",
            "desc": "初回の α-Tester テストを含みます。重大・高リスクの指摘事項は開始前に当社が修正します。",
            "price": "$150",
            "unit": "1回のみ",
            "hot": true
          },
          {
            "name": "ノード接続——監視",
            "price": "$50",
            "unit": "1回のみ"
          },
          {
            "name": "監視での接続時テスト（任意）",
            "price": "$100",
            "unit": "1回のみ"
          },
          {
            "name": "再接続：監視 → 自動化",
            "price": "$100",
            "unit": "/ノード"
          },
          {
            "name": "返金可能なプロジェクト保証金",
            "desc": "自動化ノード1台あたり $200、監視ノード1台あたり $50。",
            "price": "$200 / $50",
            "unit": "/ノード"
          }
        ]
      },
      {
        "title": "監視：リクエスト対応",
        "note": "「α-Cloud」ボタンは、リクエストに応じて特定の問題を修正します。自動化では、修正とデプロイはプランに含まれます。",
        "items": [
          {
            "name": "修正——シンプル",
            "price": "$50",
            "unit": "/修正"
          },
          {
            "name": "修正——ミディアム",
            "price": "$150",
            "unit": "/修正"
          },
          {
            "name": "修正——コンプレックス",
            "price": "$300",
            "unit": "/修正"
          },
          {
            "name": "オーダーデプロイ",
            "desc": "ロールバックまたは失敗時は返金されます。",
            "price": "$50",
            "unit": "/注文"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "価格は Sysadmin／ITDR／Full の順です。",
        "items": [
          {
            "name": "基本ノード——監視",
            "price": "$20 / $30 / $40",
            "unit": "/ノード/月"
          },
          {
            "name": "基本ノード——自動化",
            "price": "$200 / $200 / $400",
            "unit": "/ノード/月",
            "hot": true
          },
          {
            "name": "基本を超えるノード",
            "desc": "時間単位：月額 ÷ 730（自動化 Sysadmin で約 $0.27／ノード時間）。1時間未満は1時間として計算し、課金は1日1回です。",
            "price": "≈ $0.27",
            "unit": "/ノード時間"
          },
          {
            "name": "クラスタ接続",
            "desc": "基本ノード1台あたり（自動化）。クラスタのテストを含みます。",
            "price": "$120",
            "unit": "/ノード"
          },
          {
            "name": "クラスタ監査",
            "price": "$84",
            "unit": "/ノード"
          },
          {
            "name": "再接続：監視 → 自動化",
            "price": "$100",
            "unit": "/基本ノード"
          },
          {
            "name": "クラスタ保証金",
            "desc": "3ノードまで $500 · 4〜8ノード $1,000 · 8ノード超 $1,500。",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "クォータ超過の攻撃",
        "note": "ITDR プランには月1回の撃退済み攻撃が含まれます。攻撃中の防御は、ウォレット残高がなくなっても決して停止しません。",
        "items": [
          {
            "name": "単発攻撃",
            "price": "$500",
            "unit": "/攻撃"
          },
          {
            "name": "持続的攻撃",
            "price": "$1,500",
            "unit": "/攻撃"
          },
          {
            "name": "ラテラルムーブメント",
            "price": "$5,000",
            "unit": "/攻撃"
          },
          {
            "name": "完全な侵害",
            "price": "$10,000",
            "unit": "/攻撃"
          },
          {
            "name": "AI による攻撃",
            "desc": "最初のノードは $20,000、以降のノードは1台あたり $10,000（24時間あたり）。",
            "price": "$20,000 / $10,000",
            "unit": "/ノード"
          }
        ]
      },
      {
        "title": "封じ込め後——ご判断はお客様次第",
        "note": "ITDR による封じ込めの後に開始します。各ステップはお客様が判断し、お支払いいただきます。",
        "items": [
          {
            "name": "調査",
            "price": "$750",
            "unit": "/インシデント"
          },
          {
            "name": "調査と対応",
            "price": "+$1,500",
            "unit": "/インシデント"
          },
          {
            "name": "復旧——小",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "復旧——中",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "復旧——大",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "uk": {
    "h": "Оплата за фактом (PAYG)",
    "lead": "Усі тарифи — оплата за фактом: послуги списуються з єдиного передоплаченого гаманця користувача, спільного для α-Cloud та AI Studio. α-Cloud працює з компаніями за договором; гаманець поповнюється карткою або банківським переказом за рахунком.",
    "groups": [
      {
        "title": "Підключення нода",
        "items": [
          {
            "name": "Підключення нода — Автоматизація",
            "desc": "Включає початковий тест α-Tester; критичні та високі знахідки виправляємо ми до старту.",
            "price": "$150",
            "unit": "разово",
            "hot": true
          },
          {
            "name": "Підключення нода — Моніторинг",
            "price": "$50",
            "unit": "разово"
          },
          {
            "name": "Тест при підключенні в моніторингу (за бажанням)",
            "price": "$100",
            "unit": "разово"
          },
          {
            "name": "Перепідключення Моніторинг → Автоматизація",
            "price": "$100",
            "unit": "/нод"
          },
          {
            "name": "Повернений депозит проєкту",
            "desc": "$200 за нод Автоматизації, $50 за нод Моніторингу.",
            "price": "$200 / $50",
            "unit": "/нод"
          }
        ]
      },
      {
        "title": "Моніторинг: на запит",
        "note": "Кнопка «α-Cloud» виправляє конкретну проблему на запит. В Автоматизації виправлення та деплой входять у тариф.",
        "items": [
          {
            "name": "Виправлення — simple",
            "price": "$50",
            "unit": "/виправлення"
          },
          {
            "name": "Виправлення — medium",
            "price": "$150",
            "unit": "/виправлення"
          },
          {
            "name": "Виправлення — complex",
            "price": "$300",
            "unit": "/виправлення"
          },
          {
            "name": "Деплой на замовлення",
            "desc": "Повернення коштів при відкаті або збої.",
            "price": "$50",
            "unit": "/замовлення"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Ціни: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Нод бази — Моніторинг",
            "price": "$20 / $30 / $40",
            "unit": "/нод/міс"
          },
          {
            "name": "Нод бази — Автоматизація",
            "price": "$200 / $200 / $400",
            "unit": "/нод/міс",
            "hot": true
          },
          {
            "name": "Ноди понад базу",
            "desc": "Погодинно: місячна ціна ÷ 730 (≈ $0.27 за нод-годину в Автоматизації Sysadmin). Неповна година рахується за повну; списання раз на добу.",
            "price": "≈ $0.27",
            "unit": "/нод-година"
          },
          {
            "name": "Підключення кластера",
            "desc": "За нод бази, Автоматизація; тест кластера входить.",
            "price": "$120",
            "unit": "/нод"
          },
          {
            "name": "Аудит кластера",
            "price": "$84",
            "unit": "/нод"
          },
          {
            "name": "Перепідключення Моніторинг → Автоматизація",
            "price": "$100",
            "unit": "/нод бази"
          },
          {
            "name": "Депозит кластера",
            "desc": "До 3 нодів $500 · 4–8 нодів $1,000 · понад 8 нодів $1,500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Атаки понад квоту",
        "note": "У тариф ITDR входить 1 відбита атака на місяць. Захист під час атаки не вимикається ніколи, навіть якщо на гаманці немає коштів.",
        "items": [
          {
            "name": "Одиночна атака",
            "price": "$500",
            "unit": "/атака"
          },
          {
            "name": "Стійка атака",
            "price": "$1,500",
            "unit": "/атака"
          },
          {
            "name": "Горизонтальне переміщення",
            "price": "$5,000",
            "unit": "/атака"
          },
          {
            "name": "Повна компрометація",
            "price": "$10,000",
            "unit": "/атака"
          },
          {
            "name": "Атака ШІ",
            "desc": "$20,000 за перший нод, $10,000 за кожен наступний нод (за 24 год).",
            "price": "$20,000 / $10,000",
            "unit": "/нод"
          }
        ]
      },
      {
        "title": "Після стримування — за вашим рішенням",
        "note": "Починається після стримування ITDR. Вирішуєте й платите за кожен крок ви.",
        "items": [
          {
            "name": "Розслідування",
            "price": "$750",
            "unit": "/інцидент"
          },
          {
            "name": "Розслідування та реагування",
            "price": "+$1,500",
            "unit": "/інцидент"
          },
          {
            "name": "Відновлення — small",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Відновлення — medium",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Відновлення — large",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "sr": {
    "h": "Plaćanje po potrošnji",
    "lead": "Svi tarifi su po potrošnji: usluge se naplaćuju iz jednog prepaid novčanika po korisniku, zajedničkog za α-Cloud i AI Studio. α-Cloud radi sa kompanijama po ugovoru; novčanik se dopunjava karticom ili bankarskim prenosom po fakturi.",
    "groups": [
      {
        "title": "Povezivanje noda",
        "items": [
          {
            "name": "Povezivanje noda — Automatizacija",
            "desc": "Uključuje početni α-Tester test; kritične i visoke nalaze ispravljamo mi pre početka.",
            "price": "$150",
            "unit": "jednokratno",
            "hot": true
          },
          {
            "name": "Povezivanje noda — Monitoring",
            "price": "$50",
            "unit": "jednokratno"
          },
          {
            "name": "Test pri povezivanju u monitoringu (opciono)",
            "price": "$100",
            "unit": "jednokratno"
          },
          {
            "name": "Ponovno povezivanje Monitoring → Automatizacija",
            "price": "$100",
            "unit": "/nod"
          },
          {
            "name": "Povratni depozit projekta",
            "desc": "$200 po nodu Automatizacije, $50 po nodu Monitoringa.",
            "price": "$200 / $50",
            "unit": "/nod"
          }
        ]
      },
      {
        "title": "Monitoring: na zahtev",
        "note": "Dugme „α-Cloud“ ispravlja konkretan problem na zahtev. U Automatizaciji su ispravke i deploy uključeni u tarifu.",
        "items": [
          {
            "name": "Ispravka — jednostavna",
            "price": "$50",
            "unit": "/ispravka"
          },
          {
            "name": "Ispravka — srednja",
            "price": "$150",
            "unit": "/ispravka"
          },
          {
            "name": "Ispravka — složena",
            "price": "$300",
            "unit": "/ispravka"
          },
          {
            "name": "Deploy po porudžbini",
            "desc": "Povraćaj novca pri vraćanju ili neuspehu.",
            "price": "$50",
            "unit": "/porudžbina"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Cene: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Bazni nod — Monitoring",
            "price": "$20 / $30 / $40",
            "unit": "/nod/mes"
          },
          {
            "name": "Bazni nod — Automatizacija",
            "price": "$200 / $200 / $400",
            "unit": "/nod/mes",
            "hot": true
          },
          {
            "name": "Nodovi preko baze",
            "desc": "Po satu: mesečna cena ÷ 730 (≈ $0,27 po nod-satu u Automatizaciji Sysadmin). Nepun sat se računa kao ceo; naplata jednom dnevno.",
            "price": "≈ $0.27",
            "unit": "/nod-sat"
          },
          {
            "name": "Povezivanje klastera",
            "desc": "Po baznom nodu, Automatizacija; test klastera je uključen.",
            "price": "$120",
            "unit": "/nod"
          },
          {
            "name": "Revizija klastera",
            "price": "$84",
            "unit": "/nod"
          },
          {
            "name": "Ponovno povezivanje Monitoring → Automatizacija",
            "price": "$100",
            "unit": "/bazni nod"
          },
          {
            "name": "Depozit klastera",
            "desc": "Do 3 noda $500 · 4–8 nodova $1,000 · više od 8 nodova $1,500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Napadi preko kvote",
        "note": "U tarifu ITDR je uključen 1 odbijen napad mesečno. Zaštita tokom napada se nikada ne isključuje, čak ni kada na novčaniku nema sredstava.",
        "items": [
          {
            "name": "Pojedinačni napad",
            "price": "$500",
            "unit": "/napad"
          },
          {
            "name": "Perzistentni napad",
            "price": "$1,500",
            "unit": "/napad"
          },
          {
            "name": "Lateralno kretanje",
            "price": "$5,000",
            "unit": "/napad"
          },
          {
            "name": "Potpuna kompromitacija",
            "price": "$10,000",
            "unit": "/napad"
          },
          {
            "name": "Napad veštačke inteligencije",
            "desc": "$20,000 za prvi nod, $10,000 za svaki sledeći nod (za 24 h).",
            "price": "$20,000 / $10,000",
            "unit": "/nod"
          }
        ]
      },
      {
        "title": "Posle obuzdavanja — vaša odluka",
        "note": "Počinje posle ITDR obuzdavanja. Vi odlučujete i plaćate svaki korak.",
        "items": [
          {
            "name": "Istraga",
            "price": "$750",
            "unit": "/incident"
          },
          {
            "name": "Istraga i odgovor",
            "price": "+$1,500",
            "unit": "/incident"
          },
          {
            "name": "Oporavak — mali",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Oporavak — srednji",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Oporavak — veliki",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "pt": {
    "h": "Pagamento por uso",
    "lead": "Todos os planos são pay-as-you-go: os serviços são cobrados de uma carteira pré-paga por usuário, compartilhada entre α-Cloud e AI Studio. A α-Cloud trabalha com empresas mediante contrato; recarregue a carteira por cartão ou transferência bancária mediante fatura.",
    "groups": [
      {
        "title": "Conexão de um nó",
        "items": [
          {
            "name": "Conexão de nó — Automação",
            "desc": "Inclui o teste inicial do α-Tester; corrigimos as descobertas críticas e altas antes do início.",
            "price": "$150",
            "unit": "único",
            "hot": true
          },
          {
            "name": "Conexão de nó — Monitoramento",
            "price": "$50",
            "unit": "único"
          },
          {
            "name": "Teste na conexão em monitoramento (opcional)",
            "price": "$100",
            "unit": "único"
          },
          {
            "name": "Reconexão Monitoramento → Automação",
            "price": "$100",
            "unit": "/nó"
          },
          {
            "name": "Depósito de projeto reembolsável",
            "desc": "$200 por nó de Automação, $50 por nó de Monitoramento.",
            "price": "$200 / $50",
            "unit": "/nó"
          }
        ]
      },
      {
        "title": "Monitoramento: sob demanda",
        "note": "O botão «α-Cloud» corrige um problema específico sob demanda. Na Automação, correções e deploys estão incluídos no plano.",
        "items": [
          {
            "name": "Correção — simples",
            "price": "$50",
            "unit": "/correção"
          },
          {
            "name": "Correção — média",
            "price": "$150",
            "unit": "/correção"
          },
          {
            "name": "Correção — complexa",
            "price": "$300",
            "unit": "/correção"
          },
          {
            "name": "Deploy sob encomenda",
            "desc": "Reembolso em caso de rollback ou falha.",
            "price": "$50",
            "unit": "/pedido"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Preços: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Nó base — Monitoramento",
            "price": "$20 / $30 / $40",
            "unit": "/nó/mês"
          },
          {
            "name": "Nó base — Automação",
            "price": "$200 / $200 / $400",
            "unit": "/nó/mês",
            "hot": true
          },
          {
            "name": "Nós além da base",
            "desc": "Por hora: preço mensal ÷ 730 (≈ $0,27 por nó-hora em Automação Sysadmin). Hora incompleta conta como inteira; cobrança uma vez por dia.",
            "price": "≈ $0.27",
            "unit": "/nó-hora"
          },
          {
            "name": "Conexão do cluster",
            "desc": "Por nó base, Automação; teste do cluster incluído.",
            "price": "$120",
            "unit": "/nó"
          },
          {
            "name": "Auditoria do cluster",
            "price": "$84",
            "unit": "/nó"
          },
          {
            "name": "Reconexão Monitoramento → Automação",
            "price": "$100",
            "unit": "/nó base"
          },
          {
            "name": "Depósito do cluster",
            "desc": "Até 3 nós $500 · 4–8 nós $1.000 · mais de 8 nós $1.500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Ataques além da cota",
        "note": "O plano ITDR inclui 1 ataque repelido por mês. A proteção durante um ataque nunca é desligada, mesmo que a carteira esteja sem saldo.",
        "items": [
          {
            "name": "Ataque único",
            "price": "$500",
            "unit": "/ataque"
          },
          {
            "name": "Ataque persistente",
            "price": "$1,500",
            "unit": "/ataque"
          },
          {
            "name": "Movimento lateral",
            "price": "$5,000",
            "unit": "/ataque"
          },
          {
            "name": "Comprometimento total",
            "price": "$10,000",
            "unit": "/ataque"
          },
          {
            "name": "Ataque de IA",
            "desc": "$20.000 pelo primeiro nó, $10.000 por cada nó seguinte (por 24 h).",
            "price": "$20,000 / $10,000",
            "unit": "/nó"
          }
        ]
      },
      {
        "title": "Após a contenção — decisão sua",
        "note": "Entra em ação após a contenção do ITDR. Você decide e paga cada etapa.",
        "items": [
          {
            "name": "Investigação",
            "price": "$750",
            "unit": "/incidente"
          },
          {
            "name": "Investigação e resposta",
            "price": "+$1,500",
            "unit": "/incidente"
          },
          {
            "name": "Recuperação — pequena",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Recuperação — média",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Recuperação — grande",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "hi": {
    "h": "उपयोग के अनुसार भुगतान",
    "lead": "सभी योजनाएँ उपयोग के अनुसार भुगतान (pay-as-you-go) पर हैं: सेवाओं का शुल्क प्रति उपयोगकर्ता एक प्रीपेड वॉलेट से कटता है, जो α-Cloud और AI Studio में साझा है। α-Cloud कंपनियों के साथ अनुबंध के तहत काम करता है; वॉलेट को कार्ड से या इनवॉइस के आधार पर बैंक ट्रांसफ़र से रिचार्ज करें।",
    "groups": [
      {
        "title": "नोड जोड़ना",
        "items": [
          {
            "name": "नोड जोड़ना — ऑटोमेशन",
            "desc": "इसमें α-Tester का प्रारंभिक परीक्षण शामिल है; गंभीर और उच्च निष्कर्ष शुरू होने से पहले हम ठीक करते हैं।",
            "price": "$150",
            "unit": "एक बार",
            "hot": true
          },
          {
            "name": "नोड जोड़ना — मॉनिटरिंग",
            "price": "$50",
            "unit": "एक बार"
          },
          {
            "name": "मॉनिटरिंग में जोड़ते समय परीक्षण (वैकल्पिक)",
            "price": "$100",
            "unit": "एक बार"
          },
          {
            "name": "पुनः जोड़ना: मॉनिटरिंग → ऑटोमेशन",
            "price": "$100",
            "unit": "/नोड"
          },
          {
            "name": "वापसी योग्य प्रोजेक्ट जमा",
            "desc": "ऑटोमेशन नोड पर $200, मॉनिटरिंग नोड पर $50।",
            "price": "$200 / $50",
            "unit": "/नोड"
          }
        ]
      },
      {
        "title": "मॉनिटरिंग: अनुरोध पर",
        "note": "«α-Cloud» बटन अनुरोध पर किसी विशेष समस्या को ठीक करता है। ऑटोमेशन में सुधार और डिप्लॉय योजना में शामिल हैं।",
        "items": [
          {
            "name": "फ़िक्स — सरल",
            "price": "$50",
            "unit": "/फ़िक्स"
          },
          {
            "name": "फ़िक्स — मध्यम",
            "price": "$150",
            "unit": "/फ़िक्स"
          },
          {
            "name": "फ़िक्स — जटिल",
            "price": "$300",
            "unit": "/फ़िक्स"
          },
          {
            "name": "ऑर्डर पर डिप्लॉय",
            "desc": "रोलबैक या विफलता पर वापसी।",
            "price": "$50",
            "unit": "/ऑर्डर"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "मूल्य: Sysadmin / ITDR / Full।",
        "items": [
          {
            "name": "बेस नोड — मॉनिटरिंग",
            "price": "$20 / $30 / $40",
            "unit": "/नोड/माह"
          },
          {
            "name": "बेस नोड — ऑटोमेशन",
            "price": "$200 / $200 / $400",
            "unit": "/नोड/माह",
            "hot": true
          },
          {
            "name": "बेस से अधिक नोड",
            "desc": "प्रति घंटा: मासिक मूल्य ÷ 730 (ऑटोमेशन Sysadmin में ≈ $0.27 प्रति नोड-घंटा)। अधूरा घंटा पूरा गिना जाता है; शुल्क दिन में एक बार कटता है।",
            "price": "≈ $0.27",
            "unit": "/नोड-घंटा"
          },
          {
            "name": "क्लस्टर जोड़ना",
            "desc": "प्रति बेस नोड, ऑटोमेशन; क्लस्टर परीक्षण शामिल है।",
            "price": "$120",
            "unit": "/नोड"
          },
          {
            "name": "क्लस्टर ऑडिट",
            "price": "$84",
            "unit": "/नोड"
          },
          {
            "name": "पुनः जोड़ना: मॉनिटरिंग → ऑटोमेशन",
            "price": "$100",
            "unit": "/बेस नोड"
          },
          {
            "name": "क्लस्टर जमा",
            "desc": "3 नोड तक $500 · 4–8 नोड $1,000 · 8 से अधिक नोड $1,500।",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "कोटे से अधिक हमले",
        "note": "ITDR योजना में हर माह 1 विफल किया गया हमला शामिल है। हमले के दौरान सुरक्षा कभी बंद नहीं होती, भले वॉलेट में पैसे न हों।",
        "items": [
          {
            "name": "एकल हमला",
            "price": "$500",
            "unit": "/हमला"
          },
          {
            "name": "लगातार हमला",
            "price": "$1,500",
            "unit": "/हमला"
          },
          {
            "name": "लेटरल मूवमेंट",
            "price": "$5,000",
            "unit": "/हमला"
          },
          {
            "name": "पूर्ण समझौता",
            "price": "$10,000",
            "unit": "/हमला"
          },
          {
            "name": "AI हमला",
            "desc": "पहले नोड के लिए $20,000, हर अगले नोड के लिए $10,000 (24 घंटे में)।",
            "price": "$20,000 / $10,000",
            "unit": "/नोड"
          }
        ]
      },
      {
        "title": "नियंत्रण के बाद — आपका निर्णय",
        "note": "ITDR द्वारा नियंत्रण के बाद शुरू होता है। हर चरण पर आप तय करते और भुगतान करते हैं।",
        "items": [
          {
            "name": "जाँच",
            "price": "$750",
            "unit": "/घटना"
          },
          {
            "name": "जाँच और प्रतिक्रिया",
            "price": "+$1,500",
            "unit": "/घटना"
          },
          {
            "name": "रिकवरी — छोटी",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "रिकवरी — मध्यम",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "रिकवरी — बड़ी",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "tr": {
    "h": "Kullandıkça öde",
    "lead": "Tüm planlar kullandıkça öde esasındadır: hizmetler, α-Cloud ve AI Studio'nun ortak kullandığı, kullanıcı başına tek bir ön ödemeli cüzdandan tahsil edilir. α-Cloud şirketlerle sözleşme kapsamında çalışır; cüzdana kartla veya fatura karşılığı banka havalesiyle bakiye yükleyin.",
    "groups": [
      {
        "title": "Düğüm bağlama",
        "items": [
          {
            "name": "Düğüm bağlama — Otomasyon",
            "desc": "Başlangıç α-Tester testini içerir; kritik ve yüksek bulguları başlamadan önce biz düzeltiriz.",
            "price": "$150",
            "unit": "tek seferlik",
            "hot": true
          },
          {
            "name": "Düğüm bağlama — İzleme",
            "price": "$50",
            "unit": "tek seferlik"
          },
          {
            "name": "İzlemede bağlantı sırasında test (isteğe bağlı)",
            "price": "$100",
            "unit": "tek seferlik"
          },
          {
            "name": "Yeniden bağlama: İzleme → Otomasyon",
            "price": "$100",
            "unit": "/düğüm"
          },
          {
            "name": "İade edilebilir proje depozitosu",
            "desc": "Otomasyon düğümü başına $200, İzleme düğümü başına $50.",
            "price": "$200 / $50",
            "unit": "/düğüm"
          }
        ]
      },
      {
        "title": "İzleme: talep üzerine",
        "note": "«α-Cloud» düğmesi talep üzerine belirli bir sorunu düzeltir. Otomasyonda düzeltmeler ve dağıtımlar plana dahildir.",
        "items": [
          {
            "name": "Düzeltme — basit",
            "price": "$50",
            "unit": "/düzeltme"
          },
          {
            "name": "Düzeltme — orta",
            "price": "$150",
            "unit": "/düzeltme"
          },
          {
            "name": "Düzeltme — karmaşık",
            "price": "$300",
            "unit": "/düzeltme"
          },
          {
            "name": "Siparişle dağıtım",
            "desc": "Geri alma veya hata durumunda iade edilir.",
            "price": "$50",
            "unit": "/sipariş"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Fiyatlar: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Temel düğüm — İzleme",
            "price": "$20 / $30 / $40",
            "unit": "/düğüm/ay"
          },
          {
            "name": "Temel düğüm — Otomasyon",
            "price": "$200 / $200 / $400",
            "unit": "/düğüm/ay",
            "hot": true
          },
          {
            "name": "Tabanın ötesindeki düğümler",
            "desc": "Saatlik: aylık fiyat ÷ 730 (Otomasyon Sysadmin'de düğüm-saat başına ≈ $0,27). Eksik saat tam sayılır; günde bir kez tahsil edilir.",
            "price": "≈ $0.27",
            "unit": "/düğüm-saat"
          },
          {
            "name": "Küme bağlama",
            "desc": "Temel düğüm başına, Otomasyon; küme testi dahildir.",
            "price": "$120",
            "unit": "/düğüm"
          },
          {
            "name": "Küme denetimi",
            "price": "$84",
            "unit": "/düğüm"
          },
          {
            "name": "Yeniden bağlama: İzleme → Otomasyon",
            "price": "$100",
            "unit": "/temel düğüm"
          },
          {
            "name": "Küme depozitosu",
            "desc": "3 düğüme kadar $500 · 4–8 düğüm $1.000 · 8'den fazla düğüm $1.500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Kotayı aşan saldırılar",
        "note": "ITDR planı ayda 1 püskürtülen saldırıyı içerir. Saldırı sırasında koruma, cüzdanda para olmasa bile asla kapatılmaz.",
        "items": [
          {
            "name": "Tekil saldırı",
            "price": "$500",
            "unit": "/saldırı"
          },
          {
            "name": "Kalıcı saldırı",
            "price": "$1,500",
            "unit": "/saldırı"
          },
          {
            "name": "Yanal hareket",
            "price": "$5,000",
            "unit": "/saldırı"
          },
          {
            "name": "Tam ele geçirme",
            "price": "$10,000",
            "unit": "/saldırı"
          },
          {
            "name": "Yapay zekâ saldırısı",
            "desc": "İlk düğüm için $20.000, sonraki her düğüm için $10.000 (24 saatte).",
            "price": "$20,000 / $10,000",
            "unit": "/düğüm"
          }
        ]
      },
      {
        "title": "Sınırlamadan sonra — karar sizin",
        "note": "ITDR sınırlamasından sonra devreye girer. Her adıma siz karar verir ve ödersiniz.",
        "items": [
          {
            "name": "Soruşturma",
            "price": "$750",
            "unit": "/olay"
          },
          {
            "name": "Soruşturma ve müdahale",
            "price": "+$1,500",
            "unit": "/olay"
          },
          {
            "name": "Kurtarma — küçük",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Kurtarma — orta",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Kurtarma — büyük",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "ar": {
    "h": "الدفع حسب الاستخدام",
    "lead": "جميع الخطط بنظام الدفع حسب الاستخدام: تُخصم الخدمات من محفظة مسبقة الدفع واحدة لكل مستخدم، مشتركة بين α-Cloud وAI Studio. تعمل α-Cloud مع الشركات بموجب عقد؛ اشحن المحفظة بالبطاقة أو بتحويل مصرفي مقابل فاتورة.",
    "groups": [
      {
        "title": "ربط عقدة",
        "items": [
          {
            "name": "ربط عقدة — الأتمتة",
            "desc": "يشمل اختبار α-Tester الأولي؛ نصلح نحن النتائج الحرجة والعالية قبل البدء.",
            "price": "$150",
            "unit": "مرة واحدة",
            "hot": true
          },
          {
            "name": "ربط عقدة — المراقبة",
            "price": "$50",
            "unit": "مرة واحدة"
          },
          {
            "name": "اختبار عند الربط في المراقبة (اختياري)",
            "price": "$100",
            "unit": "مرة واحدة"
          },
          {
            "name": "إعادة الربط: المراقبة ← الأتمتة",
            "price": "$100",
            "unit": "/عقدة"
          },
          {
            "name": "وديعة مشروع قابلة للاسترداد",
            "desc": "200$ لكل عقدة أتمتة، و50$ لكل عقدة مراقبة.",
            "price": "$200 / $50",
            "unit": "/عقدة"
          }
        ]
      },
      {
        "title": "المراقبة: عند الطلب",
        "note": "يُصلح زر «α-Cloud» مشكلة محددة عند الطلب. في الأتمتة، الإصلاحات والنشر مشمولة في الخطة.",
        "items": [
          {
            "name": "إصلاح — بسيط",
            "price": "$50",
            "unit": "/إصلاح"
          },
          {
            "name": "إصلاح — متوسط",
            "price": "$150",
            "unit": "/إصلاح"
          },
          {
            "name": "إصلاح — معقّد",
            "price": "$300",
            "unit": "/إصلاح"
          },
          {
            "name": "نشر حسب الطلب",
            "desc": "يُردّ المبلغ عند التراجع أو الفشل.",
            "price": "$50",
            "unit": "/طلب"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "الأسعار: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "العقدة الأساسية — المراقبة",
            "price": "$20 / $30 / $40",
            "unit": "/عقدة/شهر"
          },
          {
            "name": "العقدة الأساسية — الأتمتة",
            "price": "$200 / $200 / $400",
            "unit": "/عقدة/شهر",
            "hot": true
          },
          {
            "name": "العقد فوق الأساس",
            "desc": "بالساعة: السعر الشهري ÷ 730 (≈ 0.27$ لكل عقدة-ساعة في أتمتة Sysadmin). تُحتسب الساعة الناقصة كاملة؛ يُخصم المبلغ مرة في اليوم.",
            "price": "≈ $0.27",
            "unit": "/عقدة-ساعة"
          },
          {
            "name": "ربط العنقود",
            "desc": "لكل عقدة أساسية، الأتمتة؛ اختبار العنقود مشمول.",
            "price": "$120",
            "unit": "/عقدة"
          },
          {
            "name": "تدقيق العنقود",
            "price": "$84",
            "unit": "/عقدة"
          },
          {
            "name": "إعادة الربط: المراقبة ← الأتمتة",
            "price": "$100",
            "unit": "/عقدة أساسية"
          },
          {
            "name": "وديعة العنقود",
            "desc": "حتى 3 عقد 500$ · من 4 إلى 8 عقد 1,000$ · أكثر من 8 عقد 1,500$.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "الهجمات فوق الحصة",
        "note": "تشمل خطة ITDR هجومًا واحدًا مصدودًا في الشهر. لا يتوقف الحماية أثناء الهجوم أبدًا، حتى لو كانت المحفظة فارغة.",
        "items": [
          {
            "name": "هجوم منفرد",
            "price": "$500",
            "unit": "/هجوم"
          },
          {
            "name": "هجوم مستمر",
            "price": "$1,500",
            "unit": "/هجوم"
          },
          {
            "name": "حركة جانبية",
            "price": "$5,000",
            "unit": "/هجوم"
          },
          {
            "name": "اختراق كامل",
            "price": "$10,000",
            "unit": "/هجوم"
          },
          {
            "name": "هجوم بالذكاء الاصطناعي",
            "desc": "20,000$ للعقدة الأولى و10,000$ لكل عقدة تالية (خلال 24 ساعة).",
            "price": "$20,000 / $10,000",
            "unit": "/عقدة"
          }
        ]
      },
      {
        "title": "بعد الاحتواء — القرار قرارك",
        "note": "يبدأ بعد احتواء ITDR. أنت تقرّر وتدفع عن كل خطوة.",
        "items": [
          {
            "name": "التحقيق",
            "price": "$750",
            "unit": "/حادثة"
          },
          {
            "name": "التحقيق والاستجابة",
            "price": "+$1,500",
            "unit": "/حادثة"
          },
          {
            "name": "الاستعادة — صغيرة",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "الاستعادة — متوسطة",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "الاستعادة — كبيرة",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  },
  "el": {
    "h": "Πληρωμή με τη χρήση",
    "lead": "Όλα τα πλάνα είναι pay-as-you-go: οι υπηρεσίες χρεώνονται από ένα προπληρωμένο πορτοφόλι ανά χρήστη, κοινό για το α-Cloud και το AI Studio. Το α-Cloud συνεργάζεται με εταιρείες βάσει σύμβασης· αναπληρώστε το πορτοφόλι με κάρτα ή τραπεζική μεταφορά έναντι τιμολογίου.",
    "groups": [
      {
        "title": "Σύνδεση κόμβου",
        "items": [
          {
            "name": "Σύνδεση κόμβου — Αυτοματοποίηση",
            "desc": "Περιλαμβάνει το αρχικό τεστ α-Tester· τα κρίσιμα και υψηλά ευρήματα τα διορθώνουμε εμείς πριν την έναρξη.",
            "price": "$150",
            "unit": "εφάπαξ",
            "hot": true
          },
          {
            "name": "Σύνδεση κόμβου — Παρακολούθηση",
            "price": "$50",
            "unit": "εφάπαξ"
          },
          {
            "name": "Τεστ κατά τη σύνδεση στην παρακολούθηση (προαιρετικό)",
            "price": "$100",
            "unit": "εφάπαξ"
          },
          {
            "name": "Επανασύνδεση Παρακολούθηση → Αυτοματοποίηση",
            "price": "$100",
            "unit": "/κόμβο"
          },
          {
            "name": "Επιστρεπτέα εγγύηση έργου",
            "desc": "$200 ανά κόμβο Αυτοματοποίησης, $50 ανά κόμβο Παρακολούθησης.",
            "price": "$200 / $50",
            "unit": "/κόμβο"
          }
        ]
      },
      {
        "title": "Παρακολούθηση: κατόπιν αιτήματος",
        "note": "Το κουμπί «α-Cloud» διορθώνει ένα συγκεκριμένο πρόβλημα κατόπιν αιτήματος. Στην Αυτοματοποίηση, οι διορθώσεις και οι αναπτύξεις περιλαμβάνονται στο πλάνο.",
        "items": [
          {
            "name": "Διόρθωση — απλή",
            "price": "$50",
            "unit": "/διόρθωση"
          },
          {
            "name": "Διόρθωση — μεσαία",
            "price": "$150",
            "unit": "/διόρθωση"
          },
          {
            "name": "Διόρθωση — σύνθετη",
            "price": "$300",
            "unit": "/διόρθωση"
          },
          {
            "name": "Ανάπτυξη κατόπιν παραγγελίας",
            "desc": "Επιστροφή σε περίπτωση rollback ή αποτυχίας.",
            "price": "$50",
            "unit": "/παραγγελία"
          }
        ]
      },
      {
        "title": "Kubernetes",
        "note": "Τιμές: Sysadmin / ITDR / Full.",
        "items": [
          {
            "name": "Βασικός κόμβος — Παρακολούθηση",
            "price": "$20 / $30 / $40",
            "unit": "/κόμβο/μήνα"
          },
          {
            "name": "Βασικός κόμβος — Αυτοματοποίηση",
            "price": "$200 / $200 / $400",
            "unit": "/κόμβο/μήνα",
            "hot": true
          },
          {
            "name": "Κόμβοι πέραν της βάσης",
            "desc": "Ωριαία: μηνιαία τιμή ÷ 730 (≈ $0,27 ανά κόμβο-ώρα στην Αυτοματοποίηση Sysadmin). Η ημιτελής ώρα μετράει ως ολόκληρη· η χρέωση γίνεται μία φορά την ημέρα.",
            "price": "≈ $0.27",
            "unit": "/κόμβο-ώρα"
          },
          {
            "name": "Σύνδεση συστάδας",
            "desc": "Ανά βασικό κόμβο, Αυτοματοποίηση· το τεστ συστάδας περιλαμβάνεται.",
            "price": "$120",
            "unit": "/κόμβο"
          },
          {
            "name": "Έλεγχος συστάδας",
            "price": "$84",
            "unit": "/κόμβο"
          },
          {
            "name": "Επανασύνδεση Παρακολούθηση → Αυτοματοποίηση",
            "price": "$100",
            "unit": "/βασικό κόμβο"
          },
          {
            "name": "Εγγύηση συστάδας",
            "desc": "Έως 3 κόμβοι $500 · 4–8 κόμβοι $1.000 · πάνω από 8 κόμβοι $1.500.",
            "price": "$500 / $1,000 / $1,500",
            "unit": ""
          }
        ]
      },
      {
        "title": "Επιθέσεις πέραν της ποσόστωσης",
        "note": "Το πλάνο ITDR περιλαμβάνει 1 αποκρουσθείσα επίθεση τον μήνα. Η προστασία κατά τη διάρκεια επίθεσης δεν απενεργοποιείται ποτέ, ακόμη κι αν το πορτοφόλι είναι άδειο.",
        "items": [
          {
            "name": "Μεμονωμένη επίθεση",
            "price": "$500",
            "unit": "/επίθεση"
          },
          {
            "name": "Επίμονη επίθεση",
            "price": "$1,500",
            "unit": "/επίθεση"
          },
          {
            "name": "Πλευρική κίνηση",
            "price": "$5,000",
            "unit": "/επίθεση"
          },
          {
            "name": "Πλήρης παραβίαση",
            "price": "$10,000",
            "unit": "/επίθεση"
          },
          {
            "name": "Επίθεση ΤΝ",
            "desc": "$20.000 για τον πρώτο κόμβο, $10.000 για κάθε επόμενο κόμβο (ανά 24 ώρες).",
            "price": "$20,000 / $10,000",
            "unit": "/κόμβο"
          }
        ]
      },
      {
        "title": "Μετά τον περιορισμό — δική σας απόφαση",
        "note": "Ξεκινά μετά τον περιορισμό από το ITDR. Αποφασίζετε και πληρώνετε ανά βήμα.",
        "items": [
          {
            "name": "Έρευνα",
            "price": "$750",
            "unit": "/περιστατικό"
          },
          {
            "name": "Έρευνα και απόκριση",
            "price": "+$1,500",
            "unit": "/περιστατικό"
          },
          {
            "name": "Ανάκτηση — μικρή",
            "price": "$300",
            "unit": ""
          },
          {
            "name": "Ανάκτηση — μεσαία",
            "price": "$1,500",
            "unit": ""
          },
          {
            "name": "Ανάκτηση — μεγάλη",
            "price": "$4,000",
            "unit": ""
          }
        ]
      }
    ]
  }
};

export default function BillingTariffs() {
  const { locale } = useLocale();
  const d = DATA[locale] ?? DATA.en;

  return (
    <section className="border-b border-white/5 py-16">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">{d.h}</h2>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-white/80">{d.lead}</p>

        <div className="grid gap-6 md:grid-cols-2">
          {d.groups.map((g) => (
            <div key={g.title} className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
              <p className="text-base font-bold text-white">{g.title}</p>
              {g.note && <p className="mt-1 text-xs leading-relaxed text-white/50">{g.note}</p>}
              <ul className="mt-4 space-y-3">
                {g.items.map((it, i) => (
                  <li
                    key={`${it.name}-${i}`}
                    className={`flex flex-wrap items-start justify-between gap-x-3 gap-y-1 rounded-lg px-3 py-2 ${
                      it.hot ? 'bg-cyan-500/10 ring-1 ring-cyan-400/30' : 'bg-white/[0.03]'
                    }`}
                  >
                    <div className="min-w-0 flex-1 basis-40 break-words">
                      <p className="text-sm font-semibold text-white">{it.name}</p>
                      {it.desc && <p className="text-xs leading-relaxed text-white/60">{it.desc}</p>}
                    </div>
                    <div className="max-w-full shrink-0 text-right">
                      <span className="gradient-text break-words text-base font-bold sm:text-lg">{it.price}</span>
                      {it.unit && <span className="ml-1 block text-[11px] text-white/50">{it.unit}</span>}
                    </div>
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
