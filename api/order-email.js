'use strict';
const admin = require('firebase-admin');
const { Resend } = require('resend');
if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON || '{}');
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
}
const resend = new Resend(process.env.RESEND_API_KEY);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
module.exports = async (req, res) => {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  try {
    const token = String(req.headers.authorization || '').replace(/^Bearer\\s+/i,'');
    if (!token) return res.status(401).json({error:'Authentication required'});
    const user = await admin.auth().verifyIdToken(token);
    const body = req.body || {};
    const orderId = String(body.orderId || '').slice(0,100);
    const total = Number(body.total);
    const items = Array.isArray(body.items) ? body.items.slice(0,20) : [];
    if (!orderId || !Number.isFinite(total) || total < 0 || !items.length || !user.email) return res.status(400).json({error:'Invalid order email data'});
    const itemRows = items.map(item => '<tr><td style="padding:10px;border-bottom:1px solid #eee">'+esc(item.name)+' × '+esc(item.qty)+'</td><td style="padding:10px;border-bottom:1px solid #eee;text-align:right">৳ '+(Number(item.unitPrice)||0).toFixed(2)+'</td></tr>').join('');
    const result = await resend.emails.send({from:process.env.ORDER_EMAIL_FROM,to:[user.email],subject:'Order received · Upgrader BD · #'+orderId.slice(0,8),html:'<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#183b2a"><h2>Upgrader BD</h2><h3>We received your order!</h3><p>Hello '+esc(user.name || user.email)+',</p><p>Your order <b>#'+esc(orderId)+'</b> has been received. We will update you when its status changes.</p><table style="width:100%;border-collapse:collapse">'+itemRows+'</table><h3>Total: ৳ '+total.toFixed(2)+'</h3><p>View your order status from your Upgrader BD profile.</p></div>'});
    if (result.error) throw new Error(result.error.message || 'Email provider error');
    return res.status(200).json({sent:true});
  } catch (error) {
    console.error('Order email error:', error.message);
    return res.status(500).json({error:'Order saved, but confirmation email could not be sent.'});
  }
};
