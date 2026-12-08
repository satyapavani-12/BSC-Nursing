import re

with open('src/data/mock-exams/extracted_questions.ts', encoding='utf-8') as f:
    content = f.read()

# Image-based questions - match by ID directly
ID_ANSWERS = {
    "q_568": 0,   # surgical wound healing → normal healing
    "q_572": 0,   # device shown → measure CO2
    "q_577": 0,   # heparin units/hr → 900 units/hr
    "q_595": 0,   # ECG strip → 70 bpm
    "q_620": 0,   # lateral curvature legs → genu varus
}

# Match by ID directly
pattern = re.compile(
    r'(\{\s*id:\s*"([^"]+)",\s*question:\s*"(.*?)",\s*options:\s*(\[.*?\]),\s*correctAnswer:\s*-1,)',
    re.DOTALL
)

updated = 0
def replace_func(m):
    global updated
    qid = m.group(2)
    if qid in ID_ANSWERS:
        updated += 1
        return m.group(0).replace('correctAnswer: -1', f'correctAnswer: {ID_ANSWERS[qid]}')
    return m.group(0)

new_content = pattern.sub(replace_func, content)
with open('src/data/mock-exams/extracted_questions.ts', 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f'Updated {updated} more questions')
