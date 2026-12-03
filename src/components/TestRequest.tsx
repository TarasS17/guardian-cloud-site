'use client';

import { useState } from 'react';
import { useLocale } from '@/lib/i18n/LocaleContext';

// Блок «Хочу протестировать» на странице тарифов (владелец 03.12): текст, кнопка, окно с формой.
// Шлёт заявку в /api/contact (testRequest) → info@alfa-can.com.

interface Copy {
  text: string; btn: string; contact: string; position: string; company: string; email: string;
  phone: string; submit: string; sending: string; ok: string; err: string; close: string;
}

const COPY: Record<string, Copy> = {
  en: {"text": "You can test α-Cloud on any of your own servers. Leave a test request and we will arrange it.", "btn": "I want to test it", "contact": "Contact person", "position": "Position", "company": "Company", "email": "Email", "phone": "Phone", "submit": "Send request", "sending": "Sending…", "ok": "Thank you! We will contact you.", "err": "Something went wrong. Please try again.", "close": "Close"},
  ru: {"text": "Вы можете протестировать работу α-Cloud на любом своём сервере. Для этого оставьте заявку на тестирование, и мы предоставим эту возможность.", "btn": "Хочу протестировать", "contact": "Контактное лицо", "position": "Должность", "company": "Компания", "email": "Почта", "phone": "Телефон", "submit": "Отправить заявку", "sending": "Отправляется…", "ok": "Спасибо, мы свяжемся с вами.", "err": "Ошибка, попробуйте ещё раз.", "close": "Закрыть"},
  zh: {"text": "您可以在自己的任何伺服器上測試 α-Cloud。請留下測試申請，我們會為您安排。", "btn": "我想測試", "contact": "聯絡人", "position": "職位", "company": "公司", "email": "電子郵件", "phone": "電話", "submit": "提交申請", "sending": "提交中…", "ok": "謝謝！我們會與您聯繫。", "err": "出錯了，請重試。", "close": "關閉"},
  fr: {"text": "Vous pouvez tester α-Cloud sur n'importe lequel de vos serveurs. Laissez une demande de test et nous nous en occupons.", "btn": "Je veux tester", "contact": "Personne de contact", "position": "Poste", "company": "Entreprise", "email": "E-mail", "phone": "Téléphone", "submit": "Envoyer la demande", "sending": "Envoi…", "ok": "Merci ! Nous vous contacterons.", "err": "Une erreur s'est produite. Réessayez.", "close": "Fermer"},
  de: {"text": "Sie können α-Cloud auf jedem Ihrer eigenen Server testen. Hinterlassen Sie eine Testanfrage, und wir richten es ein.", "btn": "Ich möchte testen", "contact": "Ansprechpartner", "position": "Position", "company": "Unternehmen", "email": "E-Mail", "phone": "Telefon", "submit": "Anfrage senden", "sending": "Wird gesendet…", "ok": "Danke! Wir melden uns bei Ihnen.", "err": "Fehler. Bitte erneut versuchen.", "close": "Schließen"},
  es: {"text": "Puede probar α-Cloud en cualquiera de sus servidores. Deje una solicitud de prueba y lo organizaremos.", "btn": "Quiero probarlo", "contact": "Persona de contacto", "position": "Cargo", "company": "Empresa", "email": "Correo electrónico", "phone": "Teléfono", "submit": "Enviar solicitud", "sending": "Enviando…", "ok": "¡Gracias! Nos pondremos en contacto con usted.", "err": "Error. Inténtelo de nuevo.", "close": "Cerrar"},
  it: {"text": "Potete testare α-Cloud su qualsiasi vostro server. Lasciate una richiesta di test e la organizzeremo.", "btn": "Voglio testarlo", "contact": "Persona di contatto", "position": "Ruolo", "company": "Azienda", "email": "E-mail", "phone": "Telefono", "submit": "Invia richiesta", "sending": "Invio…", "ok": "Grazie! Vi contatteremo.", "err": "Errore. Riprovate.", "close": "Chiudi"},
  ja: {"text": "α-Cloud はお客様の任意のサーバーでお試しいただけます。テスト申込みを送信いただければ、こちらで手配します。", "btn": "テストしたい", "contact": "担当者名", "position": "役職", "company": "会社名", "email": "メールアドレス", "phone": "電話番号", "submit": "申込みを送信", "sending": "送信中…", "ok": "ありがとうございます。ご連絡いたします。", "err": "エラーが発生しました。もう一度お試しください。", "close": "閉じる"},
  uk: {"text": "Ви можете протестувати роботу α-Cloud на будь-якому власному сервері. Для цього залиште заявку на тестування, і ми надамо таку можливість.", "btn": "Хочу протестувати", "contact": "Контактна особа", "position": "Посада", "company": "Компанія", "email": "Пошта", "phone": "Телефон", "submit": "Надіслати заявку", "sending": "Надсилається…", "ok": "Дякуємо, ми зв'яжемося з вами.", "err": "Помилка, спробуйте ще раз.", "close": "Закрити"},
  sr: {"text": "Можете тестирати α-Cloud на било ком свом серверу. Оставите захтев за тестирање и ми ћемо то омогућити.", "btn": "Желим да тестирам", "contact": "Контакт особа", "position": "Позиција", "company": "Компанија", "email": "Имејл", "phone": "Телефон", "submit": "Пошаљи захтев", "sending": "Шаље се…", "ok": "Хвала, ми ћемо вас контактирати.", "err": "Грешка, покушајте поново.", "close": "Затвори"},
  pt: {"text": "Pode testar o α-Cloud em qualquer um dos seus servidores. Deixe um pedido de teste e nós tratamos do resto.", "btn": "Quero testar", "contact": "Pessoa de contacto", "position": "Cargo", "company": "Empresa", "email": "E-mail", "phone": "Telefone", "submit": "Enviar pedido", "sending": "A enviar…", "ok": "Obrigado! Entraremos em contacto consigo.", "err": "Erro. Tente novamente.", "close": "Fechar"},
  hi: {"text": "आप α-Cloud को अपने किसी भी सर्वर पर टेस्ट कर सकते हैं। टेस्ट का अनुरोध छोड़ें, हम इसकी व्यवस्था कर देंगे।", "btn": "मैं टेस्ट करना चाहता हूँ", "contact": "संपर्क व्यक्ति", "position": "पद", "company": "कंपनी", "email": "ईमेल", "phone": "फ़ोन", "submit": "अनुरोध भेजें", "sending": "भेजा जा रहा है…", "ok": "धन्यवाद! हम आपसे संपर्क करेंगे।", "err": "त्रुटि हुई। कृपया पुनः प्रयास करें।", "close": "बंद करें"},
  tr: {"text": "α-Cloud'u kendi sunucularınızdan herhangi birinde test edebilirsiniz. Bir test talebi bırakın, biz ayarlayalım.", "btn": "Test etmek istiyorum", "contact": "İletişim kişisi", "position": "Pozisyon", "company": "Şirket", "email": "E-posta", "phone": "Telefon", "submit": "Talebi gönder", "sending": "Gönderiliyor…", "ok": "Teşekkürler! Sizinle iletişime geçeceğiz.", "err": "Hata oluştu. Lütfen tekrar deneyin.", "close": "Kapat"},
  ar: {"text": "يمكنك اختبار α-Cloud على أي من خوادمك الخاصة. اترك طلب اختبار وسنتولى الترتيب.", "btn": "أريد أن أجرّب", "contact": "الشخص المسؤول", "position": "المنصب", "company": "الشركة", "email": "البريد الإلكتروني", "phone": "الهاتف", "submit": "إرسال الطلب", "sending": "جارٍ الإرسال…", "ok": "شكرًا! سنتواصل معك.", "err": "حدث خطأ. حاول مرة أخرى.", "close": "إغلاق"},
  el: {"text": "Μπορείτε να δοκιμάσετε το α-Cloud σε οποιονδήποτε δικό σας διακομιστή. Αφήστε αίτημα δοκιμής και θα το οργανώσουμε.", "btn": "Θέλω να δοκιμάσω", "contact": "Άτομο επικοινωνίας", "position": "Θέση", "company": "Εταιρεία", "email": "E-mail", "phone": "Τηλέφωνο", "submit": "Αποστολή αιτήματος", "sending": "Αποστολή…", "ok": "Ευχαριστούμε! Θα επικοινωνήσουμε μαζί σας.", "err": "Σφάλμα. Δοκιμάστε ξανά.", "close": "Κλείσιμο"},
};

type Status = 'idle' | 'sending' | 'ok' | 'error';

const INPUT =
  'w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition focus:border-cyan-500';
const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;
const PHONE_RE = /^[+\d][\d\s\-()]*$/;

export default function TestRequest() {
  const { locale } = useLocale();
  const c = COPY[locale] ?? COPY.en;
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [v, setV] = useState({ contact: '', position: '', company: '', email: '', phone: '', hp: '' });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const phone = v.phone.trim();
    if (!EMAIL_RE.test(v.email.trim()) || phone.length < 6 || phone.length > 25 || !PHONE_RE.test(phone)) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          testRequest: true,
          contact: v.contact.trim(), position: v.position.trim(), company: v.company.trim(),
          email: v.email.trim(), phone, lang: locale, hp: v.hp,
        }),
      });
      setStatus(res.ok ? 'ok' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const fields: Array<[keyof typeof v, string, string, number, string, string?]> = [
    ['contact', c.contact, 'text', 120, 'name'],
    ['position', c.position, 'text', 120, 'organization-title'],
    ['company', c.company, 'text', 120, 'organization'],
    ['email', c.email, 'email', 254, 'email'],
    ['phone', c.phone, 'tel', 25, 'tel'],
  ];

  return (
    <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-900/20 to-gray-900/30 p-6 text-center">
      <p className="mx-auto max-w-2xl text-base text-white/85">{c.text}</p>
      <button
        type="button"
        onClick={() => { setOpen(true); setStatus('idle'); }}
        className="mt-5 rounded-lg bg-cyan-500 px-8 py-3 font-bold text-gray-900 transition-colors hover:bg-cyan-400"
      >
        {c.btn}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="test-request-title"
            className="my-auto w-full max-w-md rounded-2xl border border-cyan-400/30 bg-[#0A0F1E] p-7 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="test-request-title" className="text-xl font-bold text-white">{c.btn}</h3>
            {status === 'ok' ? (
              <p className="mt-4 text-lg font-medium text-cyan-300">✓ {c.ok}</p>
            ) : (
              <form onSubmit={submit} className="mt-4 grid grid-cols-1 gap-3">
                {fields.map(([k, label, type, max, ac, pattern]) => (
                  <div key={k}>
                    <label htmlFor={`test-request-${k}`} className="mb-1 block text-sm text-white/70">{label}</label>
                    <input
                      id={`test-request-${k}`} name={k} type={type} required maxLength={max}
                      autoComplete={ac} pattern={pattern} minLength={k === 'phone' ? 6 : undefined}
                      value={v[k]} onChange={set(k)} className={INPUT}
                    />
                  </div>
                ))}
                <input
                  type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true"
                  value={v.hp} onChange={set('hp')}
                  style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                />
                <button
                  type="submit" disabled={status === 'sending'}
                  className="rounded-lg bg-cyan-500 px-6 py-3 font-bold text-gray-900 transition-colors hover:bg-cyan-400 disabled:opacity-60"
                >
                  {status === 'sending' ? c.sending : c.submit}
                </button>
                {status === 'error' && <p role="alert" className="text-sm text-red-400">{c.err}</p>}
              </form>
            )}
            <button type="button" onClick={() => setOpen(false)} className="mt-5 w-full py-2 text-sm text-white/50 transition-colors hover:text-white/80">
              {c.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
