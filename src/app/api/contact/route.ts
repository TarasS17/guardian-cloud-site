import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Корпоративный SMTP (mail.alfa-can.com). Креды — только из env (в код не пишем).
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'mail.alfa-can.com',
  port: Number(process.env.SMTP_PORT) || 465,
  secure: true, // 465 = implicit TLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const MAIL_FROM = process.env.SMTP_USER;
const MAIL_TO = process.env.MAIL_TO || process.env.SMTP_USER;

// Заявки на тестирование: простое ограничение частоты по IP (в памяти процесса).
const testHits = new Map<string, number[]>();
const TEST_WINDOW_MS = 10 * 60 * 1000;
const TEST_MAX_PER_WINDOW = 5;
const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;
const PHONE_RE = /^[+\d][\d\s\-()]*$/;

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    // Экранирование ввода посетителя перед вставкой в HTML письма (своя разметка в письмо не попадает).
    const esc = (v: unknown) =>
      typeof v === 'string'
        ? v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
        : v;
    const formData: Record<string, any> = {};
    for (const [k, v] of Object.entries(raw ?? {})) formData[k] = esc(v);
    // Заявка на тестирование α-Cloud (владелец 03.12): 5 обязательных полей → info@alfa-can.com.
    if (raw && raw.testRequest === true) {
      // Управляющие символы (переводы строк и т. п.) — в пробел: ни в тему письма, ни в заголовки они не попадают.
      const field = (k: string) => (typeof raw[k] === 'string' ? (raw[k] as string).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : '');
      // Honeypot: бот заполнил скрытое поле — молча «успех», письмо не шлём.
      if (field('hp')) return NextResponse.json({ success: true }, { status: 200 });
      const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
      const now = Date.now();
      const hits = (testHits.get(ip) || []).filter((t) => now - t < TEST_WINDOW_MS);
      if (hits.length >= TEST_MAX_PER_WINDOW) {
        return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
      }
      const contact = field('contact');
      const position = field('position');
      const company = field('company');
      const email = field('email');
      const phone = field('phone');
      const lang = field('lang').slice(0, 10);
      const ok =
        contact && contact.length <= 120 &&
        position && position.length <= 120 &&
        company && company.length <= 120 &&
        email && email.length <= 254 && EMAIL_RE.test(email) &&
        phone && phone.length >= 6 && phone.length <= 25 && PHONE_RE.test(phone);
      if (!ok) return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
      hits.push(now);
      testHits.set(ip, hits);
      const row = (label: string, value: string) =>
        `<div style="margin-bottom:12px"><div style="font-weight:bold;color:#2563eb">${label}</div><div>${esc(value)}</div></div>`;
      await transporter.sendMail({
        from: MAIL_FROM,
        to: 'info@alfa-can.com',
        replyTo: email,
        subject: `α-Cloud — заявка на тестирование: ${company}`,
        html: `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="font-family:Arial,sans-serif;color:#333">
          <div style="background:#2563eb;color:#fff;padding:16px"><h2 style="margin:0">α-Cloud — заявка на тестирование</h2></div>
          <div style="padding:16px">
          ${row('Контактное лицо', contact)}${row('Должность', position)}${row('Компания', company)}${row('Почта', email)}${row('Телефон', phone)}${row('Язык страницы', lang || '—')}${row('Время (UTC)', new Date().toISOString())}
          </div></body></html>`,
      });
      return NextResponse.json({ success: true, message: 'Email sent successfully' }, { status: 200 });
    }
    // Лид запуска α-Cloud 10.12.2026 (владелец 02.12): компания, страна, почта — на info@alfa-can.com.
    const isLaunchLead = formData.launchLead === 'cloud-2026-12-10';
    if (isLaunchLead) {
      if (!formData.company || !formData.country || !formData.email) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }
      formData.companyName = formData.company;
    }

    // Валидация для обычной формы контакта
    const isContactForm = 'name' in formData && 'message' in formData;
    // Валидация для формы лидов чат-бота
    const isLeadForm = 'firstName' in formData && 'lastName' in formData;

    if (isContactForm) {
      if (!formData.name || !formData.email || !formData.message) {
        return NextResponse.json(
          { error: 'Missing required fields' },
          { status: 400 }
        );
      }
    } else if (isLeadForm) {
      if (!formData.firstName || !formData.email) {
        return NextResponse.json(
          { error: 'Missing required fields' },
          { status: 400 }
        );
      }
    } else {
      return NextResponse.json(
        { error: 'Invalid form data' },
        { status: 400 }
      );
    }

    // Отправка email
    const subject = isLaunchLead
      ? `Лид α-Cloud (запуск 10.12.2026): ${formData.company}, ${formData.country}`
      : isLeadForm
      ? `Новый лид из чат-бота: ${formData.firstName} ${formData.lastName}`
      : `Новая заявка: ${formData.name}`;

    const htmlContent = isLeadForm ? `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .header { background: #2563eb; color: white; padding: 20px; }
            .content { padding: 20px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #2563eb; }
            .value { margin-top: 5px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${isLaunchLead ? '🚀 Лид α-Cloud (α-Cloud) — запуск 10.12.2026' : '🤖 Новый лид из чат-бота GuardianAI'}</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">👤 Имя:</div>
              <div class="value">${formData.firstName} ${formData.lastName}</div>
            </div>
            <div class="field">
              <div class="label">📧 Email:</div>
              <div class="value">${formData.email}</div>
            </div>
            <div class="field">
              <div class="label">📞 Телефон:</div>
              <div class="value">${formData.phone || 'Не указано'}</div>
            </div>
            <div class="field">
              <div class="label">🌍 Местоположение:</div>
              <div class="value">${formData.city || ''}, ${formData.state || ''}, ${formData.country || ''}</div>
            </div>
            <div class="field">
              <div class="label">🏢 Компания:</div>
              <div class="value">${formData.companyName || 'Не указано'}</div>
            </div>${isLaunchLead ? `
            <div class="field">
              <div class="label">🌍 Страна:</div>
              <div class="value">${formData.country}</div>
            </div>` : ''}
            <div class="field">
              <div class="label">💼 Должность:</div>
              <div class="value">${formData.position || 'Не указано'}</div>
            </div>
            <div class="field">
              <div class="label">🏭 Сфера бизнеса:</div>
              <div class="value">${formData.businessSphere || 'Не указано'}${formData.otherSphere ? ` - ${formData.otherSphere}` : ''}</div>
            </div>
            <div class="field">
              <div class="label">🌐 Сайт:</div>
              <div class="value">${formData.website || 'Не указано'}</div>
            </div>
          </div>
        </body>
      </html>
    ` : `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .header { background: #2563eb; color: white; padding: 20px; }
            .content { padding: 20px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #2563eb; }
            .value { margin-top: 5px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🎯 Новая заявка с сайта</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">👤 Имя:</div>
              <div class="value">${formData.name}</div>
            </div>
            <div class="field">
              <div class="label">📧 Email:</div>
              <div class="value">${formData.email}</div>
            </div>
            <div class="field">
              <div class="label">🏢 Компания:</div>
              <div class="value">${formData.company || 'Не указано'}</div>
            </div>
            <div class="field">
              <div class="label">📞 Телефон:</div>
              <div class="value">${formData.phone || 'Не указано'}</div>
            </div>
            <div class="field">
              <div class="label">📦 Продукт:</div>
              <div class="value">${formData.product}</div>
            </div>
            <div class="field">
              <div class="label">💬 Сообщение:</div>
              <div class="value" style="background: #f3f4f6; padding: 15px; border-radius: 8px;">${formData.message}</div>
            </div>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: MAIL_FROM,
      to: isLaunchLead ? 'info@alfa-can.com' : MAIL_TO,
      subject,
      html: htmlContent,
    });

    return NextResponse.json(
      { success: true, message: 'Email sent successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
      );
  }
}