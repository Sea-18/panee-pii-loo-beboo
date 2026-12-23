const webpush = require('web-push');

module.exports = async (req, res) => {
  const { VAPID_PUBLIC, VAPID_PRIVATE, SECRET } = process.env;
  if (req.method === 'GET') return res.json({ key: VAPID_PUBLIC || null });
  if (!SECRET || req.headers['x-secret'] !== SECRET) return res.status(401).end('nope');
  try {
    webpush.setVapidDetails('mailto:you@example.com', VAPID_PUBLIC, VAPID_PRIVATE);
    const sub = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    await webpush.sendNotification(sub, '', { TTL: 1800, urgency: 'high' });
    res.end('sent');
  } catch (e) {
    res.status(500).end(e.message);
  }
};
