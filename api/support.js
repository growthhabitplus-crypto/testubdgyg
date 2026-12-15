const ALLOWED_ORIGIN = process.env.SITE_ORIGIN || '';
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  if (ALLOWED_ORIGIN && req.headers.origin && req.headers.origin !== ALLOWED_ORIGIN) return res.status(403).json({ error: 'Origin not allowed.' });
  const key = process.env.GROQ_API_KEY;
  if (!key) return res.status(503).json({ error: 'AI support is not configured yet. Please contact support@upgrader.com.bd.' });
  const incoming = Array.isArray(req.body?.messages) ? req.body.messages.slice(-8) : [];
  const messages = incoming.filter(m => m && ['user','assistant'].includes(m.role) && typeof m.content === 'string').map(m => ({ role: m.role, content: m.content.slice(0,700) }));
  if (!messages.length || messages[messages.length-1].role !== 'user') return res.status(400).json({ error: 'Please enter a message.' });
  try {
    const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        temperature: 0.3,
        max_tokens: 450,
        messages: [
          { role: 'system', content: 'You are Upgrader BD customer support. Reply in the language the customer uses (Bangla or English), concise and polite. Help only with general questions about digital products, categories, checkout, wallet, payment methods, delivery process, refunds and account settings. The website sells Free Fire Diamonds, Weekly Membership, Level Up Pass, PUBG UC, Google Play Gift Card, Netflix Subscription, Spotify Premium and Canva Pro. Orders are manually reviewed/processed by admins; never promise instant/automatic delivery. Wallet payment is deducted at checkout. bKash/Nagad are manual Send Money payments; customer submits TrxID and admin verifies. Do not claim to see customer account, balance, order status, transaction or personal data; direct those requests to My Orders or support@upgrader.com.bd. Never request or accept passwords, OTPs, backup codes, full card data or secrets. Never invent prices, delivery times, stock or policy exceptions. For a specific order/payment dispute ask the customer to email support@upgrader.com.bd with order reference.' },
          ...messages
        ]
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(502).json({ error: 'AI support is busy right now. Please try again shortly.' });
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: 'AI support could not reply. Please try again.' });
    return res.status(200).json({ reply: String(reply).slice(0,3000) });
  } catch (error) {
    return res.status(500).json({ error: 'AI support is temporarily unavailable.' });
  }
};