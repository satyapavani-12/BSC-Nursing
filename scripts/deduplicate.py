import re

with open('src/data/mock-exams/extracted_questions.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Pattern to match each question object
pattern = re.compile(
    r'\{\s*id:\s*"([^"]+)",\s*question:\s*"((?:[^"\\]|\\.)*)",\s*options:\s*(\[[\s\S]*?\]),\s*correctAnswer:\s*(-?\d+),\s*explanation:\s*"((?:[^"\\]|\\.)*)",\s*subject:\s*"([^"]*)",\s*examTags:\s*(\[.*?\]),\s*source:\s*"([^"]*)"\s*\},?',
    re.DOTALL
)

matches = list(pattern.finditer(content))
print(f'Found {len(matches)} question entries')

# Track unique questions by their question text
seen_questions = {}
entries_to_remove = []

for m in matches:
    qid = m.group(1)
    q_text = m.group(2).strip().lower()
    
    if q_text in seen_questions:
        entries_to_remove.append(qid)
    else:
        seen_questions[q_text] = qid

print(f'Duplicate questions found: {len(entries_to_remove)}')
for qid in entries_to_remove[:20]:
    print(f'  {qid}')

# Remove duplicates
for qid in entries_to_remove:
    pattern2 = re.compile(
        r'\{\s*id:\s*"' + re.escape(qid) + r'",\s*question:\s*"((?:[^"\\]|\\.)*)",\s*options:\s*(\[[\s\S]*?\]),\s*correctAnswer:\s*(-?\d+),\s*explanation:\s*"((?:[^"\\]|\\.)*)",\s*subject:\s*"([^"]*)",\s*examTags:\s*(\[.*?\]),\s*source:\s*"([^"]*)"\s*\},?\n?',
        re.DOTALL
    )
    content = pattern2.sub('', content)

# Clean up any double commas before ];
content = re.sub(r',\s*\n\s*\]', '\n];', content)

with open('src/data/mock-exams/extracted_questions.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print(f'Updated file. Total questions remaining: {len(matches) - len(entries_to_remove)}')