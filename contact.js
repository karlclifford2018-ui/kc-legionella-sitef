
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  const { name, email, property, message } = req.body || {};
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.TO_EMAIL || 'info@kclegionellaconsultants.com';
  if (!apiKey) return res.status(500).send('Missing RESEND_API_KEY');

  const subject = `New enquiry from ${name || 'website visitor'}`;
  const html = `<div style="font-family:Arial,sans-serif">
    <h2>New website enquiry</h2>
    <p><strong>Name:</strong> ${name || ''}</p>
    <p><strong>Email:</strong> ${email || ''}</p>
    <p><strong>Property:</strong> ${property || ''}</p>
    <p><strong>Message:</strong><br/>${(message || '').replace(/\n/g,'<br/>')}</p>
  </div>`;

  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'KC Legionella <no-reply@kclegionellaconsultants.com>',
        to: [toEmail],
        subject,
        html,
        reply_to: email || toEmail
      }),
    });
    if (!resp.ok) {
      const text = await resp.text();
      return res.status(500).send(text);
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).send(e.toString());
  }
}
