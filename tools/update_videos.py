"""ค้นคลิปติว ก.พ. ใหม่จาก YouTube (เฉพาะช่องที่กำหนด) แยกตามหัวข้อ แล้วเขียน js/vids2.js
รันเองได้: python tools/update_videos.py  และรันอัตโนมัติทุกสัปดาห์ผ่าน GitHub Actions"""
import json, re, sys, time, urllib.parse, urllib.request, os

CH = {  # ชื่อช่องบน YouTube -> ชื่อที่แสดง
    "พี่แมง ป.": "พี่แมง ป.", "พี่ก็อต พี่นัท The Masters ติวสอบราชการ": "The Masters",
    "สอบราชการ ก.พ. ท้องถิ่น ครูผู้ช่วย By GURU Academy": "พี่บัส GURU", "พี่ขิม ติวสอบราชการ": "พี่ขิม",
    "พี่น็อต GoodBrain ติวสอบราชการ": "พี่น็อต GoodBrain", "JUST TALK BY KEN": "JUST TALK BY KEN",
    "ติวเตอร์นอร์ท ติวสอบราชการ": "ติวเตอร์นอร์ท", "ครูนุ๊ก": "ครูนุ๊ก", "ติวสอบ ก.พ. สอน ภาค ก. ออนไลน์": "ติวสอบ ก.พ. ออนไลน์",
}
TUT = ["พี่แมง ป.", "The Masters ติวสอบราชการ", "พี่บัส Guru Academy", "พี่ขิม ติวสอบราชการ", "ครูนุ๊ก ก.พ.",
       "GoodBrain ติวสอบราชการ", "ติวเตอร์นอร์ท", "ติวสอบ ก.พ. สอน ภาค ก. ออนไลน์", "JUST TALK BY KEN"]
# หัวข้อ: (คีย์, ชื่อ, คำค้น, regex จัดหมวดจากชื่อคลิป) เรียงตามลำดับความสำคัญในการจัดหมวด
TOPICS = [
    ("symbol", "เงื่อนไขสัญลักษณ์", ["เงื่อนไขสัญลักษณ์ ก.พ."], r"สัญลักษณ์"),
    ("verbal", "เงื่อนไขภาษา", ["เงื่อนไขภาษา ก.พ.", "เงื่อนไขทางภาษา ก.พ."], r"เงื่อนไข(ทาง)?ภาษา"),
    ("analogy", "อุปมาอุปไมย", ["อุปมาอุปไมย ก.พ."], r"อุปมา"),
    ("series", "อนุกรม", ["อนุกรม ก.พ."], r"อนุกรม"),
    ("table", "ตาราง", ["ตาราง ก.พ. คิดวิเคราะห์"], r"ตาราง|กราฟ|ข้อมูลเพียงพอ"),
    ("math", "คณิตทั่วไป", ["คณิตทั่วไป ก.พ.", "โจทย์ปัญหา ก.พ.", "ร้อยละ ก.พ."], r"คณิต|เลขทั่วไป|โจทย์ปัญหา|ร้อยละ|เปอร์เซ็น|ดอกเบี้ย|ความเร็ว|อายุ|ห\.ร\.ม|ค\.ร\.น|เศษส่วน|กำไร|ขาดทุน"),
    ("eng", "อังกฤษ", ["ภาษาอังกฤษ ก.พ.", "grammar ก.พ.", "conversation ก.พ."], r"อังกฤษ|english|grammar|tense|vocab|conversation|reading|คำศัพท์|แกรมม"),
    ("thai", "ภาษาไทย", ["ภาษาไทย ก.พ.", "บทความ ก.พ.", "เรียงประโยค ก.พ."], r"ภาษาไทย|บทความ|เรียงประโยค|เรียงข้อความ|การใช้คำ|ใจความ"),
    ("law", "กฎหมาย", ["กฎหมาย ก.พ.", "พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน", "วิธีปฏิบัติราชการทางปกครอง", "ละเมิดของเจ้าหน้าที่ ก.พ.", "มาตรฐานทางจริยธรรม ก.พ."], r"พ\.ร\.บ|พรบ|กฎหมาย|ละเมิด|ปกครอง|จริยธรรม|บริหารราชการ|บ้านเมืองที่ดี|ราชการที่ดี|อาญา"),
    ("guide", "แนะแนว", ["แนะแนวสอบ ก.พ.", "เตรียมสอบ ก.พ. 70"], r"แนะแนว|เตรียมสอบ|วางแผน|อ่านยังไง"),
]
LAWK = [("บริหารราชการแผ่นดิน", "admin"), ("บ้านเมืองที่ดี", "goodgov"), ("ปกครอง", "adminproc"), ("ละเมิด", "tort"), ("จริยธรรม", "ethics"), ("อาญา", "crim")]
SKIP = r"ท้องถิ่น\(เจตคติ|อัยการ|ตำรวจ|ครูผู้ช่วย|ทหาร"

def search(q, recent=False):
    u = "https://www.youtube.com/results?search_query=" + urllib.parse.quote(q) + "&hl=th&gl=TH" + ("&sp=CAI%253D" if recent else "")
    req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Accept-Language": "th,en;q=0.8"})
    html = urllib.request.urlopen(req, timeout=25).read().decode("utf-8", "ignore")
    m = re.search(r"var ytInitialData = (\{.*?\});</script>", html)
    if not m: return []
    out = []
    def walk(o):
        if isinstance(o, dict):
            v = o.get("videoRenderer")
            if v:
                try:
                    out.append({"id": v["videoId"], "t": "".join(r["text"] for r in v["title"]["runs"]),
                                "ch": "".join(r["text"] for r in v["ownerText"]["runs"]).strip(),
                                "len": v.get("lengthText", {}).get("simpleText", ""), "age": v.get("publishedTimeText", {}).get("simpleText", "")})
                except Exception: pass
            for x in o.values(): walk(x)
        elif isinstance(o, list):
            for x in o: walk(x)
    walk(json.loads(m.group(1)))
    return out

def secs(s):
    t = 0
    for x in (s or "0").split(":"): t = t * 60 + int(x or 0)
    return t

def days(age):
    m = re.search(r"(\d+)\s*(วินาที|นาที|ชั่วโมง|วัน|สัปดาห์|เดือน|ปี)", age or "")
    if not m: return 9999
    n, u = int(m.group(1)), m.group(2)
    return n * {"วินาที": 0, "นาที": 0, "ชั่วโมง": 0, "วัน": 1, "สัปดาห์": 7, "เดือน": 30, "ปี": 365}[u]

def clean(t):
    t = re.sub(r"[\U0001F000-\U0001FFFF☀-➿️‍#]+\S*", "", t)
    t = re.sub(r"\s*[|｜]\s*(EP\d+|[A-Z]{1,3}EP\d+|ครู\S*|By .*|พี่\S*)\s*$", "", t, flags=re.I)
    return re.sub(r"\s+", " ", t).strip(" |-")

def classify(t):
    for k, _, _, rx in TOPICS:
        if re.search(rx, t, re.I): return k
    return None

def main():
    found = {}
    for k, name, qs, _ in TOPICS:
        for q in qs:
            for tut in TUT:
                for recent in (False, True):
                    try:
                        for x in search(tut + " " + q, recent)[:10]:
                            found.setdefault(x["id"], x)
                    except Exception as e:
                        print("ERR", tut, q, e, file=sys.stderr)
                    time.sleep(0.35)
    out = {k: [] for k, *_ in TOPICS}
    for x in found.values():
        if x["ch"] not in CH or secs(x["len"]) < 240 or days(x["age"]) > 3 * 365: continue
        t = x["t"]
        if re.search(SKIP, t) or not re.search(r"ก\.?\s?พ|ภาค ?ก|ราชการ|สอบ", t): continue
        k = classify(t)
        if not k: continue
        law = next((lk for kw, lk in LAWK if kw in t), "") if k == "law" else ""
        out[k].append({"id": x["id"], "t": clean(t), "law": law, "ch": CH[x["ch"]], "d": days(x["age"])})
    res = {}
    for k, name, *_ in TOPICS:
        lst = sorted(out[k], key=lambda v: v["d"])
        per, pick = {}, []
        for v in lst:
            if per.get(v["ch"], 0) >= 5 or len(pick) >= 30: continue
            per[v["ch"]] = per.get(v["ch"], 0) + 1
            pick.append([v["id"], v["t"], v["law"], v["ch"], name, v["d"]])
        res[k] = pick
    total = sum(len(v) for v in res.values())
    print({k: len(v) for k, v in res.items()}, "total", total)
    if total < 60:
        print("ผลน้อยผิดปกติ ไม่เขียนทับไฟล์"); return 1
    path = os.path.join(os.path.dirname(__file__), "..", "js", "vids2.js")
    js = ("// สร้างอัตโนมัติโดย tools/update_videos.py (" + time.strftime("%Y-%m-%d") + ") คลิปติวฟรีจากช่องติว ก.พ. บน YouTube\n"
          "// [id, ชื่อคลิป, ตัวบทที่เกี่ยวข้อง, ช่อง, หัวข้อ, อายุคลิปโดยประมาณ (วัน) ณ วันที่สร้าง]\n"
          "const VIDS_AT=" + json.dumps(time.strftime("%Y-%m-%d")) + ";\nconst VIDS2=" + json.dumps(res, ensure_ascii=False) + ";\n")
    open(path, "w", encoding="utf-8").write(js)
    return 0

if __name__ == "__main__":
    sys.exit(main())
