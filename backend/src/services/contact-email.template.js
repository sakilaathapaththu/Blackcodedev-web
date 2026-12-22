import { escapeHtml } from '../utils/escape-html.js';

// Email clients ignore stylesheets and modern layout, so this uses tables and inline styles.
const FONT = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;";

// "web-development" -> "Web Development"
const titleCase = (value) => String(value).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

function formatValue(label, value) {
  if (label === 'Project Type') return escapeHtml(titleCase(value));
  const safe = escapeHtml(value);
  const phone = String(value).replace(/[^\d+]/g, '');
  if (label === 'Phone' && phone) return `<a href="tel:${phone}" style="color:#111827;">${safe}</a>`;
  return safe;
}

const detailRow = ([label, value]) => `
  <tr>
    <td width="130" valign="top" style="${FONT}padding:12px 0;border-bottom:1px solid #eceef2;font-size:13px;color:#6b7280;">${label}</td>
    <td valign="top" style="${FONT}padding:12px 0;border-bottom:1px solid #eceef2;font-size:14px;color:#111827;font-weight:600;word-break:break-word;">${formatValue(label, value)}</td>
  </tr>`;

/** HTML body for the contact-form enquiry email. Every user value is escaped here. */
export function contactEmailHtml({ name, email, rows, message }) {
  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:0;background:#f3f4f6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;">
    <tr>
      <td align="center" style="padding:32px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="${FONT}background:#0b0b0f;padding:28px 32px;border-bottom:4px solid #f39f1e;">
              <img src="cid:blackcode-logo" width="220" alt="BlackCode Devs" style="display:block;width:220px;max-width:100%;height:auto;border:0;color:#ffffff;font-size:20px;font-weight:700;" />
              <div style="font-size:13px;color:#a1a1aa;padding-top:14px;">New project inquiry from the website</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 8px;">
              <div style="${FONT}font-size:22px;font-weight:700;color:#111827;padding-bottom:12px;">${escapeHtml(name)}</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows.map(detailRow).join('')}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px 8px;">
              <div style="${FONT}font-size:13px;color:#6b7280;padding-bottom:8px;">Project details</div>
              <div style="${FONT}background:#f9fafb;border-left:4px solid #f39f1e;border-radius:6px;padding:16px 18px;font-size:14px;line-height:1.6;color:#1f2937;word-break:break-word;">${escapeHtml(message).replace(/\r?\n/g, '<br/>')}</div>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:24px 32px 32px;">
              <a href="mailto:${encodeURIComponent(email).replace(/%40/g, '@')}" style="${FONT}display:inline-block;background:#f39f1e;color:#0b0b0f;text-decoration:none;font-size:14px;font-weight:600;padding:13px 28px;border-radius:8px;">Reply to sender</a>
            </td>
          </tr>
          <tr>
            <td align="center" style="${FONT}border-top:1px solid #eceef2;padding:18px 32px;font-size:12px;color:#9ca3af;">Sent from the contact form on blackcodedev.com</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
