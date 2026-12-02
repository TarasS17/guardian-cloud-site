'use client';

import { useEffect, useState } from 'react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import WaitlistForm from '@/components/WaitlistForm';

/*
 * Кнопка регистрации, общая для Guardian Cloud и AI Studio.
 *
 * Оба контура сейчас недоступны: cloud.alfa-can.com и studio.alfa-can.com не отвечают
 * (переезд с GCP). Кнопки НЕ отключены и не ведут в оборванное соединение, по клику
 * открывается баннер с честным уведомлением и формой: посетитель оставляет почту и
 * получает письмо, когда регистрация откроется. Тупик превращается в лид.
 *
 * Два текста:
 *   product="cloud" , идут технические работы, откроется в ближайшее время;
 *   product="studio", запуск платформы 10 августа 2026, предрегистрация с 1 августа (таймер до неё).
 *
 * 👉 Вернуть регистрацию: выставить нужный флаг в OPEN. Больше ничего менять не нужно —
 *    все точки входа ходят через этот компонент.
 */

// 02.12.2026 (владелец): Cloud закрыт до запуска 10.12.2026 — окно с объявлением и формой лида (компания, страна, почта → info@alfa-can.com).
export const OPEN: Record<Product, boolean> = { cloud: false, studio: false };

export const URLS: Record<Product, string> = {
  cloud: 'https://cloud.alfa-can.com/register',
  studio: 'https://studio.alfa-can.com',
};

export type Product = 'cloud' | 'studio';

type Copy = { title: string; body: string; ask: string; close: string; countdown_label?: string };

const COPY: Record<Product, Record<string, Copy>> = {
  cloud: {
    ru: {
      title: 'Идёт модернизация платформы',
      body: 'Сейчас проводится модернизация платформы. Запуск — 10 декабря 2026 г.',
      ask: 'Если вы оставите свою почту, мы сообщим вам лично, чтобы вы могли полностью протестировать работу новой архитектуры и функций платформы α-Cloud (Guardian Cloud). Надеемся, что вы станете нашим клиентом.',
      close: 'Закрыть',
    },
    en: {
      title: 'The platform is being upgraded',
      body: 'We are upgrading the platform right now. Launch: 10 December 2026.',
      ask: 'Leave your e-mail and we will let you know personally, so you can fully test the new architecture and features of the α-Cloud platform (Guardian Cloud). We hope you will become our client.',
      close: 'Close',
    },
    zh: {
      title: '平台正在升級',
      body: '平台目前正在進行升級，將於 2026 年 12 月 10 日上線。',
      ask: '留下您的電子郵件，我們會親自通知您，讓您全面測試 α-Cloud 平台（Guardian Cloud）的新架構與功能。期待您成為我們的客戶。',
      close: '關閉',
    },
    fr: { title: 'La plateforme est en cours de modernisation', body: 'Nous modernisons actuellement la plateforme. Lancement : 10 décembre 2026.', ask: "Laissez votre e-mail et nous vous préviendrons personnellement pour que vous puissiez tester pleinement la nouvelle architecture et les fonctions de la plateforme α-Cloud (Guardian Cloud). Nous espérons vous compter parmi nos clients.", close: 'Fermer' },
    de: { title: 'Die Plattform wird modernisiert', body: 'Wir modernisieren die Plattform gerade. Start: 10. Dezember 2026.', ask: 'Hinterlassen Sie Ihre E-Mail, dann informieren wir Sie persönlich, damit Sie die neue Architektur und die Funktionen der Plattform α-Cloud (Guardian Cloud) vollständig testen können. Wir hoffen, Sie als Kunden zu gewinnen.', close: 'Schließen' },
    es: { title: 'La plataforma se está modernizando', body: 'Estamos modernizando la plataforma. Lanzamiento: 10 de diciembre de 2026.', ask: 'Déjanos tu correo y te avisaremos personalmente para que puedas probar a fondo la nueva arquitectura y las funciones de la plataforma α-Cloud (Guardian Cloud). Esperamos que te conviertas en nuestro cliente.', close: 'Cerrar' },
    it: { title: 'La piattaforma è in fase di aggiornamento', body: 'Stiamo aggiornando la piattaforma. Lancio: 10 dicembre 2026.', ask: "Lasciaci la tua e-mail e ti avviseremo personalmente, così potrai testare a fondo la nuova architettura e le funzioni della piattaforma α-Cloud (Guardian Cloud). Speriamo che diventerai nostro cliente.", close: 'Chiudi' },
    ja: { title: 'プラットフォームを刷新中です', body: '現在プラットフォームの刷新を行っています。ローンチは2026年12月10日です。', ask: 'メールアドレスを残していただければ、α-Cloud（Guardian Cloud）プラットフォームの新しいアーキテクチャと機能を十分にお試しいただけるよう、個別にご連絡します。お客様になっていただけることを願っています。', close: '閉じる' },
    uk: { title: 'Триває модернізація платформи', body: 'Зараз триває модернізація платформи. Запуск — 10 грудня 2026 р.', ask: 'Якщо ви залишите свою пошту, ми повідомимо вас особисто, щоб ви могли повністю протестувати роботу нової архітектури та функцій платформи α-Cloud (Guardian Cloud). Сподіваємося, що ви станете нашим клієнтом.', close: 'Закрити' },
    sr: { title: 'Платформа се модернизује', body: 'Тренутно модернизујемо платформу. Покретање: 10. децембар 2026.', ask: 'Ако оставите своју адресу е-поште, обавестићемо вас лично како бисте могли у потпуности да тестирате нову архитектуру и функције платформе α-Cloud (Guardian Cloud). Надамо се да ћете постати наш клијент.', close: 'Затвори' },
    pt: { title: 'A plataforma está a ser modernizada', body: 'Estamos a modernizar a plataforma. Lançamento: 10 de dezembro de 2026.', ask: 'Deixe o seu e-mail e avisamo-lo pessoalmente, para que possa testar a fundo a nova arquitetura e as funções da plataforma α-Cloud (Guardian Cloud). Esperamos que se torne nosso cliente.', close: 'Fechar' },
    hi: { title: 'प्लेटफ़ॉर्म का आधुनिकीकरण चल रहा है', body: 'अभी प्लेटफ़ॉर्म का आधुनिकीकरण किया जा रहा है। लॉन्च: 10 दिसंबर 2026।', ask: 'अपना ईमेल छोड़ें, हम आपको व्यक्तिगत रूप से सूचित करेंगे ताकि आप α-Cloud (Guardian Cloud) प्लेटफ़ॉर्म की नई संरचना और सुविधाओं का पूरा परीक्षण कर सकें। हमें आशा है कि आप हमारे ग्राहक बनेंगे।', close: 'बंद करें' },
    tr: { title: 'Platform modernize ediliyor', body: 'Platformu şu anda modernize ediyoruz. Lansman: 10 Aralık 2026.', ask: "E-postanızı bırakın, α-Cloud (Guardian Cloud) platformunun yeni mimarisini ve işlevlerini tam olarak test edebilmeniz için size bizzat haber verelim. Müşterimiz olmanızı umuyoruz.", close: 'Kapat' },
    ar: { title: 'المنصة قيد التحديث', body: 'نقوم حاليًا بتحديث المنصة. الإطلاق: 10 ديسمبر 2026.', ask: 'اترك بريدك الإلكتروني وسنبلغك شخصيًا لتتمكن من اختبار البنية الجديدة ووظائف منصة α-Cloud (Guardian Cloud) بالكامل. نأمل أن تصبح عميلًا لدينا.', close: 'إغلاق' },
    el: { title: 'Η πλατφόρμα εκσυγχρονίζεται', body: 'Αυτή τη στιγμή εκσυγχρονίζουμε την πλατφόρμα. Κυκλοφορία: 10 Δεκεμβρίου 2026.', ask: 'Αφήστε το e-mail σας και θα σας ενημερώσουμε προσωπικά, ώστε να δοκιμάσετε πλήρως τη νέα αρχιτεκτονική και τις λειτουργίες της πλατφόρμας α-Cloud (Guardian Cloud). Ελπίζουμε να γίνετε πελάτης μας.', close: 'Κλείσιμο' },
  },
  studio: {
    ru: {
      title: 'Регистрация',
      body: 'Запуск платформы состоится 10 августа. Регистрация открывается 1 августа.',
      countdown_label: 'До открытия регистрации',
      ask: '',
      close: 'Закрыть',
    },
    en: {
      title: 'Registration',
      body: 'The platform launches on 10 August. Registration opens on 1 August.',
      countdown_label: 'Until registration opens',
      ask: '',
      close: 'Close',
    },
    zh: {
      title: '註冊',
      body: '平台將於 8 月 10 日上線。註冊將於 8 月 1 日開放。',
      countdown_label: '距註冊開放',
      ask: '',
      close: '關閉',
    },
    fr: { title: 'Inscription', body: 'La plateforme sera lancée le 10 août. Les inscriptions ouvrent le 1er août.', countdown_label: "Avant l'ouverture des inscriptions", ask: '', close: 'Fermer' },
    de: { title: 'Registrierung', body: 'Die Plattform startet am 10. August. Die Registrierung öffnet am 1. August.', countdown_label: 'Bis zur Öffnung der Registrierung', ask: '', close: 'Schließen' },
    es: { title: 'Registro', body: 'La plataforma se lanza el 10 de agosto. El registro se abre el 1 de agosto.', countdown_label: 'Hasta la apertura del registro', ask: '', close: 'Cerrar' },
    it: { title: 'Registrazione', body: 'La piattaforma sarà lanciata il 10 agosto. Le registrazioni si aprono il 1° agosto.', countdown_label: "Prima dell'apertura delle registrazioni", ask: '', close: 'Chiudi' },
    ja: { title: '登録', body: 'プラットフォームは8月10日に開始します。登録は8月1日に開始します。', countdown_label: '登録開始まで', ask: '', close: '閉じる' },
    uk: { title: 'Реєстрація', body: 'Запуск платформи відбудеться 10 серпня. Реєстрація відкривається 1 серпня.', countdown_label: 'До відкриття реєстрації', ask: '', close: 'Закрити' },
    sr: { title: 'Регистрација', body: 'Покретање платформе је 10. августа. Регистрација се отвара 1. августа.', countdown_label: 'До отварања регистрације', ask: '', close: 'Затвори' },
    pt: { title: 'Registo', body: 'A plataforma é lançada a 10 de agosto. O registo abre a 1 de agosto.', countdown_label: 'Até à abertura do registo', ask: '', close: 'Fechar' },
    hi: { title: 'पंजीकरण', body: 'प्लेटफ़ॉर्म 10 अगस्त को लॉन्च होगा। पंजीकरण 1 अगस्त को खुलेगा।', countdown_label: 'पंजीकरण खुलने तक', ask: '', close: 'बंद करें' },
    tr: { title: 'Kayıt', body: 'Platform 10 Ağustos\'ta başlıyor. Kayıtlar 1 Ağustos\'ta açılıyor.', countdown_label: 'Kayıtların açılmasına kalan süre', ask: '', close: 'Kapat' },
    ar: { title: 'التسجيل', body: 'يتم إطلاق المنصة في 10 أغسطس. يفتح التسجيل في 1 أغسطس.', countdown_label: 'حتى فتح التسجيل', ask: '', close: 'إغلاق' },
    el: { title: 'Εγγραφή', body: 'Η πλατφόρμα κυκλοφορεί στις 10 Αυγούστου. Οι εγγραφές ανοίγουν την 1η Αυγούστου.', countdown_label: 'Μέχρι το άνοιγμα των εγγραφών', ask: '', close: 'Κλείσιμο' },
  },
};

// Предварительная регистрация AI Studio, 1 августа 2026, 15:00 по Лондону (BST = UTC+1).
// Таймер отсчитывает до предрегистрации; сам запуск платформы — 10 августа.
const LAUNCH_AT = new Date('2026-08-01T15:00:00+01:00').getTime();

const UNITS: Record<string, [string, string, string, string]> = {
  ru: ['дней', 'часов', 'минут', 'секунд'],
  en: ['days', 'hours', 'minutes', 'seconds'],
  zh: ['天', '小時', '分', '秒'],
  fr: ['jours', 'heures', 'minutes', 'secondes'],
  de: ['Tage', 'Stunden', 'Minuten', 'Sekunden'],
  es: ['días', 'horas', 'minutos', 'segundos'],
  it: ['giorni', 'ore', 'minuti', 'secondi'],
  ja: ['日', '時間', '分', '秒'],
  uk: ['днів', 'годин', 'хвилин', 'секунд'],
  sr: ['дана', 'сати', 'минута', 'секунди'],
  pt: ['dias', 'horas', 'minutos', 'segundos'],
  hi: ['दिन', 'घंटे', 'मिनट', 'सेकंड'],
  tr: ['gün', 'saat', 'dakika', 'saniye'],
  ar: ['أيام', 'ساعات', 'دقائق', 'ثوانٍ'],
  el: ['ημέρες', 'ώρες', 'λεπτά', 'δευτερόλεπτα'],
};

/** Обратный отсчёт до запуска. Рендерится только внутри открытой модалки, на сервере
 *  не выполняется, поэтому расхождения гидратации быть не может. */
export function Countdown({ locale }: { locale: string }) {
  const [left, setLeft] = useState(() => LAUNCH_AT - Date.now());

  useEffect(() => {
    const t = setInterval(() => setLeft(LAUNCH_AT - Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (left <= 0) return null;

  const s = Math.floor(left / 1000);
  const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
  const labels = UNITS[locale] ?? UNITS.en;

  return (
    <div className="mt-5 grid grid-cols-4 gap-2">
      {parts.map((v, i) => (
        <div key={labels[i]} className="rounded-lg border border-amber-400/25 bg-amber-400/5 py-3 text-center">
          <div className="font-mono text-2xl font-bold tabular-nums text-amber-300">
            {String(v).padStart(2, '0')}
          </div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/45">{labels[i]}</div>
        </div>
      ))}
    </div>
  );
}

export default function RegisterCta({
  product = 'cloud',
  className = '',
  children,
}: {
  product?: Product;
  className?: string;
  children: React.ReactNode;
}) {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const c = COPY[product][locale] ?? COPY[product].en;

  if (OPEN[product]) {
    return (
      <a href={URLS[product]} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-amber-400/30 bg-[#0A0F1E] p-7 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-white">{c.title}</h3>
            <p className="mt-2 leading-relaxed text-white/80">{c.body}</p>

            {product === 'studio' && (
              <>
                {c.countdown_label && <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-white/45">{c.countdown_label}</p>}
                <Countdown locale={locale} />
              </>
            )}

            {c.ask && <p className="mt-5 leading-relaxed text-white/70">{c.ask}</p>}

            <WaitlistForm className="mt-4" variant={product === 'cloud' ? 'cloudLaunch' : 'registration'} />

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-5 w-full py-2 text-sm text-white/50 transition-colors hover:text-white/80"
            >
              {c.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
