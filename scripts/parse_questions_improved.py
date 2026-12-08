import os
import re
import json
from collections import Counter

extracted_dir = os.path.join(os.getcwd(), 'extracted_questions')
output_file = os.path.join(os.getcwd(), 'src/data/mock-exams/extracted_questions.ts')

all_questions = []

for txt_file in sorted(os.listdir(extracted_dir)):
    if not txt_file.endswith('_raw.txt'):
        continue

    pdf_name = txt_file.replace('_raw.txt', '')
    full_path = os.path.join(extracted_dir, txt_file)

    with open(full_path, 'r', encoding='utf-8') as f:
        text = f.read()

    # ---- Extract answer key ----
    answer_key = {}
    ak_match = re.search(r'Answer Key\s*\n(.*)', text, re.DOTALL)
    if ak_match:
        key_text = ak_match.group(1)
        # Q-format: Q1 \n\n (C) or Q1 \n (C)
        for m in re.finditer(r'Q?(\d+)\s*\n\s*\(?([a-dA-D])\)?', key_text):
            answer_key[int(m.group(1))] = m.group(2).lower()
        # Numbered format: 1.\n(a) or 1. (a)
        for m in re.finditer(r'(\d+)\.\s*\(?([a-dA-D])\)?', key_text):
            answer_key[int(m.group(1))] = m.group(2).lower()

    # Remove answer key section
    if ak_match:
        text = text[:ak_match.start()]

    # ---- Remove headers/footers ----
    text = re.sub(r'--- Page \d+ ---', '\n', text)
    text = re.sub(r'\d{2}/\d{2}/\d{2}, \d{2}:\d{2} (AM|PM)', '', text)
    text = re.sub(r'Android App\s*\|\s*iOS App\s*\|\s*PW Website', '', text)
    text = re.sub(r'https://qbg-admin\.penpencil\.co[^\s]*', '', text)
    text = re.sub(r'Nursing_DPP', '', text)
    text = re.sub(r'NORCET\s+\d+\s*(Prelims|Mains|PYQ)?', '', text)
    text = re.sub(r'(Previous Year Papers|PW)\s*\d+', '', text)
    text = re.sub(r'\n\s*Nursing\s*\n\s*\d+', '\n', text)

    # ---- Split into question blocks ----
    # Only match real question starts: digit(s) followed by . or ) at line start,
    # but NOT standalone page numbers (which are just digits on their own line)
    # A real question has text after the number on the same line or next line
    lines = text.split('\n')
    blocks = []
    current_block = None
    current_qnum = None

    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue

        # Check if this line starts a new question
        q_match = re.match(r'^(?:Q|Q\.)?(\d+)(?:[\.\s\)]\s*(.*))?', stripped)
        if q_match:
            # Save previous block
            if current_block is not None:
                blocks.append((current_qnum, current_block))

            current_qnum = int(q_match.group(1))
            q_text_rest = (q_match.group(2) or '').strip()
            current_block = q_text_rest
        else:
            # Continuation of current block
            if current_block is not None:
                current_block += ' ' + stripped

    # Save last block
    if current_block is not None:
        blocks.append((current_qnum, current_block))

    # ---- Process each block ----
    for qnum, block in blocks:
        # Find options: (a), (b), (c), (d) or (A), (B), (C), (D)
        # Split block by option markers
        opt_parts = re.split(r'\n?\s*\(([a-dA-D])\)\s*', block)
        
        if len(opt_parts) < 2:
            continue

        # First part is the question text
        q_text = opt_parts[0].strip()
        q_text = re.sub(r'\s+', ' ', q_text).strip()
        if len(q_text) < 10:
            continue

        # Remaining parts alternate: letter, text, letter, text, ...
        options = []
        for j in range(1, len(opt_parts), 2):
            if j + 1 < len(opt_parts):
                opt_text = opt_parts[j + 1].strip()
                opt_text = re.sub(r'\s+', ' ', opt_text).strip()
                # Remove trailing garbage
                opt_text = re.sub(r'(Android App|iOS App|PW Website|Q\d+|\d+\.\s*)$', '', opt_text).strip()
                if opt_text and len(opt_text) > 1:
                    options.append(opt_text)

        if len(options) != 4:
            continue

        # Get answer from key
        ans_idx = -1
        if qnum in answer_key:
            ans_idx = ord(answer_key[qnum]) - ord('a')

        all_questions.append({
            'id': f"{pdf_name}_q{qnum}",
            'question': q_text,
            'options': options,
            'correctAnswer': ans_idx,
            'explanation': '',
            'subject': 'General Nursing',
            'examTags': ['norcet', 'esic'] if pdf_name in ('3efa6d20-83a2-42b1-8e00-2fced1051107', 'ee93de46-1abd-4603-a26b-411e4d46105a') else ['norcet'],
            'source': pdf_name
        })

# Remove duplicates by question text
seen = set()
unique = []
for q in all_questions:
    key = q['question'].strip().lower()
    if key not in seen:
        seen.add(key)
        unique.append(q)

# Re-index IDs
for i, q in enumerate(unique):
    q['id'] = f'q_{i+1:03d}'

print(f"Total raw questions: {len(all_questions)}")
print(f"Unique questions: {len(unique)}")
print(f"With verified answers: {sum(1 for q in unique if q['correctAnswer'] != -1)}")

src_counts = Counter(q['source'] for q in unique)
for src, cnt in sorted(src_counts.items()):
    print(f"  {src}: {cnt}")

# Write TypeScript
ts_lines = ['import type { MockQuestion } from \'./types\';', '',
            'export const EXTRACTED_PDF_QUESTIONS: MockQuestion[] = [']

for i, q in enumerate(unique):
    comma = ',' if i < len(unique) - 1 else ''
    ts_lines.append('  {')
    ts_lines.append(f"    id: {json.dumps(q['id'])},")
    ts_lines.append(f"    question: {json.dumps(q['question'])},")
    ts_lines.append(f"    options: {json.dumps(q['options'])},")
    ts_lines.append(f"    correctAnswer: {q['correctAnswer']},")
    ts_lines.append(f"    explanation: {json.dumps(q['explanation'])},")
    ts_lines.append(f"    subject: {json.dumps(q['subject'])},")
    ts_lines.append(f"    examTags: {json.dumps(q['examTags'])},")
    ts_lines.append(f"    source: {json.dumps(q['source'])}")
    ts_lines.append(f'  }}{comma}')

ts_lines.append('];')
ts_lines.append('')

with open(output_file, 'w', encoding='utf-8') as f:
    f.write('\n'.join(ts_lines))

print(f'Saved {len(unique)} questions to {output_file}')