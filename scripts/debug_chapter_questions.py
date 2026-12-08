import os
import re
import json

chapters_dir = os.path.join(os.getcwd(), 'src/content/chapters')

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
            if matches:
                print(f'{semester_dir}/{subject_dir}/{chapter_file}: {len(matches)} questions')
            
            for match in matches:
                q_text = match.group(1).strip()
                options_str = match.group(2)
                answer_idx = int(match.group(3))
                explain = match.group(4).strip()
                
                options = re.findall(r'"([^"]*)"', options_str)
                
                if not options or len(options) != 4:
                    print(f'  SKIP: bad options: {options}')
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

print(f'\nFound {question_count} total questions')
print(f'Unique: {len(set(q["question"].strip().lower() for q in all_questions))}')