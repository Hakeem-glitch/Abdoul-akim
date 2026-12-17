import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import nodemailer from 'nodemailer';
import path from 'node:path';

interface ContactPayload {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  website?: string;
  lang?: 'fr' | 'en';
}

const PORT = Number(process.env.PORT || 3000);
const RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'bdlkmmama@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailContent(payload: ContactPayload) {
  const safeOrg = payload.organization || 'Non précisée';
  const emailSubject = `[Portfolio] ${payload.subject} — ${payload.name}`;

  const text = [
    'Nouveau message reçu depuis le portfolio',
    '----------------------------------------',
    `Nom : ${payload.name}`,
    `E-mail : ${payload.email}`,
    `Organisation : ${safeOrg}`,
    `Objet : ${payload.subject}`,
    '',
    'Message :',
    payload.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #16181f; max-width: 600px;">
      <h2 style="margin: 0 0 16px; color: #0b0c10;">Nouveau message depuis votre portfolio</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
        <tr><td style="padding: 6px 0; color: #5b606e; width: 130px;"><strong>Nom</strong></td><td style="padding: 6px 0;">${escapeHtml(payload.name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5b606e;"><strong>E-mail</strong></td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></td></tr>
        <tr><td style="padding: 6px 0; color: #5b606e;"><strong>Organisation</strong></td><td style="padding: 6px 0;">${escapeHtml(safeOrg)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5b606e;"><strong>Objet</strong></td><td style="padding: 6px 0;">${escapeHtml(payload.subject)}</td></tr>
      </table>
      <div style="padding: 14px 16px; background: #f4f3ef; border-left: 4px solid #f5d800; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(payload.message)}</div>
    </div>
  `;

  return {emailSubject, text, html};
}

async function deliverContactEmail(
  payload: ContactPayload,
  requestOrigin: string,
): Promise<{delivered: boolean; needsActivation?: boolean; reason?: string}> {
  const {emailSubject, text, html} = buildEmailContent(payload);

  // 1. Resend API
  if (process.env.RESEND_API_KEY) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      'Portfolio <onboarding@resend.dev>';
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [RECIPIENT_EMAIL],
        reply_to: payload.email,
        subject: emailSubject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return {delivered: false, reason: `Resend error (${res.status}): ${errText}`};
    }
    return {delivered: true};
  }

  // 2. SMTP via Nodemailer (e.g. Gmail App Password)
  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  ) {
    const port = Number(process.env.SMTP_PORT || 465);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from:
        process.env.CONTACT_FROM_EMAIL?.trim() ||
        `"${payload.name}" <${process.env.SMTP_USER}>`,
      to: RECIPIENT_EMAIL,
      replyTo: payload.email,
      subject: emailSubject,
      text,
      html,
    });
    return {delivered: true};
  }

  // 3. Web3Forms
  if (process.env.WEB3FORMS_ACCESS_KEY) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
        from_name: payload.name,
        email: payload.email,
        subject: emailSubject,
        message: text,
      }),
    });
    const data = (await res.json()) as {success?: boolean; message?: string};
    if (!res.ok || !data.success) {
      return {
        delivered: false,
        reason: data.message || `Web3Forms error (${res.status})`,
      };
    }
    return {delivered: true};
  }

  // 4. Formspree
  if (process.env.FORMSPREE_ENDPOINT) {
    const res = await fetch(process.env.FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        organization: payload.organization || 'Non précisée',
        subject: payload.subject,
        message: payload.message,
      }),
    });
    if (!res.ok) {
      return {delivered: false, reason: `Formspree error (${res.status})`};
    }
    return {delivered: true};
  }

  // 5. FormSubmit fallback when no provider key is set
  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Referer: requestOrigin,
          Origin: requestOrigin,
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          organisation: payload.organization || 'Non précisée',
          _subject: emailSubject,
          _replyto: payload.email,
          _template: 'table',
          message: payload.message,
        }),
      },
    );

    const data = (await res.json()) as {
      success?: boolean | string;
      message?: string;
    };

    if (res.ok && (data.success === true || data.success === 'true')) {
      return {delivered: true};
    }

    const msg = data.message || '';
    const needsActivation = /activation|activate|confirm/i.test(msg);
    return {
      delivered: false,
      needsActivation,
      reason: msg || `FormSubmit status ${res.status}`,
    };
  } catch (err) {
    return {
      delivered: false,
      reason: err instanceof Error ? err.message : 'Network error',
    };
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '64kb'}));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body || {}) as Partial<ContactPayload>;

    // Honeypot anti-spam check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ok: true});
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const organization =
      typeof body.organization === 'string' ? body.organization.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const isEn = body.lang === 'en';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({
        ok: false,
        error: isEn
          ? 'Please provide your full name (at least 2 characters).'
          : 'Merci d’indiquer votre nom complet (au moins 2 caractères).',
      });
      return;
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      res.status(400).json({
        ok: false,
        error: isEn
          ? 'Please enter a valid email address.'
          : 'Merci de saisir une adresse e-mail valide.',
      });
      return;
    }

    if (subject.length < 2 || subject.length > 160) {
      res.status(400).json({
        ok: false,
        error: isEn
          ? 'Please specify the topic of your inquiry.'
          : 'Merci de préciser l’objet de votre message.',
      });
      return;
    }

    if (message.length < 10 || message.length > 5000) {
      res.status(400).json({
        ok: false,
        error: isEn
          ? 'Your message must contain at least 10 characters.'
          : 'Votre message doit contenir au moins 10 caractères.',
      });
      return;
    }

    const originHeader =
      (typeof req.headers.origin === 'string' && req.headers.origin) ||
      process.env.APP_URL ||
      `http://localhost:${PORT}`;

    try {
      const result = await deliverContactEmail(
        {name, email, organization: organization.slice(0, 120), subject, message},
        originHeader,
      );

      if (result.delivered) {
        res.status(200).json({ok: true});
        return;
      }

      if (result.needsActivation) {
        res.status(503).json({
          ok: false,
          needsActivation: true,
          error: isEn
            ? 'A confirmation email was just sent to the recipient inbox to activate form delivery. Meanwhile, you can send your message directly using your email app.'
            : 'Un e-mail de confirmation vient d’être envoyé à la boîte de réception du destinataire pour activer le formulaire. En attendant, vous pouvez envoyer votre message directement via votre messagerie.',
        });
        return;
      }

      console.error('Contact email delivery failed:', result.reason);
      res.status(503).json({
        ok: false,
        error: isEn
          ? 'Automatic form delivery is not yet active on this server. You can send your message in one click using your email app.'
          : 'L’envoi automatique n’est pas encore activé sur ce serveur. Vous pouvez envoyer votre message en un clic via votre messagerie.',
      });
    } catch (err) {
      console.error('Unexpected error in /api/contact:', err);
      res.status(500).json({
        ok: false,
        error: isEn
          ? 'An unexpected error occurred while sending. You can use the direct email link below.'
          : 'Une erreur est survenue lors de l’envoi. Vous pouvez utiliser l’envoi direct par e-mail ci-dessous.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
