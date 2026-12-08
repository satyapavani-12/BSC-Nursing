import os
import re
import json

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

    print(f"\n{'='*70}")
    print(f"Processing: {txt_file}")
    print(f"{'='*70}")

    text_lower = text.lower()
    exam_tags = []
    if 'norcet' in text_lower:
        exam_tags.append('norcet')
    if 'esic' in text_lower or 'employees state insurance' in text_lower:
        exam_tags.append('esic')
    if 'rrb' in text_lower or 'railway' in text_lower:
        exam_tags.append('rrb')
    if not exam_tags:
        exam_tags = ['general']

    print(f"  Detected exam tags: {exam_tags}")

    lines = text.split('\n')

    current_question = None
    current_options = []

    for line in lines:
        line = line.strip()
        if not line:
            continue

        question_match = re.match(r'^(?:Q|Q\.)?(\d+)[\.\s\)]', line)

        if question_match:
            if current_question and current_options:
                all_questions.append({
                    'id': f"{pdf_name}_q{current_question['num']}",
                    'q': current_question['text'],
                    'options': current_options[:4],
                    'marks': 1,
                    'type': 'mcq',
                    'type_label': 'MCQ',
                    'subject': 'General Nursing',
                    'exam_tags': exam_tags,
                    'source': pdf_name.replace('.pdf', '')
                })

            num = question_match.group(1)
            q_text = line[question_match.end():].strip()
            current_question = {'num': num, 'text': q_text}
            current_options = []

        elif line.startswith('(') and line[1] in 'abcdABCD' and ')' in line[:4]:
            opt_match = re.match(r'^\(([abcdABCD])\)[\s\.\)]*(.*)', line)
            if opt_match:
                current_options.append(opt_match.group(2).strip())
        elif line.startswith(('a)', 'b)', 'c)', 'd)', 'A)', 'B)', 'C)', 'D)')):
            opt_match = re.match(r'^([abcdABCD])\)[\s\.\)]*(.*)', line)
            if opt_match:
                current_options.append(opt_match.group(2).strip())
        elif current_question and not line.startswith('---') and not line.isdigit():
            current_question['text'] += ' ' + line

    if current_question and current_options:
        all_questions.append({
            'id': f"{pdf_name}_q{current_question['num']}",
            'q': current_question['text'],
            'options': current_options[:4],
            'marks': 1,
            'type': 'mcq',
            'type_label': 'MCQ',
            'subject': 'General Nursing',
            'exam_tags': exam_tags,
            'source': pdf_name.replace('.pdf', '')
        })

    print(f"  Extracted {len(all_questions)} total questions so far")

seen = set()
unique_questions = []
for q in all_questions:
    key = q['q'].strip().lower()
    if key not in seen:
        seen.add(key)
        unique_questions.append(q)

print(f"\n{'='*70}")
print(f"Total raw questions: {len(all_questions)}")
print(f"Unique questions: {len(unique_questions)}")
print(f"{'='*70}")

with open(output_file, 'w', encoding='utf-8') as f:
    f.write("import type { PyqQuestion } from './types';\n\n")
    f.write("export const PYQ_QUESTIONS: PyqQuestion[] = [\n")
    for i, q in enumerate(unique_questions):
        f.write("  {\n")
        f.write(f"    q: {json.dumps(q['q'], ensure_ascii=False)},\n")
        f.write(f"    marks: {q['marks']},\n")
        f.write(f"    type: 'mcq',\n")
        f.write(f"    subject: {json.dumps(q['subject'], ensure_ascii=False)},\n")
        f.write(f"    examTags: {json.dumps(q['exam_tags'], ensure_ascii=False)},\n")
        f.write(f"    source: {json.dumps(q['source'], ensure_ascii=False)},\n")
        f.write(f"    options: {json.dumps(q['options'], ensure_ascii=False)},\n")
        f.write(f"    correctAnswer: 0,\n")
        f.write("  },\n")
    f.write("];\n")

print(f"\nSaved {len(unique_questions)} questions to {output_file}")