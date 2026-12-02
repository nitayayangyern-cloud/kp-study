// ซิงค์ข้อมูลระหว่างเครื่อง: เก็บใน Upstash Redis (เชื่อมผ่าน Vercel Storage) คีย์คือ hash ของรหัสซิงค์ ไม่มีข้อมูลส่วนตัวอื่น
// คลังข้อสอบส่วนตัว (บันทึกที่มี bank:1) แยกเก็บอีกช่อง และส่งเฉพาะเมื่อเครื่องขอ เพื่อไม่ให้ดาวน์โหลดซ้ำทุกรอบ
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
const TTL = 60 * 60 * 24 * 400;
const CAS = "local cur = redis.call('GET', KEYS[2]) or '0' if ARGV[1] ~= '*' and cur ~= ARGV[1] then return -1 end redis.call('SET', KEYS[1], ARGV[2], 'EX', tonumber(ARGV[3])) local n = redis.call('INCR', KEYS[2]) redis.call('EXPIRE', KEYS[2], tonumber(ARGV[3])) return n";
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !TOKEN) return res.status(503).json({ error: "not-configured" });
  try {
    const q = req.query || {};
    const id = String(q.id || "").replace(/[^a-f0-9]/g, "");
    if (id.length < 32) return res.status(400).json({ error: "bad-id" });
    const K = "kp:" + id;
    if (req.method === "GET") {
      if (q.bank) {
        const ids = String(q.bank).split(",").filter(Boolean).slice(0, 8);
        const vals = ids.length ? await cmd(["HMGET", K + ":bank", ...ids]) : [];
        const bank = []; (vals || []).forEach(v => { if (v) { try { bank.push(JSON.parse(v)); } catch (e) {} } });
        return res.status(200).json({ bank });
      }
      const ls = await cmd(["GET", K + ":ls"]);
      const lsv = (await cmd(["GET", K + ":lsv"])) || "0";
      const flat = (await cmd(["HGETALL", K + ":notes"])) || [];
      const notes = []; for (let i = 0; i < flat.length; i += 2) { try { notes.push(JSON.parse(flat[i + 1])); } catch (e) {} }
      const bt = (await cmd(["HGETALL", K + ":bankt"])) || [];
      const bankt = {}; for (let i = 0; i < bt.length; i += 2) bankt[bt[i]] = +bt[i + 1];
      return res.status(200).json({ ls: ls ? JSON.parse(ls) : null, lsv: String(lsv), notes, bankt });
    }
    if (req.method === "POST") {
      const b = await readBody(req);
      if (b.ls) {
        const s = JSON.stringify(b.ls); if (s.length > 900000) return res.status(413).json({ error: "too-big" });
        // เขียนทับได้เฉพาะเมื่อไม่มีเครื่องอื่นเขียนแทรกหลังจากที่เครื่องนี้อ่านไป (กันข้อมูลจากอีกเครื่องหาย)
        const base = b.base == null ? null : String(b.base);
        const r = await cmd(["EVAL", CAS, "2", K + ":ls", K + ":lsv", base == null ? "*" : base, s, String(TTL)]);
        if (r === -1) return res.status(409).json({ error: "conflict" });
      }
      if (Array.isArray(b.notes) && b.notes.length) {
        const args = ["HSET", K + ":notes"], bargs = ["HSET", K + ":bank"], targs = ["HSET", K + ":bankt"];
        for (const n of b.notes) {
          const s = JSON.stringify(n); if (s.length >= 3000000) continue;
          if (n.bank) { bargs.push(String(n.id), s); targs.push(String(n.id), String(n.t || 0)); }
          else if (s.length < 900000) args.push(String(n.id), s);
        }
        if (args.length > 2) { await cmd(args); await cmd(["EXPIRE", K + ":notes", TTL]); }
        if (bargs.length > 2) { await cmd(bargs); await cmd(targs); await cmd(["EXPIRE", K + ":bank", TTL]); await cmd(["EXPIRE", K + ":bankt", TTL]); }
      }
      return res.status(200).json({ ok: 1, at: Date.now() });
    }
    res.status(405).json({ error: "method" });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
};
