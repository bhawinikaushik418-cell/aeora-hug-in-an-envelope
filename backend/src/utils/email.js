import nodemailer from 'nodemailer';
import { config } from '../config.js';

let smtpTransporter = null;

function getSmtpTransporter() {
  if (!smtpTransporter) {
    smtpTransporter = nodemailer.createTransport({
      host: config.email.smtp.host,
      port: config.email.smtp.port,
      secure: config.email.smtp.secure,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: {
        user: config.email.smtp.user,
        pass: config.email.smtp.pass,
      },
    });
  }
  return smtpTransporter;
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildGiftEmailHtml({ receiverName, senderName, occasion, shareUrl }) {
  const isChristmas = occasion === 'christmas';
  const accentBg = isChristmas ? '#3A0D19' : '#0B162C';
  const accentBorder = '#C9A55A';
  const seasonLabel = isChristmas ? 'CHRISTMAS EDITION' : 'NEW YEAR EDITION';
  const greeting = isChristmas
    ? `Merry Christmas, ${escapeHtml(receiverName)}`
    : `Happy New Year, ${escapeHtml(receiverName)}`;
  const fromLine = senderName
    ? `A sealed envelope from ${escapeHtml(senderName)}`
    : 'A sealed envelope waiting just for you';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Someone has sent you a little hug</title>
</head>
<body style="margin:0;padding:0;background-color:#F3ECE0;font-family:Georgia,'Times New Roman',serif;color:#24181A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F3ECE0;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background-color:#FFFDF8;border-radius:16px;overflow:hidden;border:1px solid #E5D7BE;box-shadow:0 18px 48px rgba(36,24,26,0.12);">
          <tr>
            <td align="center" style="background-color:${accentBg};padding:40px 32px 34px;border-bottom:3px solid ${accentBorder};">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.28em;color:#E6C986;margin-bottom:14px;">
                ${seasonLabel}
              </div>
              <div style="font-size:28px;letter-spacing:0.26em;color:#FAF4E8;font-weight:400;margin-bottom:6px;">
                AEORA
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.24em;color:#D6C4A4;">
                HUG IN AN ENVELOPE &nbsp;•&nbsp; MIND THE GIFT
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:44px 36px 34px;">
              <div style="font-size:12px;font-family:Arial,Helvetica,sans-serif;letter-spacing:0.18em;color:#9B7B42;text-transform:uppercase;margin-bottom:14px;">
                ${fromLine}
              </div>
              <h1 style="margin:0 0 18px;font-size:28px;font-weight:400;line-height:1.25;color:#24181A;">
                ${greeting}
              </h1>
              <p style="margin:0 0 30px;font-size:16px;line-height:1.7;color:#4F4245;font-family:Arial,Helvetica,sans-serif;">
                A little something has been sent your way. Open it whenever you're ready.
              </p>
              <a href="${escapeHtml(shareUrl)}" target="_blank" rel="noopener noreferrer"
                style="display:inline-block;background-color:${accentBg};color:#FAF4E8;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:14px;letter-spacing:0.12em;text-transform:uppercase;padding:16px 34px;border-radius:999px;border:1px solid ${accentBorder};">
                Open your envelope &nbsp;🦋
              </a>
              <p style="margin:28px 0 0;font-size:12px;line-height:1.6;color:#7B6D6F;font-family:Arial,Helvetica,sans-serif;">
                Or copy this link into your browser:<br />
                <a href="${escapeHtml(shareUrl)}" style="color:#8E6B2E;word-break:break-all;">${escapeHtml(shareUrl)}</a>
              </p>
            </td>
          </tr>
          <tr>
            <td align="center" style="background-color:#F8F3EA;padding:20px 32px;border-top:1px solid #EAE0CF;">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;color:#827476;">
                This gift is completely private. Nobody is told whether or when you open or use it.<br />
                Sent via <a href="${escapeHtml(config.mainSiteUrl)}" style="color:#8E6B2E;text-decoration:none;">Aeora</a> — Understand. Integrate. Become.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function parseSenderAddress(from = '') {
  const cleaned = String(from).trim().replace(/^["']|["']$/g, '');
  const match = cleaned.match(/^([^<]+)<([^>]+)>$/);
  if (match) {
    return {
      name: match[1].trim().replace(/^["']|["']$/g, '') || 'Aeora',
      email: match[2].trim(),
    };
  }
  return { name: 'Aeora', email: cleaned };
}

/**
 * Sends the one-time gift invitation email.
 * PRIVACY: The recipient email address is NEVER logged or stored in the database.
 */
export async function sendGiftEmail({ to, receiverName, senderName, occasion, shareUrl }) {
  if (!config.email.configured) {
    const err = new Error(
      'Email delivery service is not configured yet. Please set BREVO_API_KEY, RESEND_API_KEY, or SMTP credentials on the backend server.'
    );
    err.code = 'EMAIL_NOT_CONFIGURED';
    throw err;
  }

  const subject = 'Someone has sent you a little hug 🦋';
  const text = [
    `Hi ${receiverName},`,
    '',
    "A little something has been sent your way. Open it whenever you're ready.",
    '',
    `Open your envelope: ${shareUrl}`,
    '',
    senderName ? `— With love, ${senderName}` : '— With love',
    '',
    "This gift is completely private. Nobody is told whether or when you open or use it.",
  ].join('\n');

  const html = buildGiftEmailHtml({ receiverName, senderName, occasion, shareUrl });

  if (config.email.provider === 'brevo') {
    const sender = parseSenderAddress(config.email.from);
    const payload = {
      sender,
      to: [{ email: to, name: receiverName }],
      subject,
      textContent: text,
      htmlContent: html,
    };
    if (config.email.replyTo) {
      payload.replyTo = parseSenderAddress(config.email.replyTo);
    }

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      signal: AbortSignal.timeout(15_000),
      headers: {
        'api-key': config.email.brevoApiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      const err = new Error(`Brevo rejected request (${response.status}).`);
      err.code = 'EMAIL_PROVIDER_ERROR';
      err.detail = detail.slice(0, 200);
      throw err;
    }

    const result = await response.json().catch(() => ({}));
    return { provider: 'brevo', messageId: result.messageId || null };
  }

  if (config.email.provider === 'resend') {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(15_000),
      headers: {
        Authorization: `Bearer ${config.email.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.email.from,
        to: [to],
        reply_to: config.email.replyTo,
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      const err = new Error(`Email provider rejected request (${response.status}).`);
      err.code = 'EMAIL_PROVIDER_ERROR';
      err.detail = detail.slice(0, 200);
      throw err;
    }

    const result = await response.json().catch(() => ({}));
    return { provider: 'resend', messageId: result.id || null };
  }

  // SMTP via Nodemailer
  const transporter = getSmtpTransporter();
  try {
    const info = await transporter.sendMail({
      from: config.email.from,
      to,
      replyTo: config.email.replyTo,
      subject,
      text,
      html,
    });
    return { provider: 'smtp', messageId: info.messageId || null };
  } catch (smtpErr) {
    const err = new Error(
      smtpErr?.code === 'ETIMEDOUT' || smtpErr?.code === 'ECONNREFUSED' || smtpErr?.code === 'ESOCKET'
        ? 'Email server timed out (many free hosts block SMTP ports 465/587). Add RESEND_API_KEY in Environment to send over HTTPS instead.'
        : `SMTP delivery failed (${smtpErr?.code || 'ERROR'}).`
    );
    err.code = 'EMAIL_PROVIDER_ERROR';
    throw err;
  }
}
