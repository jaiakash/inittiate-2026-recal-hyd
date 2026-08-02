#!/usr/bin/env python3
"""
Regenerates the `registeredAttendees` array in src/data.js from assets/form.xlsx
(the "Form Responses 1" sheet of the RSVP Google Form export).

Usage:
    python3 scripts/sync_attendees.py

Re-run this any time assets/form.xlsx is updated with new/edited RSVPs -- it
is fully idempotent and safe to run repeatedly.
"""
import hashlib
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
import zipfile

ROOT = os.path.join(os.path.dirname(__file__), "..")
DATA_JS_PATH = os.path.join(ROOT, "src", "data.js")
FORM_XLSX_PATH = os.path.join(ROOT, "assets", "form.xlsx")
AVATARS_DIR = os.path.join(ROOT, "public", "images", "avatars")

NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"

# --- Form column layout (0-indexed, "Form Responses 1" sheet) -------------
COL_TIMESTAMP = 0
COL_EMAIL = 1
COL_NAME = 2
COL_MOBILE = 3
COL_DEPT = 4
COL_BATCH = 5
COL_ROLL = 6
COL_LINKEDIN = 7
COL_TSHIRT = 8
COL_HOPING_TO_FIND = 13
COL_BRINGS_TO_TABLE = 14
COL_QUOTE = 15
COL_PAYMENT_SCREENSHOT = 16
COL_AMOUNT_PAID = 17
COL_DEGREE = 18
COL_GENDER = 19

DEPT_MAP = {
    "computer science and engineering (cse)": "CSE",
    "electronics and communication engineering (ece)": "ECE",
    "instrumentation and control engineering (ice)": "ICE",
    "civil engineering": "Civil",
    "mechanical engineering": "Mech",
    "electrical and electronics engineering (eee)": "EEE",
    "production engineering": "Prod",
    "chemical engineering": "Chemical",
    "metallurgical and materials engineering (formerly metallurgy)": "MME",
}

DEGREE_MAP = {
    "b.tech. (bachelor of technology)": "B.Tech",
    "b.e. (bachelor of engineering)": "B.E.",
    "m.tech. (master of technology)": "M.Tech",
    "m.c.a. (master of computer applications)": "M.C.A.",
    "ph. d": "Ph.D.",
    "ph.d.": "Ph.D.",
}

# Attendees who hold a chapter office / guest-of-honour role: their badge,
# custom role blurb, portrait and spotlight flag are curated by hand and are
# NOT derived from the RSVP form, so we preserve them across re-syncs.
OFFICE_BEARER_OVERRIDES = {
    "durai-praveen": {
        "badge": "GENERAL SECRETARY",
        "role": "General Secretary, RECAL Hyderabad",
        "image": "images/office-bearers/Durai.png",
        "isSpotlight": True,
    },
    "dr-arpita-gupta": {
        "badge": "JOINT SECRETARY",
        "role": "Joint Secretary, RECAL Hyderabad · Head of CSE, KL University",
        "image": "images/office-bearers/Arpita.png",
        "isSpotlight": True,
    },
    "nishant-killedar": {
        "badge": "CHAPTER PRESIDENT",
        "role": "President, RECAL Hyderabad · AI-in-Healthcare PhD, BITS Pilani",
        "image": "images/office-bearers/Nishant.png",
        "isSpotlight": True,
    },
    "vignesh-kadirvel": {
        "badge": "TREASURER",
        "role": "Treasurer, RECAL Hyderabad · Senior Director, Zenoti",
        "image": "images/office-bearers/Vignesh.png",
        "isSpotlight": True,
    },
    "prabhu-kumar": {
        "badge": "GUEST OF HONOUR",
        "role": "President, RECAL · Serial entrepreneur & social changemaker",
        "image": "images/avatars/prabhu-kumar.jpg",
        "isSpotlight": True,
    },
    "shantimohan-elchuri": {
        "badge": "VICE PRESIDENT",
        "role": "Vice President, RECAL Hyderabad · Retired software engineer",
        "image": "images/office-bearers/Shantimohan .png",
        "isSpotlight": True,
    },
    "akash-jaiswal": {
        "badge": "JOINT SECRETARY",
        "role": "Joint Secretary, RECAL Hyderabad",
        "image": "images/office-bearers/Akash.png",
        "isSpotlight": True,
    },
    "ravichandran-rajagopal": {
        "badge": "VICE PRESIDENT",
        "role": "Vice President, RECAL Hyderabad",
        "image": "images/office-bearers/Ravichandran.png",
        "isSpotlight": True,
    },
}

# Attendees whose face has been cropped out of their "Featured" spotlight
# poster (images/profile/*_Feat_*_Sq.png) into a clean square headshot at
# images/avatars/<id>.jpg -- see scripts/crop_avatars.py.
LOCAL_AVATAR_IDS = {
    "vishal-kagde", "sateesh-karumanchi", "ramaprakash-ganesan", "ashwanth-k",
    "anand-iragavarapu", "avyyukt-ajith", "aravind-uma-shankar", "madhan-lp",
    "md-shahbaz-hussain", "b-anantha-krishnan", "devadev-sujith-koottala",
    "padmanabhan-natarajan", "umar-ali-khan", "tharhunya-s", "vasu-merugu",
    "shashank-agarwal", "harsharan-shyamsundar", "govind-krishnan",
    "mantipally-mahesh", "sanjay-majji", "ganesh-rewanwar",
    "abhishek-kumar-jha", "pawan-mahawar", "priya-sundaram",
    "shravan-kumar-a", "santhana-selvan",
}

DEFAULT_QUOTE = "Looking forward to meeting fellow NITTians at iNITTiate 2026!"
DEFAULT_BRINGS_TO_TABLE = "Industry experience & networking"
DEFAULT_HOPING_TO_FIND = "Reconnecting with batchmates & Trichy alumni"


def slugify(text):
    text = text.lower().strip()
    text = re.sub(r"[^\w\s-]", "", text)
    return re.sub(r"[\s_-]+", "-", text)


def col_to_idx(cellref):
    letters = "".join(c for c in cellref if c.isalpha())
    idx = 0
    for c in letters:
        idx = idx * 26 + (ord(c) - ord("A") + 1)
    return idx - 1


def read_sheet_rows(z, sheet_path, shared_strings):
    """Parses a worksheet into rows of cell values, indexed by actual column
    position (via the cell `r` reference) so that blank/omitted cells do not
    shift subsequent values -- this was the root cause of the historical
    column-drift corruption in data.js."""
    sheet_tree = ET.fromstring(z.read(sheet_path))
    rows = []
    for row in sheet_tree.iter(NS + "row"):
        row_vals = {}
        for cell in row.iter(NS + "c"):
            ref = cell.attrib.get("r", "")
            idx = col_to_idx(ref)
            t = cell.attrib.get("t")
            v_elem = cell.find(NS + "v")
            val = v_elem.text if v_elem is not None else ""
            if t == "s" and val and val.isdigit():
                sidx = int(val)
                val = shared_strings[sidx] if sidx < len(shared_strings) else val
            row_vals[idx] = val.strip() if val else val
        if row_vals:
            maxidx = max(row_vals.keys())
            rows.append([row_vals.get(i, "") for i in range(maxidx + 1)])
    return rows


def cell(row, idx):
    return row[idx].strip() if idx < len(row) and row[idx] else ""


def normalize_dept(raw):
    return DEPT_MAP.get(raw.strip().lower(), "Other")


def normalize_degree(raw):
    return DEGREE_MAP.get(raw.strip().lower(), "B.Tech")


def normalize_batch(raw):
    raw = raw.strip()
    if raw.endswith(".0"):
        raw = raw[:-2]
    return raw


def decade_for_batch(batch):
    if not batch.isdigit():
        return "2020s"
    b = int(batch)
    if b < 1980:
        return "1970s"
    if b < 1990:
        return "1980s"
    if b < 2000:
        return "1990s"
    if b < 2010:
        return "2000s"
    if b < 2020:
        return "2010s"
    return "2020s"


def normalize_linkedin(raw):
    raw = raw.strip()
    if not raw or "linkedin.com" not in raw.lower():
        return ""
    if raw.startswith("http://") or raw.startswith("https://"):
        return raw
    if raw.startswith("www."):
        return "https://" + raw
    return "https://www." + raw.lstrip("/")


EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def gravatar_url(email):
    email = email.strip().lower()
    if not EMAIL_RE.match(email):
        return ""
    digest = hashlib.md5(email.encode("utf-8")).hexdigest()
    # d=404 makes the URL 404 (rather than return a generic silhouette) when
    # no Gravatar is registered for this email, so the existing <img onError>
    # fallback to initials in Attendees.jsx kicks in automatically.
    return f"https://www.gravatar.com/avatar/{digest}?s=240&d=404"


def parse_attendees(filepath):
    if not os.path.exists(filepath) or os.path.getsize(filepath) == 0:
        print(f"File {filepath} is missing or empty. Skipping Excel import.")
        return []

    with zipfile.ZipFile(filepath) as z:
        shared_strings = []
        if "xl/sharedStrings.xml" in z.namelist():
            tree = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in tree.iter(NS + "si"):
                shared_strings.append("".join(t.text or "" for t in si.iter(NS + "t")))

        rows = read_sheet_rows(z, "xl/worksheets/sheet1.xml", shared_strings)

    if len(rows) < 2:
        return []

    attendees = []
    seen_ids = {}
    for row in rows[1:]:
        name = cell(row, COL_NAME)
        if not name or name.lower() in ("name", "full name"):
            continue

        base_id = slugify(name)
        aid = base_id
        if aid in seen_ids:
            seen_ids[base_id] += 1
            aid = f"{base_id}-{seen_ids[base_id]}"
        else:
            seen_ids[base_id] = 0

        degree = normalize_degree(cell(row, COL_DEGREE))
        dept = normalize_dept(cell(row, COL_DEPT))
        batch = normalize_batch(cell(row, COL_BATCH)) or "2026"
        decade = decade_for_batch(batch)
        linkedin = normalize_linkedin(cell(row, COL_LINKEDIN))

        quote = cell(row, COL_QUOTE) or DEFAULT_QUOTE
        brings_to_table = cell(row, COL_BRINGS_TO_TABLE) or DEFAULT_BRINGS_TO_TABLE
        hoping_to_find = cell(row, COL_HOPING_TO_FIND) or DEFAULT_HOPING_TO_FIND

        if aid in LOCAL_AVATAR_IDS:
            image = f"images/avatars/{aid}.jpg"
        else:
            image = gravatar_url(cell(row, COL_EMAIL))

        attendee = {
            "id": aid,
            "name": name,
            "degree": degree,
            "batch": batch,
            "decade": decade,
            "dept": dept,
            "badge": "CONFIRMED ATTENDEE",
            "role": f"{degree} {dept} · Class of {batch}",
            "linkedin": linkedin,
            "quote": quote,
            "bringsToTable": brings_to_table,
            "hopingToFind": hoping_to_find,
            "image": image,
            "isSpotlight": False,
        }

        override = OFFICE_BEARER_OVERRIDES.get(aid)
        if override:
            attendee.update(override)

        attendees.append(attendee)

    return attendees


def to_js_literal(attendees):
    lines = ["export const registeredAttendees = ["]
    for a in attendees:
        lines.append("  {")
        for key in ("id", "name", "degree", "batch", "decade", "dept", "badge",
                    "role", "linkedin", "quote", "bringsToTable", "hopingToFind",
                    "image", "isSpotlight"):
            value = a[key]
            js_value = json.dumps(value, ensure_ascii=False) if not isinstance(value, bool) else ("true" if value else "false")
            lines.append(f"    {key}: {js_value},")
        lines.append("  },")
    lines.append("];")
    return "\n".join(lines)


def main():
    print("Parsing assets/form.xlsx...")
    attendees = parse_attendees(FORM_XLSX_PATH)
    if not attendees:
        print("No attendees parsed; leaving src/data.js untouched.")
        sys.exit(1)
    print(f"Parsed {len(attendees)} attendees.")

    with open(DATA_JS_PATH, "r", encoding="utf-8") as f:
        content = f.read()

    pattern = re.compile(r"export const registeredAttendees = \[.*?\n\];", re.DOTALL)
    if not pattern.search(content):
        print("Could not locate registeredAttendees array in src/data.js; aborting.")
        sys.exit(1)

    new_block = to_js_literal(attendees)
    content = pattern.sub(lambda _m: new_block, content, count=1)

    with open(DATA_JS_PATH, "w", encoding="utf-8") as f:
        f.write(content)

    print(f"Wrote {len(attendees)} attendees to {DATA_JS_PATH}")


if __name__ == "__main__":
    main()
