export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");

  const gistId = String((req.query && req.query.g) || "").trim();
  if (!/^[a-f0-9]{20,40}$/i.test(gistId)) {
    return res.status(401).json({ error: "Access link required. Open the pinned link from Telegram." });
  }

  try {
    const url = `https://gist.githubusercontent.com/legendberryman/${gistId}/raw/lsm_hub_init.json?cb=${Date.now()}`;
    const r = await fetch(url, {
      headers: { "User-Agent": "LSM-Content-Hub/1.0", "Cache-Control": "no-cache" },
    });
    if (!r.ok) {
      return res.status(502).json({ error: `Upstream returned ${r.status}` });
    }
    const data = await r.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: "Could not load live snapshot", detail: String(err.message || err) });
  }
}
