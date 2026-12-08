const data = require('./llms-blob.json');
export default function handler(req, res) {
  const p = new URL(req.url, 'https://x').pathname;
  if (data[p]) { res.setHeader('Content-Type', 'text/plain'); return res.status(200).send(data[p]); }
  res.status(404).send('not found');
}
