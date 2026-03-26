// api/subscribe.js — handles email subscription form submissions
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email } = req.body;
  // In production, store in a DB / KV store. For now, just acknowledge.
  console.log("New subscriber:", email);
  return res.status(200).json({ success: true });
}
