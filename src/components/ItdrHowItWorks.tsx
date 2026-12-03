'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';
import FlowMap from '@/components/FlowMap';
import ItdrTopologyMap from '@/components/ItdrTopologyMap';

type Item = { label: string; desc: string };

type Data = {
  h: string;
  topoH: string;
  topoLead: string;
  topo: Item[];
  topoNote: string;
  stepsH: string;
  steps: Item[];
  ladderH: string;
  ladder: string;
  closing: string;
};

const DATA: Record<string, Data> = {
  en: {
    h: 'How the contour works — from signal to response',
    topoH: 'Where it runs',
    topoLead:
      "Only a lightweight agent runs on your server — it streams security signals over encrypted channels (gRPC + HTTPS). Detection and reasoning run on the platform in real time.",
    topo: [
      { label: "Detection layer", desc: "Seven shields, classifying a threat in real time." },
      { label: "Decision layer", desc: "The ITDR Officer plus Doctrine (ROE, playbooks, threat intel) — reasoning and policy." },
      { label: "Enterprise: inside your perimeter", desc: "For Enterprise, our module is deployed inside your own perimeter. The only outbound reporting goes through lawful channels — public blocklists, ISP / CERT / LEO." },
    ],
    topoNote:
      "For Enterprise, our module is deployed inside your own perimeter — on your infrastructure.",
    stepsH: 'What the system does — step by step',
    steps: [
      { label: 'Signal', desc: 'The instant something looks wrong, the agent — or the Sysadmin Officer — streams a security signal into the contour: suspicious logins, root activity, a process spawning a reverse shell, a file flagged by the antivirus.' },
      { label: "Detection", desc: "Seven shields classify the signal in real time — Credential-Guard (credentials), Privilege-Sentinel (privilege escalation), Root-Monitor (root and persistence in accounts), Network-Sentinel (SSH and port brute force, suspicious connections), Process-Monitor (launches from /tmp, suspicious binaries, miners), Audit-Guard (auditd stop, log wiping), Exfil-Sentinel (outbound to suspicious addresses, C2) — each returning a confidence score and a MITRE ATT&CK mapping. If severity is high, the officer is invoked." },
      { label: 'Officer reasoning', desc: 'The ITDR Officer reasons over the correlated incident, consults doctrine for the matching playbook and rules of engagement, and returns a tightly structured verdict — classification, severity, and the exact response actions.' },
      { label: 'Containment', desc: 'The contour acts at once: block the source IP, isolate the host, rotate and invalidate credentials, kill the malicious process. Malware is quarantined by the antivirus. The attack is stopped before it spreads.' },
      { label: 'ROE gate & graduated response', desc: 'Before any active response, the officer checks five Rules-of-Engagement gates — severity, attribution confidence, attacker class, whether the attack is ongoing, and your authorization. All pass → the graduated ladder L1–L4. Any gate fails → cap at passive defense and escalate to a human. This is what makes the response safe.' },
      { label: 'Forensics & evidence', desc: 'Everything is logged immutably before execution: indicators of compromise extracted, the attacker attributed, the full timeline preserved — audit-ready and admissible.' },
      { label: 'Debrief → doctrine', desc: 'The outcome of every incident is distilled back into doctrine as a reviewable lesson — held pending until approved, then live. Every next decision is sharper than the last.' },
    ],
    ladderH: 'The graduated response ladder',
    ladder:
      'The response is cumulative and ROE-gated. L1–L2 stay on your own server — honeypots and disinformation that feed the attacker false data. L3–L4 act against the attacker through lawful channels only: reporting to global threat-intel networks and coordinating takedown with ISPs, CERTs and law enforcement. The officer runs the full investigation — forensics → attribution → infrastructure — before anything beyond L1, and never strikes third parties.',
    closing:
      "Active response only ever happens under doctrine and with your approval — every action is logged immutably.",
  },
  ru: {
    h: 'Как работает контур — от сигнала до ответа',
    topoH: 'Где это работает',
    topoLead:
      "На вашем сервере крутится только лёгкий агент — он стримит сигналы безопасности по зашифрованным каналам (gRPC + HTTPS). Вся детекция и reasoning идут на платформе в реальном времени.",
    topo: [
      { label: "Слой детекции", desc: "Семь щитов классифицируют угрозу в реальном времени." },
      { label: "Слой решения", desc: "ITDR Officer плюс Doctrine (ROE, плейбуки, threat intel) — reasoning и политика." },
      { label: "Enterprise: внутри вашего периметра", desc: "В Enterprise наш модуль разворачивается внутри вашего собственного периметра. Репорт атакующего идёт только по законным каналам: публичные чёрные списки, ISP / CERT / правоохранители." },
    ],
    topoNote:
      "Для Enterprise наш модуль разворачивается внутри вашего собственного периметра — на вашей инфраструктуре.",
    stepsH: 'Что делает система — по шагам',
    steps: [
      { label: 'Сигнал', desc: 'Как только что-то выглядит подозрительно, агент — или Sysadmin Officer — стримит сигнал безопасности в контур: подозрительные логины, активность root, процесс, поднимающий reverse shell, файл, помеченный антивирусом.' },
      { label: "Детекция", desc: "Семь щитов классифицируют сигнал в реальном времени — Credential-Guard (учётные данные), Privilege-Sentinel (эскалация прав), Root-Monitor (root и закрепление в аккаунтах), Network-Sentinel (перебор SSH и портов, подозрительные соединения), Process-Monitor (запуск из /tmp, подозрительные бинарники, майнеры), Audit-Guard (остановка auditd, чистка журналов), Exfil-Sentinel (исходящие на подозрительные адреса, C2) — каждый возвращает оценку уверенности и маппинг MITRE ATT&CK. При высокой severity вызывается офицер." },
      { label: 'Reasoning офицера', desc: 'ITDR Officer осмысливает скоррелированный инцидент, сверяется с доктриной — подходящий плейбук и правила применения — и возвращает строго структурированный вердикт: классификация, severity и точные действия по ответу.' },
      { label: 'Сдерживание', desc: 'Контур действует мгновенно: блокирует source IP, изолирует хост, ротирует и аннулирует учётные данные, убивает вредоносный процесс. Малварь отправляется в карантин антивирусом. Атака остановлена до того, как распространится.' },
      { label: 'ROE-гейт и градуированный ответ', desc: 'Перед любым активным ответом офицер проверяет пять гейтов правил применения — severity, уверенность атрибуции, класс атакующего, идёт ли атака сейчас и ваше разрешение. Все пройдены → градуированная лестница L1–L4. Любой не пройден → стоп на пассивной обороне и эскалация человеку. Именно это делает ответ безопасным.' },
      { label: 'Форензика и улики', desc: 'Всё логируется неизменяемо до исполнения: извлечены индикаторы компрометации (IOC), атакующий атрибутирован, сохранён полный таймлайн — готово к аудиту и юридически пригодно.' },
      { label: 'Дебриф → доктрина', desc: 'Итог каждого инцидента дистиллируется обратно в доктрину как проверяемый урок — держится в pending до одобрения, затем в работе. Каждое следующее решение острее предыдущего.' },
    ],
    ladderH: 'Градуированная лестница противодействия',
    ladder:
      'Противодействие кумулятивно и ограничено ROE. L1–L2 остаются на вашем сервере — ловушки и дезинформация, скармливающие атакующему ложные данные. L3–L4 действуют против атакующего только законными каналами: репорт в глобальные threat-intel сети и координация takedown с провайдерами, CERT и правоохранителями. Офицер проводит полное расследование — форензика → атрибуция → инфраструктура — прежде чем что-либо выше L1, и никогда не бьёт по третьим сторонам.',
    closing:
      "Активное противодействие случается только по доктрине и с вашего одобрения — каждое действие в неизменяемом логе.",
  },
  zh: {
    h: '防禦鏈如何運作 —— 從訊號到回應',
    topoH: '部署環境與運行機制',
    topoLead:
      "您的伺服器端僅運行一個輕量化 Agent —— 它透過加密通道（gRPC + HTTPS）串流資安訊號。所有偵測與推理均在平台上即時完成。",
    topo: [
      { label: "偵測層", desc: "七重護盾即時完成威脅分類。" },
      { label: "決策層", desc: "ITDR 安全官搭配「Doctrine」（ROE、行動手冊、威脅情報）—— 推理與策略。" },
      { label: "Enterprise：置於您的邊界之內", desc: "Enterprise 方案中，我們的模組部署於您自己的邊界之內。對攻擊者的通報僅經由合法管道：公開黑名單、ISP / CERT / 執法機關。" },
    ],
    topoNote:
      "Enterprise 方案：我們的模組部署於您自己的邊界之內——運行於您的基礎設施上。",
    stepsH: '系統自動化運作步驟',
    steps: [
      { label: '訊號', desc: '一旦出現任何異常跡象，Agent —— 或 Sysadmin Officer —— 便將資安訊號串流入防禦鏈：可疑登入、root 活動、產生反向 Shell 的程序、被防毒標記的檔案。' },
      { label: "偵測", desc: "七重護盾即時完成訊號分類 —— Credential-Guard (憑證), Privilege-Sentinel (權限提升), Root-Monitor (root 與帳戶持久化), Network-Sentinel (SSH 與連接埠暴力破解、可疑連線), Process-Monitor (自 /tmp 啟動、可疑二進位檔、挖礦程式), Audit-Guard (停止 auditd、清除日誌), Exfil-Sentinel (對可疑位址的外連、C2) —— 各自回傳信心分數與 MITRE ATT&CK 對應。若嚴重度偏高，即調用安全官。" },
      { label: '安全官推理', desc: 'ITDR 安全官對關聯後的事件進行推理，比對知識庫以取得對應的行動手冊與交戰守則，並回傳結構嚴密的裁決：分類、嚴重度與精確的回應動作。' },
      { label: '圍堵', desc: '防禦鏈即刻行動：封鎖來源 IP、隔離主機、輪換並作廢憑證、終止惡意程序。惡意軟體由防毒隔離。攻擊在擴散前即被遏止。' },
      { label: 'ROE 閘門與分級回應', desc: '在任何主動回應之前，安全官會檢查五道交戰守則閘門 —— 嚴重度、歸因信心、攻擊者等級、攻擊是否進行中，以及您的授權。全部通過 → 分級階梯 L1–L4。任一閘門未過 → 上限為被動防禦並上報人工。這正是讓回應「安全」的關鍵。' },
      { label: '鑑識與證據', desc: '一切在執行前皆不可變地記錄：提取入侵指標（IOC）、完成攻擊者歸因、保全完整時間軸 —— 可供稽核且具法律效力。' },
      { label: '事後復盤 → 知識庫', desc: '每起事件的結果都被提煉回知識庫，成為可審閱的經驗 —— 在核准前維持 pending 狀態，核准後即生效。每一次決策都比上一次更銳利。' },
    ],
    ladderH: '分級回應階梯',
    ladder:
      '回應是累進式的，並受 ROE 嚴格約束。L1–L2 僅在您自己的伺服器上進行 —— 以蜜罐與假情報餵給攻擊者錯誤資料。L3–L4 僅透過合法管道對攻擊者行動：呈報全球威脅情報網路，並協同 ISP、CERT 與執法機關進行下架（takedown）。在採取任何高於 L1 的行動前，安全官會完成完整調查 —— 鑑識 → 歸因 → 基礎設施 —— 且絕不波及第三方。',
    closing:
      "主動回應僅會在守則範圍內、並經您授權後才會發生——每項動作皆以不可竄改方式記錄。",
  },
  fr: {
    h: 'Comment fonctionne le contour — du signal à la frappe',
    topoH: 'Où cela fonctionne',
    topoLead: "Seul un agent léger tourne sur votre serveur — il diffuse des signaux de sécurité via des canaux chiffrés (gRPC + HTTPS). Toute la détection et le raisonnement s'exécutent sur la plateforme, en temps réel.",
    topo: [
      { label: "Couche de détection", desc: "Sept boucliers classifient une menace en temps réel." },
      { label: "Couche de décision", desc: "L'officier ITDR plus Doctrine (ROE, playbooks, threat intel) — raisonnement et politique." },
      { label: "Enterprise : dans votre périmètre", desc: "En Enterprise, notre module est déployé à l'intérieur de votre propre périmètre. Le signalement d'un attaquant passe uniquement par des voies légales : listes noires publiques, FAI / CERT / autorités." },
    ],
    topoNote: "Pour Enterprise, notre module se déploie à l'intérieur de votre propre périmètre — sur votre infrastructure.",
    stepsH: 'Ce que fait le système — étape par étape',
    steps: [
      { label: 'Signal', desc: "Dès que quelque chose semble suspect, l'agent — ou l'officier Sysadmin — diffuse un signal de sécurité dans le contour : connexions suspectes, activité root, un processus lançant un reverse shell, un fichier signalé par l'antivirus." },
      { label: "Détection", desc: "Sept boucliers classifient le signal en temps réel — Credential-Guard (identifiants), Privilege-Sentinel (escalade de privilèges), Root-Monitor (root et persistance dans les comptes), Network-Sentinel (force brute SSH et ports, connexions suspectes), Process-Monitor (lancements depuis /tmp, binaires suspects, mineurs), Audit-Guard (arrêt d'auditd, effacement des journaux), Exfil-Sentinel (sortant vers des adresses suspectes, C2) — chacun renvoyant un score de confiance et une correspondance MITRE ATT&CK. Si la sévérité est élevée, l'officier est invoqué." },
      { label: "Raisonnement de l'officier", desc: "L'officier ITDR raisonne sur l'incident corrélé, consulte la doctrine pour le playbook correspondant et les règles d'engagement, et renvoie un verdict strictement structuré — classification, sévérité et actions de réponse exactes." },
      { label: 'Confinement', desc: "Le contour agit immédiatement : bloque l'IP source, isole l'hôte, fait tourner et invalide les credentials, tue le processus malveillant. Le malware est mis en quarantaine par l'antivirus. L'attaque est stoppée avant de se propager." },
      { label: 'Porte ROE & riposte graduée', desc: "Avant toute réponse active, l'officier vérifie cinq portes de règles d'engagement — sévérité, confiance d'attribution, classe de l'attaquant, si l'attaque est en cours, et votre autorisation. Tout passe → l'échelle graduée L1–L4. Une porte échoue → plafonné à la défense passive et escaladé vers un humain. C'est ce qui rend la frappe sûre." },
      { label: 'Forensique & preuves', desc: "Tout est journalisé de manière immuable avant exécution : indicateurs de compromission extraits, attaquant attribué, chronologie complète préservée — prêt pour audit et recevable." },
      { label: 'Débriefing → doctrine', desc: "Le résultat de chaque incident est distillé dans la doctrine comme une leçon révisable — en attente jusqu'à approbation, puis actif. Chaque décision suivante est plus affûtée que la précédente." },
    ],
    ladderH: 'L\'échelle de riposte graduée',
    ladder: "La riposte est cumulative et contrôlée par les ROE. L1–L2 restent sur votre propre serveur — pots de miel et désinformation qui nourrissent l'attaquant de fausses données. L3–L4 agissent contre l'attaquant uniquement par des canaux légaux : signalement aux réseaux mondiaux de threat-intel et coordination du démantèlement avec FAI, CERT et forces de l'ordre. L'officier mène l'enquête complète — forensique → attribution → infrastructure — avant tout ce qui dépasse L1, et ne frappe jamais des tiers.",
    closing: "La réponse active n'intervient que dans le cadre de la doctrine et avec votre approbation — chaque action est journalisée de façon immuable.",
  },
  de: {
    h: 'Wie das Kontur funktioniert — vom Signal zum Schlag',
    topoH: 'Wo es läuft',
    topoLead: "Auf Ihrem Server läuft nur ein leichter Agent — er streamt Sicherheitssignale über verschlüsselte Kanäle (gRPC + HTTPS). Alle Erkennung und alles Reasoning laufen in Echtzeit auf der Plattform.",
    topo: [
      { label: "Erkennungsebene", desc: "Sieben Schilde klassifizieren eine Bedrohung in Echtzeit." },
      { label: "Entscheidungsebene", desc: "Der ITDR-Offizier plus Doctrine (ROE, Playbooks, Threat Intel) — Reasoning und Policy." },
      { label: "Enterprise: innerhalb Ihres Perimeters", desc: "In Enterprise wird unser Modul innerhalb Ihres eigenen Perimeters bereitgestellt. Die Meldung eines Angreifers läuft nur über rechtmäßige Wege — öffentliche Sperrlisten, ISP / CERT / Behörden." },
    ],
    topoNote: "Für Enterprise wird unser Modul innerhalb Ihres eigenen Perimeters bereitgestellt — auf Ihrer Infrastruktur.",
    stepsH: 'Was das System tut — Schritt für Schritt',
    steps: [
      { label: 'Signal', desc: 'Sobald etwas verdächtig aussieht, streamt der Agent — oder der Sysadmin-Offizier — ein Sicherheitssignal in das Kontur: verdächtige Logins, Root-Aktivität, ein Prozess, der eine Reverse-Shell startet, eine vom Antivirus markierte Datei.' },
      { label: "Erkennung", desc: "Sieben Schilde klassifizieren das Signal in Echtzeit — Credential-Guard (Zugangsdaten), Privilege-Sentinel (Rechteausweitung), Root-Monitor (Root und Persistenz in Konten), Network-Sentinel (SSH- und Port-Brute-Force, verdächtige Verbindungen), Process-Monitor (Starts aus /tmp, verdächtige Binaries, Miner), Audit-Guard (auditd-Stopp, Log-Bereinigung), Exfil-Sentinel (ausgehend zu verdächtigen Adressen, C2) — jeder liefert einen Confidence-Score und ein MITRE-ATT&CK-Mapping. Bei hoher Schwere wird der Offizier hinzugezogen." },
      { label: 'Offizier-Reasoning', desc: 'Der ITDR-Offizier durchdenkt den korrelierten Vorfall, konsultiert die Doctrine für das passende Playbook und die Einsatzregeln und liefert ein strikt strukturiertes Urteil — Klassifizierung, Schwere und die genauen Reaktionsmaßnahmen.' },
      { label: 'Eindämmung', desc: 'Das Kontur handelt sofort: blockiert die Quell-IP, isoliert den Host, rotiert und entwertet Credentials, beendet den bösartigen Prozess. Malware wird vom Antivirus unter Quarantäne gestellt. Der Angriff wird gestoppt, bevor er sich ausbreitet.' },
      { label: 'ROE-Gate & abgestufte Reaktion', desc: 'Vor jeder aktiven Reaktion prüft der Offizier fünf Rules-of-Engagement-Gates — Schwere, Attributionsvertrauen, Angreiferklasse, ob der Angriff andauert, und Ihre Autorisierung. Alle bestanden → die abgestufte Leiter L1–L4. Ein Gate schlägt fehl → Begrenzung auf passive Verteidigung und Eskalation an einen Menschen. Das macht die Reaktion sicher.' },
      { label: 'Forensik & Beweise', desc: 'Alles wird vor der Ausführung unveränderlich protokolliert: Kompromittierungsindikatoren extrahiert, Angreifer attribuiert, vollständige Zeitleiste bewahrt — auditbereit und zulässig.' },
      { label: 'Debriefing → Doctrine', desc: 'Das Ergebnis jedes Vorfalls wird als überprüfbare Lektion in die Doctrine destilliert — bis zur Genehmigung ausstehend, dann live. Jede nächste Entscheidung ist schärfer als die letzte.' },
    ],
    ladderH: 'Die abgestufte Reaktionsleiter',
    ladder: 'Die Reaktion ist kumulativ und ROE-kontrolliert. L1–L2 bleiben auf Ihrem eigenen Server — Honeypots und Desinformation, die dem Angreifer falsche Daten liefern. L3–L4 handeln gegen den Angreifer nur über rechtmäßige Kanäle: Meldung an globale Threat-Intel-Netzwerke und Koordination der Abschaltung mit ISPs, CERTs und Strafverfolgungsbehörden. Der Offizier führt die vollständige Untersuchung durch — Forensik → Attribution → Infrastruktur — bevor irgendetwas über L1 hinausgeht, und trifft nie Dritte.',
    closing: "Aktive Reaktion erfolgt ausschließlich nach Doktrin und mit Ihrer Zustimmung — jede Aktion wird unveränderlich protokolliert.",
  },
  es: {
    h: 'Cómo funciona el contorno — de la señal a la respuesta',
    topoH: 'Dónde funciona',
    topoLead: "En su servidor solo se ejecuta un agente ligero — transmite señales de seguridad por canales cifrados (gRPC + HTTPS). Toda la detección y el razonamiento se ejecutan en la plataforma, en tiempo real.",
    topo: [
      { label: "Capa de detección", desc: "Siete escudos clasifican una amenaza en tiempo real." },
      { label: "Capa de decisión", desc: "El oficial ITDR más Doctrine (ROE, playbooks, threat intel) — razonamiento y política." },
      { label: "Enterprise: dentro de su perímetro", desc: "En Enterprise, nuestro módulo se despliega dentro de su propio perímetro. El reporte de un atacante va solo por vías legales — listas negras públicas, ISP / CERT / autoridades." },
    ],
    topoNote: "Para Enterprise, nuestro módulo se despliega dentro de su propio perímetro — en su infraestructura.",
    stepsH: 'Qué hace el sistema — paso a paso',
    steps: [
      { label: 'Señal', desc: 'En el instante en que algo parece sospechoso, el agente — o el oficial Sysadmin — transmite una señal de seguridad al contorno: inicios de sesión sospechosos, actividad root, un proceso que genera una reverse shell, un archivo marcado por el antivirus.' },
      { label: "Detección", desc: "Siete escudos clasifican la señal en tiempo real — Credential-Guard (credenciales), Privilege-Sentinel (escalada de privilegios), Root-Monitor (root y persistencia en cuentas), Network-Sentinel (fuerza bruta SSH y de puertos, conexiones sospechosas), Process-Monitor (ejecuciones desde /tmp, binarios sospechosos, mineros), Audit-Guard (parada de auditd, borrado de registros), Exfil-Sentinel (salida a direcciones sospechosas, C2) — cada uno devuelve una puntuación de confianza y un mapeo MITRE ATT&CK. Si la severidad es alta, se invoca al oficial." },
      { label: 'Razonamiento del oficial', desc: 'El oficial ITDR razona sobre el incidente correlacionado, consulta la doctrina para el playbook correspondiente y las reglas de enfrentamiento, y devuelve un veredicto estrictamente estructurado — clasificación, severidad y las acciones de respuesta exactas.' },
      { label: 'Contención', desc: 'El contorno actúa de inmediato: bloquea la IP de origen, aísla el host, rota e invalida credenciales, mata el proceso malicioso. El malware es puesto en cuarentena por el antivirus. El ataque se detiene antes de propagarse.' },
      { label: 'Puerta ROE y respuesta graduada', desc: 'Antes de cualquier respuesta activa, el oficial verifica cinco puertas de reglas de enfrentamiento — severidad, confianza de atribución, clase del atacante, si el ataque está en curso, y su autorización. Todas aprobadas → la escalera graduada L1–L4. Cualquier puerta falla → limitado a defensa pasiva y escalado a un humano. Esto es lo que hace segura la respuesta.' },
      { label: 'Forense y evidencia', desc: 'Todo se registra de forma inmutable antes de la ejecución: indicadores de compromiso extraídos, atacante atribuido, cronología completa preservada — listo para auditoría y admisible.' },
      { label: 'Informe → doctrina', desc: 'El resultado de cada incidente se destila de vuelta en la doctrina como una lección revisable — pendiente hasta su aprobación, luego activa. Cada decisión siguiente es más afilada que la anterior.' },
    ],
    ladderH: 'La escalera de respuesta graduada',
    ladder: 'La respuesta es acumulativa y controlada por ROE. L1–L2 se quedan en su propio servidor — honeypots y desinformación que alimentan al atacante con datos falsos. L3–L4 actúan contra el atacante solo por canales legales: reporte a redes globales de threat-intel y coordinación del takedown con ISPs, CERTs y autoridades. El oficial realiza la investigación completa — forense → atribución → infraestructura — antes de nada más allá de L1, y nunca golpea a terceros.',
    closing: "La respuesta activa solo ocurre bajo la doctrina y con su aprobación — cada acción queda registrada de forma inmutable.",
  },
  it: {
    h: 'Come funziona il contorno — dal segnale alla risposta',
    topoH: 'Dove funziona',
    topoLead: "Sul vostro server gira solo un agente leggero — trasmette segnali di sicurezza su canali crittografati (gRPC + HTTPS). Tutta la rilevazione e il ragionamento girano sulla piattaforma, in tempo reale.",
    topo: [
      { label: "Livello di rilevamento", desc: "Sette scudi classificano una minaccia in tempo reale." },
      { label: "Livello decisionale", desc: "L'ufficiale ITDR più Doctrine (ROE, playbook, threat intel) — ragionamento e policy." },
      { label: "Enterprise: dentro il vostro perimetro", desc: "In Enterprise il nostro modulo è distribuito all'interno del vostro perimetro. La segnalazione di un attaccante avviene solo per vie legali — liste nere pubbliche, ISP / CERT / autorità." },
    ],
    topoNote: "Per Enterprise, il nostro modulo viene distribuito all'interno del vostro perimetro — sulla vostra infrastruttura.",
    stepsH: 'Cosa fa il sistema — passo dopo passo',
    steps: [
      { label: 'Segnale', desc: 'Nell\'istante in cui qualcosa sembra sospetto, l\'agente — o l\'ufficiale Sysadmin — trasmette un segnale di sicurezza nel contorno: accessi sospetti, attività root, un processo che genera una reverse shell, un file segnalato dall\'antivirus.' },
      { label: "Rilevamento", desc: "Sette scudi classificano il segnale in tempo reale — Credential-Guard (credenziali), Privilege-Sentinel (escalation di privilegi), Root-Monitor (root e persistenza negli account), Network-Sentinel (brute force SSH e porte, connessioni sospette), Process-Monitor (avvii da /tmp, binari sospetti, miner), Audit-Guard (arresto di auditd, pulizia dei log), Exfil-Sentinel (uscita verso indirizzi sospetti, C2) — ciascuno restituisce un punteggio di confidenza e una mappatura MITRE ATT&CK. Se la gravità è alta, viene invocato l'ufficiale." },
      { label: 'Ragionamento dell\'ufficiale', desc: 'L\'ufficiale ITDR ragiona sull\'incidente correlato, consulta la dottrina per il playbook corrispondente e le regole d\'ingaggio, e restituisce un verdetto rigorosamente strutturato — classificazione, gravità e le azioni di risposta esatte.' },
      { label: 'Contenimento', desc: 'Il contorno agisce immediatamente: blocca l\'IP di origine, isola l\'host, ruota e invalida le credenziali, termina il processo malevolo. Il malware viene messo in quarantena dall\'antivirus. L\'attacco viene fermato prima che si diffonda.' },
      { label: 'Gate ROE e risposta graduata', desc: 'Prima di qualsiasi risposta attiva, l\'ufficiale verifica cinque gate di regole d\'ingaggio — gravità, confidenza di attribuzione, classe dell\'attaccante, se l\'attacco è in corso, e la vostra autorizzazione. Tutti superati → la scala graduata L1–L4. Un gate fallisce → limitato alla difesa passiva ed escalation a un umano. Questo è ciò che rende sicura la risposta.' },
      { label: 'Forense e prove', desc: 'Tutto viene registrato in modo immutabile prima dell\'esecuzione: indicatori di compromissione estratti, attaccante attribuito, cronologia completa preservata — pronto per l\'audit e ammissibile.' },
      { label: 'Debriefing → dottrina', desc: 'Il risultato di ogni incidente viene distillato nella dottrina come lezione rivedibile — in sospeso fino all\'approvazione, poi attivo. Ogni decisione successiva è più affilata della precedente.' },
    ],
    ladderH: 'La scala di risposta graduata',
    ladder: 'La risposta è cumulativa e controllata da ROE. L1–L2 restano sul vostro server — honeypot e disinformazione che alimentano l\'attaccante con dati falsi. L3–L4 agiscono contro l\'attaccante solo tramite canali legali: segnalazione a reti globali di threat-intel e coordinamento del takedown con ISP, CERT e forze dell\'ordine. L\'ufficiale conduce l\'indagine completa — forense → attribuzione → infrastruttura — prima di qualsiasi cosa oltre L1, e non colpisce mai terze parti.',
    closing: "La risposta attiva avviene solo secondo la dottrina e con la vostra approvazione — ogni azione è registrata in modo immutabile.",
  },
  ja: {
    h: 'コンターの仕組み — シグナルから反撃まで',
    topoH: '動作環境',
    topoLead: "サーバー側では軽量エージェントのみが動作し、暗号化チャネル（gRPC + HTTPS）でセキュリティシグナルをストリーミングします。すべての検知と推論はプラットフォーム上でリアルタイムに実行されます。",
    topo: [
      { label: "検知層", desc: "7つのシールドが脅威をリアルタイムで分類します。" },
      { label: "判断層", desc: "ITDRオフィサーとDoctrine（ROE、プレイブック、脅威インテリジェンス）——推論とポリシー。" },
      { label: "Enterprise：お客様の境界内", desc: "Enterpriseでは、当社のモジュールがお客様自身の境界内に展開されます。攻撃者の通報は合法的な手段のみ——公開ブロックリスト、ISP / CERT / 当局——を通じて行われます。" },
    ],
    topoNote: "Enterpriseでは、当社のモジュールがお客様自身の境界内——お客様のインフラ上——に展開されます。",
    stepsH: 'システムの動作 — ステップごと',
    steps: [
      { label: 'シグナル', desc: '何か不審に見える瞬間、エージェント——またはSysadminオフィサー——がセキュリティシグナルをコンターにストリーミングします：不審なログイン、rootアクティビティ、リバースシェルを起動するプロセス、アンチウイルスにフラグされたファイル。' },
      { label: "検知", desc: "7つのシールドがシグナルをリアルタイムで分類します——Credential-Guard (認証情報), Privilege-Sentinel (権限昇格), Root-Monitor (rootとアカウントへの常駐), Network-Sentinel (SSH・ポートへのブルートフォース、不審な接続), Process-Monitor (/tmpからの起動、不審なバイナリ、マイナー), Audit-Guard (auditdの停止、ログ消去), Exfil-Sentinel (不審なアドレスへの送信、C2)——それぞれが信頼度スコアとMITRE ATT&CKマッピングを返します。深刻度が高い場合、オフィサーが呼び出されます。" },
      { label: 'オフィサーの推論', desc: 'ITDRオフィサーが相関したインシデントを推論し、対応するプレイブックと交戦規則についてドクトリンを参照し、厳密に構造化された判定——分類、深刻度、正確な対応アクション——を返します。' },
      { label: '封じ込め', desc: 'コンターは即座に動作します：送信元IPをブロック、ホストを隔離、認証情報をローテーション・無効化、悪意のあるプロセスを終了。マルウェアはアンチウイルスによって隔離されます。攻撃は拡散前に停止されます。' },
      { label: 'ROEゲートと段階的対応', desc: '能動的な対応の前に、オフィサーは5つの交戦規則ゲートを確認します——深刻度、帰属の信頼度、攻撃者クラス、攻撃が進行中か、そしてお客様の承認。すべて合格→段階的なはしごL1～L4。いずれかのゲートが失敗→受動防御にとどめ、人間にエスカレーション。これが対応を安全にする仕組みです。' },
      { label: 'フォレンジックと証拠', desc: '実行前にすべてが不変的に記録されます：侵害指標の抽出、攻撃者の帰属特定、完全なタイムラインの保存——監査対応かつ証拠能力あり。' },
      { label: 'デブリーフ → ドクトリン', desc: '各インシデントの結果は、審査可能な教訓としてドクトリンに蒸留されます——承認まで保留、その後有効化。次の判断は常に前より鋭くなります。' },
    ],
    ladderH: '段階的対応のはしご',
    ladder: '対応は累積的でROEにより制御されます。L1～L2はお客様自身のサーバー内にとどまります——攻撃者に偽データを与えるハニーポットと偽情報。L3～L4は合法的なチャネルを通じてのみ攻撃者に対して行動します：グローバルな脅威インテリジェンスネットワークへの報告、ISP・CERT・法執行機関との連携によるテイクダウン。オフィサーはL1を超える前に完全な調査——フォレンジック→帰属特定→インフラ——を実施し、第三者を攻撃することは決してありません。',
    closing: "能動的な対応は、ドクトリンに基づき、かつお客様の承認のもとでのみ行われます——すべてのアクションは改ざん不能な形で記録されます。",
  },
  uk: {
    h: 'Як працює контур — від сигналу до відповіді',
    topoH: 'Де це працює',
    topoLead: "На вашому сервері працює лише легкий агент — він стрімить сигнали безпеки зашифрованими каналами (gRPC + HTTPS). Уся детекція та reasoning відбуваються на платформі в реальному часі.",
    topo: [
      { label: "Шар детекції", desc: "Сім щитів класифікують загрозу в реальному часі." },
      { label: "Шар рішення", desc: "ITDR Officer плюс Doctrine (ROE, плейбуки, threat intel) — reasoning і політика." },
      { label: "Enterprise: всередині вашого периметра", desc: "В Enterprise наш модуль розгортається всередині вашого власного периметра. Репорт атакувальника йде лише законними каналами: публічні чорні списки, ISP / CERT / правоохоронці." },
    ],
    topoNote: "Для Enterprise наш модуль розгортається всередині вашого власного периметра — на вашій інфраструктурі.",
    stepsH: 'Що робить система — покроково',
    steps: [
      { label: 'Сигнал', desc: 'Щойно щось виглядає підозріло, агент — або Sysadmin Officer — стрімить сигнал безпеки в контур: підозрілі логіни, активність root, процес, що піднімає reverse shell, файл, позначений антивірусом.' },
      { label: "Детекція", desc: "Сім щитів класифікують сигнал у реальному часі — Credential-Guard (облікові дані), Privilege-Sentinel (ескалація прав), Root-Monitor (root і закріплення в акаунтах), Network-Sentinel (перебір SSH і портів, підозрілі з’єднання), Process-Monitor (запуск із /tmp, підозрілі бінарники, майнери), Audit-Guard (зупинка auditd, чистка журналів), Exfil-Sentinel (вихідні на підозрілі адреси, C2) — кожен повертає оцінку впевненості та маппінг MITRE ATT&CK. При високій severity викликається офіцер." },
      { label: 'Reasoning офіцера', desc: 'ITDR Officer осмислює скорельований інцидент, звіряється з доктриною — відповідний плейбук і правила застосування — і повертає чітко структурований вердикт: класифікація, severity та точні дії у відповідь.' },
      { label: 'Стримування', desc: 'Контур діє миттєво: блокує source IP, ізолює хост, ротує та анулює облікові дані, вбиває шкідливий процес. Малваре відправляється в карантин антивірусом. Атака зупинена до того, як пошириться.' },
      { label: 'ROE-гейт і градуйована відповідь', desc: 'Перед будь-якою активною відповіддю офіцер перевіряє п\'ять гейтів правил застосування — severity, впевненість атрибуції, клас атакуючого, чи триває атака, і ваш дозвіл. Усі пройдено → градуйована драбина L1–L4. Будь-який не пройдено → стоп на пасивній обороні й ескалація людині. Саме це робить відповідь безпечною.' },
      { label: 'Форензика і докази', desc: 'Усе логується незмінно до виконання: витягнуто індикатори компрометації (IOC), атакуючий атрибутований, збережено повний таймлайн — готово до аудиту та юридично прийнятно.' },
      { label: 'Дебриф → доктрина', desc: 'Підсумок кожного інциденту дистилюється назад у доктрину як перевірюваний урок — тримається у pending до схвалення, потім у роботі. Кожне наступне рішення гостріше за попереднє.' },
    ],
    ladderH: 'Градуйована драбина протидії',
    ladder: 'Протидія кумулятивна і обмежена ROE. L1–L2 залишаються на вашому сервері — пастки й дезінформація, що годують атакуючого хибними даними. L3–L4 діють проти атакуючого лише законними каналами: репорт у глобальні threat-intel мережі та координація takedown з провайдерами, CERT і правоохоронцями. Офіцер проводить повне розслідування — форензика → атрибуція → інфраструктура — перш ніж щось вище L1, і ніколи не б\'є по третіх сторонах.',
    closing: "Активна протидія трапляється лише за доктриною і з вашого схвалення — кожна дія в незмінному лозі.",
  },
  sr: {
    h: 'Како функционише контур — од сигнала до одговора',
    topoH: 'Где то ради',
    topoLead: "На вашем серверу ради само лаки агент — он стримује безбедносне сигнале шифрованим каналима (gRPC + HTTPS). Сва детекција и резоновање раде на платформи у реалном времену.",
    topo: [
      { label: "Слој детекције", desc: "Седам штитова класификује претњу у реалном времену." },
      { label: "Слој одлучивања", desc: "ITDR официр плус Doctrine (ROE, playbook-ови, threat intel) — резоновање и политика." },
      { label: "Enterprise: унутар вашег периметра", desc: "У Enterprise-у наш модул се поставља унутар вашег сопственог периметра. Пријава нападача иде само законитим каналима — јавне црне листе, ISP / CERT / органи гоњења." },
    ],
    topoNote: "За Enterprise наш модул се поставља унутар вашег сопственог периметра — на вашој инфраструктури.",
    stepsH: 'Шта систем ради — корак по корак',
    steps: [
      { label: 'Сигнал', desc: 'Чим нешто изгледа сумњиво, агент — или Sysadmin официр — стримује безбедносни сигнал у контур: сумњиве пријаве, root активност, процес који покреће reverse shell, фајл означен антивирусом.' },
      { label: "Детекција", desc: "Седам штитова класификује сигнал у реалном времену — Credential-Guard (акредитиви), Privilege-Sentinel (ескалација привилегија), Root-Monitor (root и упорност у налозима), Network-Sentinel (SSH и port brute force, сумњиве везе), Process-Monitor (покретање из /tmp, сумњиви бинарни фајлови, рудари), Audit-Guard (заустављање auditd-а, брисање логова), Exfil-Sentinel (одлазни ка сумњивим адресама, C2) — сваки враћа оцену поузданости и MITRE ATT&CK мапирање. Ако је озбиљност висока, позива се официр." },
      { label: 'Резоновање официра', desc: 'ITDR официр резонује о корелисаном инциденту, консултује доктрину за одговарајући playbook и правила ангажовања, и враћа строго структурисану пресуду — класификацију, озбиљност и тачне акције одговора.' },
      { label: 'Заустављање', desc: 'Контур одмах делује: блокира изворни IP, изолује хост, ротира и поништава акредитиве, убија малициозни процес. Малвер се карантинује антивирусом. Напад се зауставља пре ширења.' },
      { label: 'ROE капија и градуиран одговор', desc: 'Пре било које активне реакције, официр проверава пет капија правила ангажовања — озбиљност, поузданост приписивања, класу нападача, да ли је напад у току, и ваше овлашћење. Све прође → градуирана лестница L1–L4. Било која капија не прође → ограничење на пасивну одбрану и ескалација човеку. Управо то чини одговор безбедним.' },
      { label: 'Форензика и докази', desc: 'Све се неизменљиво бележи пре извршења: издвојени индикатори компромитације, приписан нападач, сачувана комплетна временска линија — спремно за ревизију и правно прихватљиво.' },
      { label: 'Дебрифинг → доктрина', desc: 'Исход сваког инцидента се дестилује назад у доктрину као лекција за преглед — на чекању до одобрења, затим активна. Свака следећа одлука је оштрија од претходне.' },
    ],
    ladderH: 'Лествица градуиране одмазде',
    ladder: 'Одговор је кумулативан и ограничен ROE-ом. L1–L2 остају на вашем сопственом серверу — лажне мете и дезинформације које нападачу дају лажне податке. L3–L4 делују против нападача само законитим каналима: пријава глобалним threat-intel мрежама и координација уклањања са ISP-овима, CERT-овима и органима реда. Официр спроводи потпуну истрагу — форензика → приписивање → инфраструктура — пре било чега изнад L1, и никада не удара треће стране.',
    closing: "Активна одмазда се дешава само по доктрини и уз ваше одобрење — свака акција неизменљиво бележена.",
  },
  pt: {
    h: 'Como funciona o contorno — do sinal ao ataque',
    topoH: 'Onde funciona',
    topoLead: "No seu servidor corre apenas um agente leve — transmite sinais de segurança por canais encriptados (gRPC + HTTPS). Toda a deteção e raciocínio decorrem na plataforma, em tempo real.",
    topo: [
      { label: "Camada de deteção", desc: "Sete escudos classificam uma ameaça em tempo real." },
      { label: "Camada de decisão", desc: "O oficial ITDR mais Doctrine (ROE, playbooks, threat intel) — raciocínio e política." },
      { label: "Enterprise: dentro do seu perímetro", desc: "No Enterprise, o nosso módulo é implementado dentro do seu próprio perímetro. A denúncia de um atacante segue apenas por vias legais — listas negras públicas, ISP / CERT / autoridades." },
    ],
    topoNote: "Para Enterprise, o nosso módulo é implementado dentro do seu próprio perímetro — na sua infraestrutura.",
    stepsH: 'O que o sistema faz — passo a passo',
    steps: [
      { label: 'Sinal', desc: 'No instante em que algo parece suspeito, o agente — ou o oficial Sysadmin — transmite um sinal de segurança para o contorno: logins suspeitos, atividade root, um processo a gerar uma reverse shell, um ficheiro assinalado pelo antivírus.' },
      { label: "Deteção", desc: "Sete escudos classificam o sinal em tempo real — Credential-Guard (credenciais), Privilege-Sentinel (escalada de privilégios), Root-Monitor (root e persistência em contas), Network-Sentinel (força bruta SSH e de portas, ligações suspeitas), Process-Monitor (execuções a partir de /tmp, binários suspeitos, mineradores), Audit-Guard (paragem do auditd, limpeza de registos), Exfil-Sentinel (saída para endereços suspeitos, C2) — cada um devolve uma pontuação de confiança e um mapeamento MITRE ATT&CK. Se a gravidade for alta, o oficial é invocado." },
      { label: 'Raciocínio do oficial', desc: 'O oficial ITDR raciocina sobre o incidente correlacionado, consulta a doutrina para o playbook correspondente e as regras de empenhamento, e devolve um veredito rigorosamente estruturado — classificação, gravidade e as ações de resposta exatas.' },
      { label: 'Contenção', desc: 'O contorno age de imediato: bloqueia o IP de origem, isola o host, roda e invalida credenciais, mata o processo malicioso. O malware é colocado em quarentena pelo antivírus. O ataque é parado antes de se espalhar.' },
      { label: 'Porta ROE e retaliação graduada', desc: 'Antes de qualquer resposta ativa, o oficial verifica cinco portas de regras de empenhamento — gravidade, confiança de atribuição, classe do atacante, se o ataque está em curso, e a sua autorização. Todas aprovadas → a escada graduada L1–L4. Qualquer porta falha → limitado à defesa passiva e escalado para um humano. É isto que torna o ataque seguro.' },
      { label: 'Forense e provas', desc: 'Tudo é registado de forma imutável antes da execução: indicadores de comprometimento extraídos, atacante atribuído, cronologia completa preservada — pronto para auditoria e admissível.' },
      { label: 'Debriefing → doutrina', desc: 'O resultado de cada incidente é destilado de volta na doutrina como uma lição revisável — pendente até aprovação, depois ativa. Cada decisão seguinte é mais afiada do que a anterior.' },
    ],
    ladderH: 'A escada de retaliação graduada',
    ladder: 'A retaliação é cumulativa e controlada por ROE. L1–L2 ficam no seu próprio servidor — honeypots e desinformação que alimentam o atacante com dados falsos. L3–L4 agem contra o atacante apenas por canais legais: reporte a redes globais de threat-intel e coordenação do takedown com ISPs, CERTs e forças da ordem. O oficial conduz a investigação completa — forense → atribuição → infraestrutura — antes de qualquer coisa além de L1, e nunca atinge terceiros.',
    closing: "A resposta ativa só ocorre segundo a doutrina e com a sua aprovação — cada ação fica registada de forma imutável.",
  },
  hi: {
    h: 'कॉन्टूर कैसे काम करता है — सिग्नल से स्ट्राइक तक',
    topoH: 'यह कहाँ चलता है',
    topoLead: "आपके सर्वर पर केवल एक हल्का एजेंट चलता है — यह एन्क्रिप्टेड चैनलों (gRPC + HTTPS) पर सुरक्षा सिग्नल स्ट्रीम करता है। सारी डिटेक्शन और रीज़निंग प्लेटफ़ॉर्म पर रियल-टाइम में होती है।",
    topo: [
      { label: "डिटेक्शन लेयर", desc: "सात शील्ड खतरे को रियल-टाइम में वर्गीकृत करते हैं।" },
      { label: "निर्णय लेयर", desc: "ITDR ऑफिसर प्लस Doctrine (ROE, playbooks, threat intel) — रीज़निंग और नीति।" },
      { label: "Enterprise: आपकी परिधि के भीतर", desc: "Enterprise में हमारा मॉड्यूल आपकी अपनी परिधि के भीतर तैनात होता है। हमलावर की रिपोर्ट केवल वैध चैनलों से जाती है — सार्वजनिक ब्लॉकलिस्ट, ISP / CERT / कानून प्रवर्तन।" },
    ],
    topoNote: "Enterprise के लिए हमारा मॉड्यूल आपकी अपनी परिधि के भीतर — आपके इन्फ्रास्ट्रक्चर पर — तैनात होता है।",
    stepsH: 'सिस्टम क्या करता है — चरण दर चरण',
    steps: [
      { label: 'सिग्नल', desc: 'जिस क्षण कुछ गलत लगता है, एजेंट — या Sysadmin ऑफिसर — कॉन्टूर में एक सुरक्षा सिग्नल स्ट्रीम करता है: संदिग्ध लॉगिन, root गतिविधि, एक प्रोसेस जो reverse shell बनाता है, एक फ़ाइल जिसे एंटीवायरस ने फ़्लैग किया।' },
      { label: "डिटेक्शन", desc: "सात शील्ड सिग्नल को रियल-टाइम में वर्गीकृत करते हैं — Credential-Guard (क्रेडेंशियल), Privilege-Sentinel (विशेषाधिकार वृद्धि), Root-Monitor (root और खातों में पैठ), Network-Sentinel (SSH व पोर्ट ब्रूट-फ़ोर्स, संदिग्ध कनेक्शन), Process-Monitor (/tmp से लॉन्च, संदिग्ध बाइनरी, माइनर), Audit-Guard (auditd रोकना, लॉग मिटाना), Exfil-Sentinel (संदिग्ध पतों पर आउटबाउंड, C2) — प्रत्येक एक विश्वास स्कोर और MITRE ATT&CK मैपिंग लौटाता है। गंभीरता अधिक हो तो ऑफिसर को बुलाया जाता है।" },
      { label: 'ऑफिसर रीज़निंग', desc: 'ITDR ऑफिसर सहसंबद्ध घटना पर विचार करता है, मिलान playbook और सगाई के नियमों के लिए सिद्धांत से परामर्श करता है, और एक कड़ाई से संरचित फैसला लौटाता है — वर्गीकरण, गंभीरता, और सटीक प्रतिक्रिया कार्रवाई।' },
      { label: 'रोकथाम', desc: 'कॉन्टूर तुरंत कार्य करता है: स्रोत IP को ब्लॉक करता है, होस्ट को अलग करता है, क्रेडेंशियल घुमाता और अमान्य करता है, दुर्भावनापूर्ण प्रोसेस को मारता है। मैलवेयर एंटीवायरस द्वारा क्वारंटीन किया जाता है। हमला फैलने से पहले रोक दिया जाता है।' },
      { label: 'ROE गेट और स्तरीय प्रतिक्रिया', desc: 'किसी भी सक्रिय प्रतिक्रिया से पहले, ऑफिसर पांच सगाई नियम गेट जांचता है — गंभीरता, एट्रिब्यूशन कॉन्फिडेंस, हमलावर वर्ग, क्या हमला जारी है, और आपका प्राधिकरण। सभी पास → स्तरीय सीढ़ी L1–L4। कोई भी गेट विफल → निष्क्रिय रक्षा तक सीमित और मानव को एस्केलेट। यही प्रतिक्रिया को सुरक्षित बनाता है।' },
      { label: 'फोरेंसिक्स और सबूत', desc: 'निष्पादन से पहले सब कुछ अपरिवर्तनीय रूप से लॉग किया जाता है: समझौते के संकेतक निकाले गए, हमलावर की पहचान की गई, पूरी टाइमलाइन संरक्षित — ऑडिट-तैयार और स्वीकार्य।' },
      { label: 'डीब्रीफ → सिद्धांत', desc: 'हर घटना का परिणाम समीक्षा योग्य सबक के रूप में सिद्धांत में वापस डिस्टिल्ड होता है — अनुमोदन तक लंबित, फिर लाइव। हर अगला निर्णय पिछले से तेज़ होता है।' },
    ],
    ladderH: 'स्तरीय प्रतिक्रिया सीढ़ी',
    ladder: 'प्रतिक्रिया संचयी और ROE-नियंत्रित है। L1–L2 आपके अपने सर्वर पर रहते हैं — हनीपॉट्स और गलत सूचना जो हमलावर को झूठा डेटा देती है। L3–L4 केवल वैध चैनलों के माध्यम से हमलावर के खिलाफ कार्य करते हैं: वैश्विक थ्रेट-इंटेल नेटवर्क को रिपोर्टिंग और ISPs, CERTs और कानून प्रवर्तन के साथ टेकडाउन का समन्वय। ऑफिसर L1 से आगे कुछ भी करने से पहले पूरी जांच चलाता है — फोरेंसिक्स → एट्रिब्यूशन → इन्फ्रास्ट्रक्चर — और कभी तीसरे पक्ष पर प्रहार नहीं करता।',
    closing: "सक्रिय प्रतिक्रिया केवल सिद्धांत (doctrine) के तहत और आपकी स्वीकृति से होती है — हर कार्रवाई अपरिवर्तनीय रूप से लॉग होती है।",
  },
  tr: {
    h: 'Kontur nasıl çalışır — sinyalden vuruşa',
    topoH: 'Nerede çalışır',
    topoLead: "Sunucunuzda yalnızca hafif bir ajan çalışır — güvenlik sinyallerini şifreli kanallar (gRPC + HTTPS) üzerinden akışa geçirir. Tüm tespit ve akıl yürütme platformda gerçek zamanlı çalışır.",
    topo: [
      { label: "Tespit katmanı", desc: "Yedi kalkan bir tehdidi gerçek zamanlı sınıflandırır." },
      { label: "Karar katmanı", desc: "ITDR görevlisi artı Doctrine (ROE, playbooklar, threat intel) — akıl yürütme ve politika." },
      { label: "Enterprise: çevrenizin içinde", desc: "Enterprise'ta modülümüz kendi çevrenizin içinde konuşlandırılır. Saldırgan bildirimi yalnızca yasal kanallardan yapılır — herkese açık engelleme listeleri, ISP / CERT / kolluk." },
    ],
    topoNote: "Enterprise için modülümüz kendi çevrenizin içinde — kendi altyapınızda — konuşlandırılır.",
    stepsH: 'Sistem ne yapar — adım adım',
    steps: [
      { label: 'Sinyal', desc: 'Bir şeyler yanlış göründüğü anda, ajan — veya Sysadmin görevlisi — bir güvenlik sinyalini konturuna akıtır: şüpheli girişler, root etkinliği, ters kabuk başlatan bir işlem, antivirüs tarafından işaretlenen bir dosya.' },
      { label: "Tespit", desc: "Yedi kalkan sinyali gerçek zamanlı sınıflandırır — Credential-Guard (kimlik bilgileri), Privilege-Sentinel (ayrıcalık yükseltme), Root-Monitor (root ve hesaplarda kalıcılık), Network-Sentinel (SSH ve port kaba kuvvet saldırıları, şüpheli bağlantılar), Process-Monitor (/tmp'den çalıştırma, şüpheli ikili dosyalar, madenciler), Audit-Guard (auditd'nin durdurulması, günlük silme), Exfil-Sentinel (şüpheli adreslere giden trafik, C2) — her biri bir güven skoru ve MITRE ATT&CK eşlemesi döndürür. Şiddet yüksekse görevli çağrılır." },
      { label: 'Görevli akıl yürütmesi', desc: 'ITDR görevlisi ilişkilendirilmiş olay üzerinde akıl yürütür, eşleşen playbook ve angajman kuralları için doktrine danışır ve sıkı biçimde yapılandırılmış bir karar döndürür — sınıflandırma, şiddet ve tam yanıt eylemleri.' },
      { label: 'Sınırlama', desc: 'Kontur hemen harekete geçer: kaynak IP\'yi engeller, ana bilgisayarı izole eder, kimlik bilgilerini döndürür ve geçersiz kılar, kötü amaçlı işlemi öldürür. Kötü amaçlı yazılım antivirüs tarafından karantinaya alınır. Saldırı yayılmadan önce durdurulur.' },
      { label: 'ROE kapısı ve kademeli müdahale', desc: "Herhangi bir aktif yanıttan önce, görevli beş angajman kuralı kapısını kontrol eder — şiddet, atıf güveni, saldırgan sınıfı, saldırının devam edip etmediği ve yetkilendirmeniz. Hepsi geçerse → kademeli merdiven L1–L4. Herhangi bir kapı başarısız olursa → pasif savunmaya sınırlandırma ve bir insana eskalasyon. Müdahaleyi güvenli kılan budur." },
      { label: 'Adli tıp ve kanıt', desc: 'Yürütmeden önce her şey değiştirilemez şekilde kaydedilir: ele geçirilme göstergeleri çıkarılır, saldırgan atfedilir, tam zaman çizelgesi korunur — denetime hazır ve kabul edilebilir.' },
      { label: 'Değerlendirme → doktrin', desc: 'Her olayın sonucu, gözden geçirilebilir bir ders olarak doktrine geri damıtılır — onaylanana kadar beklemede, sonra canlı. Her bir sonraki karar bir öncekinden daha keskindir.' },
    ],
    ladderH: 'Kademeli müdahale merdiveni',
    ladder: "Misilleme birikimlidir ve ROE tarafından kısıtlanır. L1–L2 kendi sunucunuzda kalır — saldırgana sahte veri besleyen bal küpleri ve yanlış bilgilendirme. L3–L4 saldırgana karşı yalnızca yasal kanallar aracılığıyla hareket eder: küresel threat-intel ağlarına bildirim ve ISS'ler, CERT'ler ve kolluk kuvvetleriyle kapatma koordinasyonu. Görevli, L1'in ötesinde herhangi bir şeyden önce tam soruşturmayı yürütür — adli tıp → atıf → altyapı — ve asla üçüncü tarafları vurmaz.",
    closing: "Aktif yanıt yalnızca doktrin çerçevesinde ve sizin onayınızla gerçekleşir — her eylem değiştirilemez şekilde kaydedilir.",
  },
  ar: {
    h: 'كيف يعمل المحيط — من الإشارة إلى الضربة',
    topoH: 'أين يعمل',
    topoLead: "يعمل على خادمك وكيل خفيف فقط — يبث إشارات الأمان عبر قنوات مشفرة (gRPC + HTTPS). يجري كل الكشف والاستدلال على المنصة في الوقت الفعلي.",
    topo: [
      { label: "طبقة الكشف", desc: "سبعة دروع تصنف التهديد في الوقت الفعلي." },
      { label: "طبقة القرار", desc: "ضابط ITDR بالإضافة إلى Doctrine (ROE، كتيبات اللعب، معلومات التهديد) — الاستدلال والسياسة." },
      { label: "Enterprise: داخل محيطك", desc: "في Enterprise تُنشر وحدتنا داخل محيطك الخاص. يتم الإبلاغ عن المهاجم عبر القنوات القانونية فقط — قوائم الحظر العامة، مزودو الإنترنت / CERT / جهات إنفاذ القانون." },
    ],
    topoNote: "في Enterprise تُنشر وحدتنا داخل محيطك الخاص — على بنيتك التحتية.",
    stepsH: 'ما الذي يفعله النظام — خطوة بخطوة',
    steps: [
      { label: 'الإشارة', desc: 'في اللحظة التي يبدو فيها شيء ما خاطئًا، يقوم الوكيل — أو ضابط Sysadmin — ببث إشارة أمان إلى المحيط: عمليات تسجيل دخول مشبوهة، نشاط root، عملية تُنشئ reverse shell، ملف تم وضع علامة عليه من قِبل مكافح الفيروسات.' },
      { label: "الكشف", desc: "سبعة دروع تصنف الإشارة في الوقت الفعلي — Credential-Guard (بيانات الاعتماد), Privilege-Sentinel (رفع الصلاحيات), Root-Monitor (root والتمركز في الحسابات), Network-Sentinel (هجمات القوة الغاشمة على SSH والمنافذ، اتصالات مشبوهة), Process-Monitor (التشغيل من /tmp، ملفات تنفيذية مشبوهة، برامج تعدين), Audit-Guard (إيقاف auditd، مسح السجلات), Exfil-Sentinel (اتصالات صادرة إلى عناوين مشبوهة، C2) — ويعيد كل منها درجة ثقة وتعيينًا وفق MITRE ATT&CK. إذا كانت الخطورة عالية يُستدعى الضابط." },
      { label: 'استدلال الضابط', desc: 'يستدل ضابط ITDR على الحادثة المرتبطة، ويستشير العقيدة للحصول على الكتيب المطابق وقواعد الاشتباك، ويعيد حكمًا منظمًا بدقة — التصنيف والخطورة والإجراءات الدقيقة للاستجابة.' },
      { label: 'الاحتواء', desc: 'يتصرف المحيط على الفور: يحظر عنوان IP المصدر، يعزل المضيف، يُدوّر ويُبطل بيانات الاعتماد، يقتل العملية الخبيثة. يتم عزل البرامج الضارة بواسطة مكافح الفيروسات. يتم إيقاف الهجوم قبل أن ينتشر.' },
      { label: 'بوابة ROE والاستجابة المتدرجة', desc: 'قبل أي استجابة نشطة، يتحقق الضابط من خمس بوابات لقواعد الاشتباك — الخطورة، ثقة الإسناد، فئة المهاجم، ما إذا كان الهجوم مستمرًا، وتفويضك. إذا نجحت جميعها → السلم المتدرج L1–L4. إذا فشلت أي بوابة → الاقتصار على الدفاع السلبي والتصعيد إلى إنسان. هذا ما يجعل الاستجابة آمنة.' },
      { label: 'الطب الشرعي والأدلة', desc: 'يتم تسجيل كل شيء بشكل غير قابل للتغيير قبل التنفيذ: استخراج مؤشرات الاختراق، إسناد المهاجم، الحفاظ على الجدول الزمني الكامل — جاهز للتدقيق ومقبول قانونيًا.' },
      { label: 'الإحاطة → العقيدة', desc: 'يتم تقطير نتيجة كل حادثة مرة أخرى إلى العقيدة كدرس قابل للمراجعة — معلق حتى الموافقة، ثم مباشر. كل قرار تالٍ أكثر حدة من سابقه.' },
    ],
    ladderH: 'سلم الاستجابة المتدرج',
    ladder: 'الاستجابة تراكمية ومقيدة بـ ROE. تبقى L1–L2 على خادمك الخاص — مصائد العسل والتضليل التي تغذي المهاجم ببيانات كاذبة. تتصرف L3–L4 ضد المهاجم فقط عبر قنوات قانونية: الإبلاغ لشبكات معلومات التهديد العالمية والتنسيق لإزالة البنية التحتية مع مزودي خدمة الإنترنت وCERT وجهات إنفاذ القانون. يجري الضابط التحقيق الكامل — الطب الشرعي → الإسناد → البنية التحتية — قبل أي شيء يتجاوز L1، ولا يضرب أطرافًا ثالثة أبدًا.',
    closing: "لا تحدث الاستجابة النشطة إلا ضمن العقيدة وبموافقتكم — وكل إجراء يُسجَّل بشكل غير قابل للتعديل.",
  },
  el: {
    h: 'Πώς λειτουργεί το περίγραμμα — από το σήμα στο χτύπημα',
    topoH: 'Πού λειτουργεί',
    topoLead: "Στον διακομιστή σας εκτελείται μόνο ένας ελαφρύς πράκτορας — μεταδίδει σήματα ασφαλείας μέσω κρυπτογραφημένων καναλιών (gRPC + HTTPS). Όλη η ανίχνευση και η συλλογιστική εκτελούνται στην πλατφόρμα, σε πραγματικό χρόνο.",
    topo: [
      { label: "Επίπεδο ανίχνευσης", desc: "Επτά ασπίδες ταξινομούν μια απειλή σε πραγματικό χρόνο." },
      { label: "Επίπεδο απόφασης", desc: "Ο αξιωματικός ITDR συν το Doctrine (ROE, playbooks, threat intel) — συλλογιστική και πολιτική." },
      { label: "Enterprise: εντός της περιμέτρου σας", desc: "Στο Enterprise η μονάδα μας αναπτύσσεται εντός της δικής σας περιμέτρου. Η αναφορά ενός επιτιθέμενου γίνεται μόνο μέσω νόμιμων καναλιών — δημόσιες μαύρες λίστες, ISP / CERT / αρχές." },
    ],
    topoNote: "Για το Enterprise, η μονάδα μας αναπτύσσεται εντός της δικής σας περιμέτρου — στη δική σας υποδομή.",
    stepsH: 'Τι κάνει το σύστημα — βήμα προς βήμα',
    steps: [
      { label: 'Σήμα', desc: 'Τη στιγμή που κάτι φαίνεται ύποπτο, ο πράκτορας — ή ο αξιωματικός Sysadmin — μεταδίδει ένα σήμα ασφαλείας στο περίγραμμα: ύποπτες συνδέσεις, δραστηριότητα root, μια διεργασία που δημιουργεί reverse shell, ένα αρχείο που επισημάνθηκε από το antivirus.' },
      { label: "Ανίχνευση", desc: "Επτά ασπίδες ταξινομούν το σήμα σε πραγματικό χρόνο — Credential-Guard (διαπιστευτήρια), Privilege-Sentinel (κλιμάκωση προνομίων), Root-Monitor (root και παραμονή σε λογαριασμούς), Network-Sentinel (brute force SSH και θυρών, ύποπτες συνδέσεις), Process-Monitor (εκκινήσεις από /tmp, ύποπτα δυαδικά, miners), Audit-Guard (διακοπή auditd, εκκαθάριση αρχείων καταγραφής), Exfil-Sentinel (εξερχόμενα προς ύποπτες διευθύνσεις, C2) — καθεμία επιστρέφει ένα σκορ εμπιστοσύνης και μια αντιστοίχιση MITRE ATT&CK. Αν η σοβαρότητα είναι υψηλή, καλείται ο αξιωματικός." },
      { label: 'Συλλογιστική αξιωματικού', desc: 'Ο αξιωματικός ITDR συλλογίζεται πάνω στο συσχετισμένο περιστατικό, συμβουλεύεται το δόγμα για το αντίστοιχο playbook και τους κανόνες εμπλοκής, και επιστρέφει μια αυστηρά δομημένη ετυμηγορία — ταξινόμηση, σοβαρότητα και τις ακριβείς ενέργειες απόκρισης.' },
      { label: 'Περιορισμός', desc: 'Το περίγραμμα ενεργεί αμέσως: μπλοκάρει την IP πηγής, απομονώνει τον host, εναλλάσσει και ακυρώνει διαπιστευτήρια, τερματίζει την κακόβουλη διεργασία. Το κακόβουλο λογισμικό τίθεται σε καραντίνα από το antivirus. Η επίθεση σταματά πριν εξαπλωθεί.' },
      { label: 'Πύλη ROE & διαβαθμισμένη απόκριση', desc: 'Πριν από οποιαδήποτε ενεργή απόκριση, ο αξιωματικός ελέγχει πέντε πύλες κανόνων εμπλοκής — σοβαρότητα, εμπιστοσύνη απόδοσης, κατηγορία επιτιθέμενου, αν η επίθεση είναι σε εξέλιξη, και την εξουσιοδότησή σας. Όλες περνούν → η διαβαθμισμένη κλίμακα L1–L4. Οποιαδήποτε πύλη αποτυγχάνει → περιορισμός σε παθητική άμυνα και κλιμάκωση σε άνθρωπο. Αυτό κάνει την απόκριση ασφαλή.' },
      { label: 'Εγκληματολογία & αποδεικτικά στοιχεία', desc: 'Όλα καταγράφονται αμετάβλητα πριν την εκτέλεση: εξάγονται δείκτες παραβίασης, αποδίδεται ο επιτιθέμενος, διατηρείται το πλήρες χρονοδιάγραμμα — έτοιμο για έλεγχο και αποδεκτό.' },
      { label: 'Απολογισμός → δόγμα', desc: 'Το αποτέλεσμα κάθε περιστατικού αποστάζεται πίσω στο δόγμα ως ένα εξετάσιμο μάθημα — σε αναμονή έως την έγκριση, μετά ενεργό. Κάθε επόμενη απόφαση είναι πιο αιχμηρή από την προηγούμενη.' },
    ],
    ladderH: 'Η κλίμακα διαβαθμισμένου αντιποίνου',
    ladder: 'Το αντίποινο είναι σωρευτικό και ελέγχεται από τους ROE. Τα L1–L2 παραμένουν στον δικό σας διακομιστή — honeypots και παραπληροφόρηση που τροφοδοτούν τον επιτιθέμενο με ψευδή δεδομένα. Τα L3–L4 ενεργούν κατά του επιτιθέμενου μόνο μέσω νόμιμων καναλιών: αναφορά σε παγκόσμια δίκτυα threat-intel και συντονισμός κατάργησης με ISP, CERT και αρχές επιβολής νόμου. Ο αξιωματικός διεξάγει την πλήρη έρευνα — εγκληματολογία → απόδοση → υποδομή — πριν από οτιδήποτε πέρα από το L1, και ποτέ δεν χτυπά τρίτα μέρη.',
    closing: "Η ενεργή απόκριση γίνεται μόνο βάσει δόγματος και με την έγκρισή σας — κάθε ενέργεια καταγράφεται αμετάβλητα.",
  },
};

function Step({ n, item }: { n: number; item: Item }) {
  return (
    <div className="mb-6 flex gap-4">
      <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-rose-500/20 text-sm font-bold text-rose-300">
        {n}
      </span>
      <p className="text-white/80">
        <span className="font-semibold text-white">{item.label}.</span>{' '}
        <span className="text-white/70">{item.desc}</span>
      </p>
    </div>
  );
}

const CYCLE_NODES = ['Signal', 'Detect · 7 shields', 'Officer reasons', 'Contain', 'ROE gate', 'Forensics', 'Debrief → doctrine'];
const DETECT_NODES = ['Security signal', '7 shields classify in real time', 'Confidence + MITRE', 'High severity → Officer'];
const GATE_NODES = ['Incident correlated', 'Severity ≥ 8', 'Attribution ≥ 85%', 'Actor: nation-state / crime', 'Ongoing + authorized', 'All pass → L1–L4', 'Any fail → cap L1 + escalate'];
const GATE_COLORS = ['#22d3ee', '#38bdf8', '#818cf8', '#a855f7', '#f59e0b', '#34d399', '#fb7185'];
const LADDER_NODES = ['L1 Passive · honeypot', 'L2 Active deception', 'L3 Coordinated takedown', 'L4 Advanced'];
const LADDER_COLORS = ['#fbbf24', '#f59e0b', '#fb7185', '#ef4444'];
const DEBRIEF_NODES = ['Incident outcome', 'Distill lesson', 'Doctrine · pending', 'Approved → live', 'Smarter next time'];

/** ITDR block — full operating contour, prose broken up by schemas. Prose en/ru/zh; diagrams EN. */
export default function ItdrHowItWorks() {
  const { locale } = useLocale();
  const d = DATA[locale] ?? DATA.en;

  return (
    <section className="border-b border-white/5 py-16">
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="mb-8 text-3xl font-bold text-white md:text-4xl">{d.h}</h2>

        {/* Where it runs */}
        <h3 className="mb-3 text-2xl font-bold text-white">{d.topoH}</h3>
        <p className="mb-6 max-w-3xl text-lg leading-relaxed text-white/80">{d.topoLead}</p>
        <ul className="mb-6 space-y-4">
          {d.topo.map((t) => (
            <li key={t.label} className="border-l-2 border-rose-500/40 pl-4">
              <span className="font-semibold text-white">{t.label}</span>{' '}
              <span className="text-white/70">— {t.desc}</span>
            </li>
          ))}
        </ul>
        <p className="mb-8 rounded-xl border border-amber-400/25 bg-amber-400/5 p-4 text-sm text-amber-100/80">
          {d.topoNote}
        </p>

        {/* Schema 1 — topology */}
        <ItdrTopologyMap />

        {/* What the system does */}
        <h3 className="mb-5 text-2xl font-bold text-white">{d.stepsH}</h3>

        {/* Schema 2 — operating cycle */}
        <FlowMap caption="Operating cycle" items={CYCLE_NODES} />

        <Step n={1} item={d.steps[0]} />
        <Step n={2} item={d.steps[1]} />
        {/* Schema 3 — detection */}
        <FlowMap caption="Detection" items={DETECT_NODES} colors={['#22d3ee', '#fb7185', '#a855f7', '#34d399']} />

        <Step n={3} item={d.steps[2]} />
        <Step n={4} item={d.steps[3]} />

        <Step n={5} item={d.steps[4]} />
        {/* Schema 4 — ROE gate */}
        <FlowMap caption="ROE safety gate" items={GATE_NODES} colors={GATE_COLORS} />

        {/* Retaliation ladder */}
        <h3 className="mb-3 mt-4 text-2xl font-bold text-white">{d.ladderH}</h3>
        <p className="mb-6 max-w-3xl text-lg leading-relaxed text-white/80">{d.ladder}</p>
        {/* Schema 5 — ladder */}
        <FlowMap caption="Graduated response — cumulative, ROE-gated" items={LADDER_NODES} colors={LADDER_COLORS} />

        <Step n={6} item={d.steps[5]} />
        <Step n={7} item={d.steps[6]} />
        {/* Schema 6 — debrief loop */}
        <FlowMap caption="Debrief → doctrine learns" items={DEBRIEF_NODES} />

        <p className="rounded-xl border border-white/10 bg-white/5 p-4 text-center text-sm font-medium text-white/70">
          {d.closing}
        </p>
      </div>
    </section>
  );
}
