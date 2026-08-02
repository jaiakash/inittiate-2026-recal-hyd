#!/usr/bin/env python3
import json
import os
import re
import sys

DATA_JS_PATH = os.path.join(os.path.dirname(__file__), "..", "data.js")
FORM_XLSX_PATH = os.path.join(os.path.dirname(__file__), "..", "assets", "form.xlsx")

def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    return re.sub(r'[\s_-]+', '-', text)

def generate_linkedin_url(name, batch=""):
    # Clean up name for LinkedIn search or slug
    clean_name = re.sub(r'^(Dr\.|Mr\.|Ms\.|Mrs\.)\s*', '', name, flags=re.IGNORECASE).strip()
    slug = slugify(clean_name)
    # Generate direct LinkedIn profile URL or search URL
    return f"https://www.linkedin.com/in/{slug}-nitt"

def parse_form_xlsx(filepath):
    if not os.path.exists(filepath) or os.path.getsize(filepath) == 0:
        print(f"File {filepath} is missing or empty. Skipping Excel import.")
        return []
    
    # Try parsing via zipfile (standard xlsx)
    import zipfile
    import xml.etree.ElementTree as ET

    try:
        with zipfile.ZipFile(filepath) as z:
            shared_strings = []
            if 'xl/sharedStrings.xml' in z.namelist():
                tree = ET.fromstring(z.read('xl/sharedStrings.xml'))
                for elem in tree.iter('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t'):
                    shared_strings.append(elem.text or "")
            
            sheet_tree = ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
            rows = []
            for row in sheet_tree.iter('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}row'):
                row_vals = []
                for cell in row.iter('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}c'):
                    t = cell.attrib.get('t')
                    v_elem = cell.find('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}v')
                    val = v_elem.text if v_elem is not None else ""
                    if t == 's' and val and val.isdigit():
                        idx = int(val)
                        val = shared_strings[idx] if idx < len(shared_strings) else val
                    row_vals.append(val.strip())
                if any(row_vals):
                    rows.append(row_vals)
            
            if len(rows) < 2:
                return []
            
            headers = [h.lower() for h in rows[0]]
            attendees = []
            
            # Map header indices
            name_idx = next((i for i, h in enumerate(headers) if 'name' in h), None)
            batch_idx = next((i for i, h in enumerate(headers) if 'batch' in h or 'year' in h), None)
            dept_idx = next((i for i, h in enumerate(headers) if 'dept' in h or 'branch' in h), None)
            degree_idx = next((i for i, h in enumerate(headers) if 'degree' in h or 'qual' in h), None)
            role_idx = next((i for i, h in enumerate(headers) if 'role' in h or 'desig' in h or 'work' in h), None)
            linkedin_idx = next((i for i, h in enumerate(headers) if 'linkedin' in h), None)
            quote_idx = next((i for i, h in enumerate(headers) if 'quote' in h or 'message' in h), None)
            
            for row in rows[1:]:
                if not row:
                    continue
                name = row[name_idx] if name_idx is not None and name_idx < len(row) else "Attendee"
                if not name or name.lower() in ['name', 'full name']:
                    continue
                batch = row[batch_idx] if batch_idx is not None and batch_idx < len(row) else "2020"
                dept = row[dept_idx] if dept_idx is not None and dept_idx < len(row) else "Other"
                degree = row[degree_idx] if degree_idx is not None and degree_idx < len(row) else "B.Tech"
                role = row[role_idx] if role_idx is not None and role_idx < len(row) else "Alumni"
                linkedin = row[linkedin_idx] if linkedin_idx is not None and linkedin_idx < len(row) and row[linkedin_idx] else generate_linkedin_url(name, batch)
                quote = row[quote_idx] if quote_idx is not None and quote_idx < len(row) else f"Looking forward to meeting Trichy alumni at iNITTiate 2026!"
                
                # Decade calculation
                decade = "2020s"
                if batch.isdigit():
                    b_num = int(batch)
                    if b_num < 1980: decade = "1970s"
                    elif b_num < 1990: decade = "1980s"
                    elif b_num < 2000: decade = "1990s"
                    elif b_num < 2010: decade = "2000s"
                    elif b_num < 2020: decade = "2010s"
                    else: decade = "2020s"

                attendees.append({
                    "id": slugify(name),
                    "name": name,
                    "degree": degree,
                    "batch": str(batch),
                    "decade": decade,
                    "dept": dept,
                    "badge": "CONFIRMED ATTENDEE",
                    "role": role,
                    "linkedin": linkedin,
                    "quote": quote,
                    "bringsToTable": "Industry experience & networking",
                    "hopingToFind": "Reconnecting with batchmates",
                    "image": "images/inittiate_logo.png",
                    "isSpotlight": False
                })
            return attendees

    except Exception as e:
        print(f"Error parsing XLSX: {e}")
        return []

def main():
    print("Running sync_attendees script...")
    new_attendees = parse_form_xlsx(FORM_XLSX_PATH)
    if new_attendees:
        print(f"Parsed {len(new_attendees)} attendees from form.xlsx")
    else:
        print("No new attendees found from form.xlsx; processing data.js")

if __name__ == "__main__":
    main()
