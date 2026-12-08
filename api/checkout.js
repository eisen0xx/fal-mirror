// /api/checkout — create a Creem checkout session server-side.
// Keeps the Creem API key out of the browser. Plan ids map to Creem product ids.

const PLANS = {
  pro: "prod_6Kks1dmzFCXzhox8B6kAHR",    // Eisen Pro · $15/mo · 1B tokens/day
  elite: "prod_5ZR0vqPhCVVwuXdR4iPrdI",  // Eisen Elite · $49/mo · 5B tokens/day
  topup: "prod_43FlC5nYUcZnnUhzhkIeBM",  // Topup · $1 · 10M tokens, never expires
};

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });

  const key = process.env.CREEM_API_KEY;
  if (!key) return res.status(500).json({ error: "creem_key_missing" });

  const { plan, email, success_url } = req.body || {};
  const product = PLANS[plan];
  if (!product) return res.status(400).json({ error: "unknown_plan", plans: Object.keys(PLANS) });

  try {
    const origin = `https://${req.headers.host || "eisencode.tech"}`;
    const r = await fetch("https://api.creem.io/v1/checkouts", {
      method: "POST",
      headers: { "x-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        product_id: product,
        request_id: `eisen-${plan}-${Date.now().toString(36)}`,
        success_url: success_url || `${origin}/dashboard.html?upgraded=${plan}`,
        ...(email ? { customer: { email } } : {}),
      }),
    });
    const data = await r.json();
    if (!r.ok || !data.checkout_url) {
      return res.status(502).json({ error: "creem_error", detail: data });
    }
    return res.status(200).json({ checkout_url: data.checkout_url, id: data.id });
  } catch (e) {
    return res.status(502).json({ error: "creem_unreachable", detail: String(e) });
  }
}
