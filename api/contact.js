const LIMITS = { name: 120, email: 200, message: 5000 };

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido.' });
  }

  let body = req.body;
  if (typeof body === 'string' || Buffer.isBuffer(body)) {
    try {
      body = JSON.parse(body.toString());
    } catch {
      body = {};
    }
  }
  body = body || {};

  // Honeypot: los bots rellenan este campo; respondemos como si todo hubiera ido bien.
  if (body.website) {
    return res.status(200).json({ ok: true });
  }

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const message = clean(body.message, LIMITS.message);

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Nombre, email y mensaje son obligatorios.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'El email no es válido.' });
  }

  const payload = {
    name,
    email,
    message,
    source: 'portafolio',
    submittedAt: new Date().toISOString()
  };

  try {
    if (process.env.CONTACT_WEBHOOK_URL) {
      const response = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Webhook respondió ${response.status}`);
      }

      return res.status(200).json({ ok: true });
    }

    if (process.env.RESEND_API_KEY) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM || 'Portafolio <onboarding@resend.dev>',
          to: [process.env.CONTACT_TO || 'hola@adisleidis.studio'],
          reply_to: email,
          subject: `Nuevo mensaje de ${name}`,
          text: `Nombre: ${name}\nEmail: ${email}\n\n${message}`
        })
      });

      if (!response.ok) {
        throw new Error(`Resend respondió ${response.status}`);
      }

      return res.status(200).json({ ok: true });
    }

    return res.status(503).json({ error: 'Servicio de correo no configurado.' });
  } catch (error) {
    console.error('Error al enviar el formulario:', error.message);
    return res.status(502).json({ error: 'No se pudo enviar el mensaje. Inténtalo de nuevo.' });
  }
};
