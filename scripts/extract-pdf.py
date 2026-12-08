import os
import json
import subprocess
import sys

pdf_dir = os.path.join(os.getcwd(), 'pdfs')
output_dir = os.path.join(os.getcwd(), 'extracted_questions')
os.makedirs(output_dir, exist_ok=True)

pdf_files = [f for f in os.listdir(pdf_dir) if f.endswith('.pdf')]
print(f"Found {len(pdf_files)} PDF files")

for pdf_file in pdf_files:
    full_path = os.path.join(pdf_dir, pdf_file)
    print(f"\nProcessing: {pdf_file}")
    
    try:
        result = subprocess.run(
            ['python', '-m', 'opencode_vision', '--file', full_path, '--format', 'json'],
            capture_output=True,
            text=True,
            timeout=120
        )
        
        if result.returncode == 0:
            try:
                data = json.loads(result.stdout)
                output_file = os.path.join(output_dir, pdf_file.replace('.pdf', '.json'))
                with open(output_file, 'w', encoding='utf-8') as f:
                    json.dump(data, f, indent=2, ensure_ascii=False)
                print(f"  Saved: {output_file}")
                print(f"  Content preview: {str(data)[:500]}")
            except json.JSONDecodeError:
                print(f"  Not valid JSON, raw output: {result.stdout[:500]}")
        else:
            print(f"  Error: {result.stderr[:500]}")
    except Exception as e:
        print(f"  Exception: {e}")

print("\nDone!")