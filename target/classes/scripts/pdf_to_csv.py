import os, sys, pandas as pd
from pdf2docx import Converter

iodir = sys.argv[1]
pdf_file = sys.argv[2]

out_file = 'kerveny_kamu1_all.csv'

cv = Converter(os.path.join(iodir, pdf_file))
tables = cv.extract_tables(start=0, end=None)
cv.close()

rows_out = []

for table in tables:
    if not table or len(table) < 2:
        continue

    header = None
    header_idx = None

    for i, row in enumerate(table):
        if row and "Subject code" in str(row):
            header = row
            header_idx = i
            break

    if header is None:
        continue

    try:
        code_i = header.index("Subject code")
        name_i = header.index("Subject name")
        grade_i = header.index("Grade")
    except ValueError:
        continue

    for row in table[header_idx + 1:]:
        if not row or len(row) <= max(code_i, name_i, grade_i):
            continue

        code = str(row[code_i]).strip()
        name = str(row[name_i]).strip()
        grade = str(row[grade_i]).strip()

        if code.lower() in ["none", "", "subject code"]:
            continue

        rows_out.append([code, name, grade])

df = pd.DataFrame(rows_out, columns=["code", "name", "grade"])

df.to_csv(
    os.path.join(iodir, out_file),
    index=False,
    encoding="utf-8-sig",
    sep=";"
)

print("DONE")