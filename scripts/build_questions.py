import os
import re
import json

chapters_dir = os.path.join(os.getcwd(), 'src/content/chapters')
extracted_dir = os.path.join(os.getcwd(), 'extracted_questions')
ts_file = os.path.join(os.getcwd(), 'src/data/mock-exams/extracted_questions.ts')

mcq_pattern = re.compile(
    r'<MCQ\s+'
    r'q="([^"]*)"\s+'
    r'options=\{\s*\[([^\]]*)\]\s*\}\s+'
    r'answer=\s*\{(\d+)\}\s+'
    r'explain="([^"]*)"\s*/>',
    re.DOTALL
)

all_questions = []

# Step 1: Extract from PDFs (tagged 'norcet') - KEEP ALL valid questions
print("=== Extracting from PDFs ===")
for txt_file in sorted(os.listdir(extracted_dir)):
    if not txt_file.endswith('_raw.txt'):
        continue

    pdf_name = txt_file.replace('_raw.txt', '')
    full_path = os.path.join(extracted_dir, txt_file)

    try:
        with open(full_path, 'r', encoding='utf-8') as f:
            text = f.read()
    except:
        try:
            with open(full_path, 'r', encoding='latin-1') as f:
                text = f.read()
        except:
            print(f'  SKIP {txt_file}: cannot decode')
            continue

    answer_key = {}
    ak_match = re.search(r'Answer Key\s*\n(.*)', text, re.DOTALL)
    if ak_match:
        key_text = ak_match.group(1)
        for m in re.finditer(r'Q?(\d+)\s*\n\s*\(?([a-dA-D])\)?', key_text):
            answer_key[int(m.group(1))] = m.group(2).lower()
        for m in re.finditer(r'(\d+)\.\s*\(?([a-dA-D])\)?', key_text):
            answer_key[int(m.group(1))] = m.group(2).lower()

    if ak_match:
        text = text[:ak_match.start()]

    text = re.sub(r'--- Page \d+ ---', '\n', text)
    text = re.sub(r'\d{2}/\d{2}/\d{2}, \d{2}:\d{2} (AM|PM)', '', text)
    text = re.sub(r'Android App\s*\|\s*iOS App\s*\|\s*PW Website', '', text)
    text = re.sub(r'https://qbg-admin\.penpencil\.co[^\s]*', '', text)
    text = re.sub(r'Nursing_DPP', '', text)
    text = re.sub(r'NORCET\s+\d+\s*(Prelims|Mains|PYQ)?', '', text)
    text = re.sub(r'(Previous Year Papers|PW)\s*\d+', '', text)
    text = re.sub(r'\n\s*Nursing\s*\n\s*\d+', '\n', text)

    lines = text.split('\n')
    blocks = []
    current_block = None
    current_qnum = None
    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
        q_match = re.match(r'^(?:Q|Q\.)?(\d+)(?:[\.\)\s]\s*(.*))?', stripped)
        if q_match:
            if current_block is not None:
                blocks.append((current_qnum, current_block))
            current_qnum = int(q_match.group(1))
            current_block = (q_match.group(2) or '').strip()
        else:
            if current_block is not None:
                current_block += ' ' + stripped
    if current_block is not None:
        blocks.append((current_qnum, current_block))

    pdf_count = 0
    for qnum, block in blocks:
        opt_parts = re.split(r'\n?\s*\(([a-dA-D])\)\s*', block)
        if len(opt_parts) < 2:
            continue

        q_text = opt_parts[0].strip()
        q_text = re.sub(r'\s+', ' ', q_text).strip()
        if len(q_text) < 10:
            continue

        options = []
        for j in range(1, len(opt_parts), 2):
            if j + 1 < len(opt_parts):
                opt_text = opt_parts[j + 1].strip()
                opt_text = re.sub(r'\s+', ' ', opt_text).strip()
                opt_text = re.sub(r'(Android App|iOS App|PW Website|Q\d+|\d+\.\s*)$', '', opt_text).strip()
                if opt_text and len(opt_text) > 1:
                    options.append(opt_text)

        if len(options) != 4:
            continue

        ans_idx = -1
        if qnum in answer_key:
            ans_idx = ord(answer_key[qnum]) - ord('a')

        all_questions.append({
            'id': f'pdf_{pdf_name}_q{qnum}',
            'question': q_text,
            'options': options,
            'correctAnswer': ans_idx,
            'explanation': '',
            'subject': 'General Nursing',
            'examTags': ['norcet'],
            'source': f'pdf_{pdf_name}'
        })
        pdf_count += 1

    print(f'  {pdf_name}: {pdf_count} questions')

print(f'PDF questions: {len(all_questions)}')

# Step 2: Extract from chapters (tagged with their actual subject)
print("\n=== Extracting from chapters ===")
chapter_count_start = len(all_questions)
for semester_dir in sorted(os.listdir(chapters_dir)):
    semester_path = os.path.join(chapters_dir, semester_dir)
    if not os.path.isdir(semester_path):
        continue

    for subject_dir in sorted(os.listdir(semester_path)):
        subject_path = os.path.join(semester_path, subject_dir)
        if not os.path.isdir(subject_path):
            continue

        for chapter_file in sorted(os.listdir(subject_path)):
            if not chapter_file.endswith('.mdx'):
                continue

            file_path = os.path.join(subject_path, chapter_file)
            with open(file_path, 'r', encoding='utf-8') as f:
                text = f.read()

            matches = list(mcq_pattern.finditer(text))

            for match in matches:
                q_text = match.group(1).strip()
                options_str = match.group(2)
                answer_idx = int(match.group(3))
                explain = match.group(4).strip()

                options = re.findall(r"'([^']*)'", options_str)

                if not options or len(options) != 4:
                    continue

                all_questions.append({
                    'id': f"ch_{semester_dir}_{subject_dir}_{chapter_file.replace('.mdx','')}_{len(all_questions) + 1}",
                    'question': q_text,
                    'options': options,
                    'correctAnswer': answer_idx,
                    'explanation': explain,
                    'subject': subject_dir,
                    'examTags': [subject_dir],
                    'source': f"chapter_{semester_dir}_{subject_dir}_{chapter_file.replace('.mdx','')}"
                })

chapter_count = len(all_questions) - chapter_count_start
print(f'Chapter questions: {chapter_count}')

print(f'Total raw questions: {len(all_questions)}')

# Remove duplicates by question text
seen = set()
unique = []
dupes = 0
for q in all_questions:
    key = q['question'].strip().lower()
    if key not in seen:
        seen.add(key)
        unique.append(q)
    else:
        dupes += 1

print(f'Unique questions: {len(unique)}')
print(f'Duplicates removed: {dupes}')

# Count by source for reporting
pdf_count = sum(1 for q in unique if q['source'].startswith('pdf_'))
chapter_count = sum(1 for q in unique if q['source'].startswith('chapter_'))
print(f'  From PDFs: {pdf_count}')
print(f'  From chapters: {chapter_count}')
print(f'  All tagged norcet: {sum(1 for q in unique if q["examTags"] == ["norcet"])}')
print(f'  All verified answers: {sum(1 for q in unique if q["correctAnswer"] != -1)}')

# Build TypeScript content - clean single pass
ts_lines = []
ts_lines.append("import type { MockQuestion } from './types';")
ts_lines.append('')
ts_lines.append('export const EXTRACTED_PDF_QUESTIONS: MockQuestion[] = [')

for i, q in enumerate(unique):
    comma = ',' if i < len(unique) - 1 else ''
    ts_lines.append(f'''  {{
    id: "{q['id']}",
    question: {json.dumps(q['question'])},
    options: {json.dumps(q['options'])},
    correctAnswer: {q['correctAnswer']},
    explanation: {json.dumps(q['explanation'])},
    subject: {json.dumps(q['subject'])},
    examTags: {json.dumps(q['examTags'])},
    source: {json.dumps(q['source'])}
  }}{comma}''')

ts_lines.append('];')
ts_lines.append('')

ts_text = '\n'.join(ts_lines)

with open(ts_file, 'w', encoding='utf-8') as f:
    f.write(ts_text)

print(f'\nWrote {len(unique)} questions to extracted_questions.ts')