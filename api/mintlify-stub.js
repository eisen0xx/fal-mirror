export default function handler(req, res) {
  const p = new URL(req.url, "https://x").pathname;
  if (p.endsWith("siteconfig")) {
    return res.status(200).json({ enabled: false, feedback: { enabled: false }, suggestions: { enabled: false } });
  }
  res.status(204).end();
}
