#!/usr/bin/env python3
"""
Regenerates the `registeredAttendees` array in src/data.js from the RSVP
Google Form's response sheet.

Primary source: a live fetch of the published Google Sheet (CSV export),
so this can run unattended in a daily CI cron job. Falls back to the local
assets/form.xlsx snapshot if the network fetch fails (e.g. offline dev).

Column positions are resolved by matching header text rather than hardcoded
indices -- the sheet owner has already reordered/added columns once since
this script was first written, and a positional index silently drifts
whenever that happens (that drift is what corrupted data.js originally).

Usage:
    python3 scripts/sync_attendees.py

Re-run this any time the RSVP sheet changes -- it is fully idempotent and
preserves the office-bearer badges/roles/photos.
"""
import csv
import hashlib
import io
import json
import os
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
import zipfile

ROOT = os.path.join(os.path.dirname(__file__), "..")
DATA_JS_PATH = os.path.join(ROOT, "src", "data.js")
FORM_XLSX_PATH = os.path.join(ROOT, "assets", "form.xlsx")
AVATARS_DIR = os.path.join(ROOT, "public", "images", "avatars")

# Published RSVP form response sheet -- "Form Responses 1" tab.
SHEET_ID = "1CionQY0eBKvMCDga8egmxsRYMpVqeh-gpBrzza__61A"
SHEET_GID = "1203170897"
SHEET_CSV_URL = f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=csv&gid={SHEET_GID}"

NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"

# --- Header text -> logical field, matched case-insensitively as a
# substring against the sheet's header row. First matching column wins.
HEADER_KEYWORDS = {
    "email": ["email"],
    "name": ["full name"],
    "dept": ["department"],
    "batch": ["year of graduation"],
    "linkedin": ["linkedin"],
    "hoping_to_find": ["hoping to find"],
    "brings_to_table": ["love to offer"],
    "quote": ["anything else"],
    "degree": ["degree"],
}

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
        # Guest of honour as a patron donor; the role line below still shows
        # that he is a chapter Vice President.
        "badge": "GUEST OF HONOUR",
        "role": "Vice President, RECAL Hyderabad · Patron donor",
        "image": "images/office-bearers/Ravichandran.png",
        "isSpotlight": True,
        "isDignitary": True,
    },
    "k-v-vishnu-raju": {
        "badge": "GUEST OF HONOUR",
        "role": "Chairman, Sri Vishnu Educational Society · Patron donor",
        # Official portrait from srivishnu.edu.in/about-chairman (the page the
        # chapter supplied); he is not on LinkedIn, so that page is his profile
        # link and the card labels the button "Profile" rather than "LinkedIn".
        "image": "images/avatars/k-v-vishnu-raju.jpg",
        "isSpotlight": True,
        "isDignitary": True,
    },
}

# Attendees whose face has been cropped out of their "Featured" spotlight
# poster (public/images/profile/*_Feat_*_Sq.png) into a clean square headshot
# at public/images/avatars/<id>.jpg.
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

# Most respondents leave the free-text "Anything else..." question blank, so
# filling it with a canned sentence made ~2/3 of the cards read identically.
# The quote is now left empty when unanswered and the card falls back to the
# person's "One thing you are hoping to find?" answer instead, which is real
# data and actually differs between people.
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


def read_xlsx_rows(filepath):
    """Parses the first worksheet into rows of cell values, indexed by
    actual column position (via the cell `r` reference) so that blank/
    omitted cells do not shift subsequent values -- this was the root
    cause of the historical column-drift corruption in data.js."""
    with zipfile.ZipFile(filepath) as z:
        shared_strings = []
        if "xl/sharedStrings.xml" in z.namelist():
            tree = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in tree.iter(NS + "si"):
                shared_strings.append("".join(t.text or "" for t in si.iter(NS + "t")))

        sheet_tree = ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
        rows = []
        for row in sheet_tree.iter(NS + "row"):
            row_vals = {}
            for c in row.iter(NS + "c"):
                ref = c.attrib.get("r", "")
                idx = col_to_idx(ref)
                t = c.attrib.get("t")
                v_elem = c.find(NS + "v")
                val = v_elem.text if v_elem is not None else ""
                if t == "s" and val and val.isdigit():
                    sidx = int(val)
                    val = shared_strings[sidx] if sidx < len(shared_strings) else val
                row_vals[idx] = val.strip() if val else val
            if row_vals:
                maxidx = max(row_vals.keys())
                rows.append([row_vals.get(i, "") for i in range(maxidx + 1)])
    return rows


def fetch_live_rows(url, timeout=20):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read().decode("utf-8-sig")
    reader = csv.reader(io.StringIO(raw))
    return [row for row in reader]


def load_rows():
    """Returns (rows, source_label). Prefers the live sheet; falls back to
    the local xlsx snapshot if the network is unavailable."""
    try:
        rows = fetch_live_rows(SHEET_CSV_URL)
        if len(rows) >= 2:
            return rows, "live Google Sheet"
        print("Live sheet returned no data rows; falling back to assets/form.xlsx.")
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        print(f"Could not fetch live sheet ({e}); falling back to assets/form.xlsx.")

    if not os.path.exists(FORM_XLSX_PATH) or os.path.getsize(FORM_XLSX_PATH) == 0:
        return [], "none"
    return read_xlsx_rows(FORM_XLSX_PATH), "assets/form.xlsx"


def find_col(headers, keywords):
    norm = [h.strip().lower() for h in headers]
    for kw in keywords:
        for i, h in enumerate(norm):
            if kw in h:
                return i
    return None


def cell(row, idx):
    if idx is None or idx >= len(row):
        return ""
    return row[idx].strip() if row[idx] else ""


# Answers people type to skip an optional free-text question. Rendering these
# verbatim puts a quote like "-" on their card, so treat them as unanswered.
FILLER_ANSWERS = {"-", "--", ".", "na", "n/a", "nil", "none", "nothing", "no", "nope", "x"}


def free_text(row, idx):
    """A free-text answer, with skip-placeholders normalized to empty."""
    value = cell(row, idx)
    if value.strip(" .").lower() in FILLER_ANSWERS:
        return ""
    return value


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
    """Normalizes the 'LinkedIn Profile URL' answer into a usable link.

    Despite the column name, not everyone has LinkedIn — some give another
    profile page instead (e.g. an institutional bio). Any http(s) URL is kept;
    the UI labels the button "LinkedIn" or "Profile" based on the host, so a
    non-LinkedIn link is not mislabelled. Rejecting them (as this once did)
    silently dropped the link and sent visitors to a LinkedIn *search* for
    someone who has no LinkedIn at all.
    """
    raw = raw.strip()
    if not raw:
        return ""
    if raw.startswith("http://") or raw.startswith("https://"):
        return raw
    # Bare host like "linkedin.com/in/foo" or "www.example.org/bio"
    if re.match(r"^[\w.-]+\.[a-z]{2,}(/|$)", raw, re.I):
        return "https://" + raw.lstrip("/")
    return ""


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


def parse_attendees(rows):
    if len(rows) < 2:
        return []

    headers = rows[0]
    cols = {field: find_col(headers, kws) for field, kws in HEADER_KEYWORDS.items()}
    missing = [f for f, i in cols.items() if i is None]
    if missing:
        print(f"Warning: could not find columns for {missing} in the sheet header; "
              f"those fields will use defaults for every row.")

    attendees = []
    seen_ids = {}
    for row in rows[1:]:
        name = cell(row, cols["name"])
        if not name or name.lower() in ("name", "full name"):
            continue

        base_id = slugify(name)
        aid = base_id
        if aid in seen_ids:
            seen_ids[base_id] += 1
            aid = f"{base_id}-{seen_ids[base_id]}"
        else:
            seen_ids[base_id] = 0

        degree = normalize_degree(cell(row, cols["degree"]))
        dept = normalize_dept(cell(row, cols["dept"]))
        batch = normalize_batch(cell(row, cols["batch"])) or "2026"
        decade = decade_for_batch(batch)
        linkedin = normalize_linkedin(cell(row, cols["linkedin"]))

        quote = free_text(row, cols["quote"])
        brings_to_table = free_text(row, cols["brings_to_table"]) or DEFAULT_BRINGS_TO_TABLE
        hoping_to_find = free_text(row, cols["hoping_to_find"]) or DEFAULT_HOPING_TO_FIND

        if aid in LOCAL_AVATAR_IDS:
            image = f"images/avatars/{aid}.jpg"
        else:
            image = gravatar_url(cell(row, cols["email"]))

        attendee = {
            "id": aid,
            "name": name,
            "degree": degree,
            "batch": batch,
            "decade": decade,
            "dept": dept,
            "badge": "CONFIRMED ATTENDEE",
            # Left blank for regular attendees: the card already shows
            # "<degree> · <dept> · Class of <batch>", so a generated role just
            # repeated it. Only office bearers get a real title, via
            # OFFICE_BEARER_OVERRIDES below.
            "role": "",
            "linkedin": linkedin,
            "quote": quote,
            "bringsToTable": brings_to_table,
            "hopingToFind": hoping_to_find,
            "image": image,
            "isSpotlight": False,
            # Guests of honour / patron donors, surfaced first and visually
            # distinguished in the roster. Set via OFFICE_BEARER_OVERRIDES.
            "isDignitary": False,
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
                    "image", "isSpotlight", "isDignitary"):
            value = a[key]
            js_value = json.dumps(value, ensure_ascii=False) if not isinstance(value, bool) else ("true" if value else "false")
            lines.append(f"    {key}: {js_value},")
        lines.append("  },")
    lines.append("];")
    return "\n".join(lines)


def main():
    rows, source = load_rows()
    print(f"Loading attendee data from: {source}")
    attendees = parse_attendees(rows)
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
