import re

with open('src/data/mock-exams/extracted_questions.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Count total questions
ans = re.findall(r'correctAnswer:\s*(-?\d+)', content)
ans = [int(x) for x in ans]
print(f'Total questions: {len(ans)}')
print(f'Verified: {sum(1 for x in ans if x != -1)}')
print(f'Unverified: {ans.count(-1)}')

# Check for duplicate question texts
q_pattern = re.compile(r'question:\s*"((?:[^"\\]|\\.)*)"')
questions = re.findall(q_pattern, content)
seen = {}
dupes = []
for q in questions:
    key = q.strip().lower()
    if key in seen:
        dupes.append(key)
    else:
        seen[key] = True

print(f'Unique questions: {len(seen)}')
print(f'Duplicate questions: {len(dupes)}')
if dupes:
    print('First 10 duplicates:')
    for d in dupes[:10]:
        print(f'  {d[:60]}')