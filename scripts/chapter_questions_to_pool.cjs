import os
import re
import json

chapters_dir = os.path.join(os.getcwd(), 'src/content/chapters')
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
question_count = 0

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

                question_count += 1
                all_questions.append({
                    'id': f"ch_{semester_dir}_{subject_dir}_{chapter_file.replace('.mdx','')}_{question_count}",
                    'question': q_text,
                    'options': options,
                    'correctAnswer': answer_idx,
                    'explanation': explain,
                    'subject': subject_dir,
                    'examTags': ['norcet'],
                    'source': f"chapter_{semester_dir}_{subject_dir}_{chapter_file.replace('.mdx','')}"
                })

print(f'Found {question_count} chapter questions')

seen = set()
unique = []
for q in all_questions:
    key = q['question'].strip().lower()
    if key not in seen:
        seen.add(key)
        unique.append(q)

print(f'Unique chapter questions: {len(unique)}')

# Read existing extracted_questions.ts
with open(ts_file, 'r', encoding='utf-8') as f:
    existing_content = f.read()

# Find the start of the array (after "export const EXTRACTED_PDF_QUESTIONS: MockQuestion[] = [")
start_idx = existing_content.find('export const EXTRACTED_PDF_QUESTIONS: MockQuestion[] = [')
if last_bracket_idx == -1:
    print("ERROR: Could not find array start")
else:
    # Keep everything up to and including the opening [
    header = existing_content[:last_bracket_idx + len('export const EXTRACTED_PDF_QUESTIONS: MockQuestion[] = [')]
    
    # Build TS entries
    ts_entries = []
    for q in unique:
        ts_entries.append(f'''  {{
    id: "{q['id']}",
    question: {json.dumps(q['question'])},
    options: {json.dumps(q['options'])},
    correctAnswer: {q['correctAnswer']},
    explanation: {json.dumps(q['explanation'])},
    subject: {json.dumps(q['subject'])},
    examTags: {json.dumps(q['examTags'])},
    source: {json.dumps(q['source'])}
  }},''')

    ts_text = '\n'.join(ts_entries)
    
    new_content = header + ts_text + '\n  ];\n'
    
    with open(ts_file, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f'Wrote {len(unique)} questions to extracted_questions.ts')