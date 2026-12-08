import re

with open('src/data/mock-exams/extracted_questions.ts', 'r', encoding='utf-8') as f:
    c = f.read()

# Count total questions
ans = re.findall(r'correctAnswer:\s*(-?\d+)', c)
if ans:
    ans = [int(x) for x in ans]
    print(f'Total questions: {len(ans)}')
    print(f'Verified: {sum(1 for x in ans if x != -1)}')
    print(f'Unverified: {ans.count(-1)}')

# Check the last few lines
lines = c.split('\n')
print(f'Total lines: {len(lines)}')
for i in range(max(0, len(lines)-5), len(lines)):
    print(f'{i+1}: {JSON.stringify(lines[i])}')