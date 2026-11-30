// ซิงค์ข้อมูลระหว่างเครื่อง: เก็บใน Upstash Redis (เชื่อมผ่าน Vercel Storage) คีย์คือ hash ของรหัสซิงค์ ไม่มีข้อมูลส่วนตัวอื่น
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function cmd(args) {
  const r = await fetch(URL_, { method: "POST", headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" }, body: JSON.stringify(args) });
  const j = await r.json(); if (j.error) throw new Error(j.error); return j.result;
}
async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  let s = ""; for await (const c of req) s += c; return s ? JSON.parse(s) : {};
}
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !TOKEN) return res.status(503).json({ error: "not-configured" });
  try {
    const id = String((req.query && req.query.id) || "").replace(/[^a-f0-9]/g, "");
    if (id.length < 32) return res.status(400).json({ error: "bad-id" });
    const K = "kp:" + id;
    if (req.method === "GET") {
      const ls = await cmd(["GET", K + ":ls"]);
      const flat = (await cmd(["HGETALL", K + ":notes"])) || [];
      const notes = []; for (let i = 0; i < flat.length; i += 2) { try { notes.push(JSON.parse(flat[i + 1])); } catch (e) {} }
      return res.status(200).json({ ls: ls ? JSON.parse(ls) : null, notes });
    }
    if (req.method === "POST") {
      const b = await readBody(req);
      if (b.ls) { const s = JSON.stringify(b.ls); if (s.length > 900000) return res.status(413).json({ error: "too-big" }); await cmd(["SET", K + ":ls", s]); }
      if (Array.isArray(b.notes) && b.notes.length) {
        const args = ["HSET", K + ":notes"];
        for (const n of b.notes) { const s = JSON.stringify(n); if (s.length < 900000) args.push(String(n.id), s); }
        if (args.length > 2) await cmd(args);
      }
      await cmd(["EXPIRE", K + ":ls", 60 * 60 * 24 * 400]); await cmd(["EXPIRE", K + ":notes", 60 * 60 * 24 * 400]);
      return res.status(200).json({ ok: 1, at: Date.now() });
    }
    res.status(405).json({ error: "method" });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
};
