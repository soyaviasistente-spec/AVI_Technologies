/**
 * AVI TECHNOLOGIES — SERVERLESS LEAD INTAKE (VERCEL FUNCTION)
 * Validates inputs, filters spam via honeypot, and registers leads securely.
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, message, website_url, habeas_consent } = req.body || {};

    // Honeypot check
    if (website_url && website_url.trim() !== '') {
      return res.status(400).json({ error: 'Spam detected' });
    }

    // Validation
    if (!name || !email || !habeas_consent) {
      return res.status(422).json({ error: 'Faltan campos requeridos o autorización de Habeas Data' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(422).json({ error: 'Formato de correo electrónico inválido' });
    }

    // Lead payload ready for forwarding (e.g. Firebase Firestore / Email / Webhook)
    const leadRecord = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: (message || '').trim(),
      timestamp: new Date().toISOString(),
      source: 'web_avi_technologies_contact'
    };

    console.log('[LEAD RECEIVED]', leadRecord);

    return res.status(200).json({
      success: true,
      message: 'Solicitud recibida con éxito. Un ingeniero se comunicará en breve.'
    });

  } catch (error) {
    console.error('[LEAD HANDLER ERROR]', error);
    return res.status(500).json({ error: 'Error interno al procesar la solicitud' });
  }
}
