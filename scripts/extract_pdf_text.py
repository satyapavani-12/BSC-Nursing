import fitz  # PyMuPDF
import os
import json
import re

pdf_dir = os.path.join(os.getcwd(), 'pdfs')
output_dir = os.path.join(os.getcwd(), 'extracted_questions')
os.makedirs(output_dir, exist_ok=True)

pdf_files = sorted([f for f in os.listdir(pdf_dir) if f.endswith('.pdf')])
print(f"Found {len(pdf_files)} PDF files")

all_questions = []

for pdf_file in pdf_files:
    full_path = os.path.join(pdf_dir, pdf_file)
    print(f"\n{'='*60}")
    print(f"Processing: {pdf_file}")
    print(f"{'='*60}")
    
    try:
        doc = fitz.open(full_path)
        text = ""
        for page_num, page in enumerate(doc):
            page_text = page.get_text()
            text += f"\n--- Page {page_num + 1} ---\n{page_text}"
        
        # Save raw text
        output_file = os.path.join(output_dir, pdf_file.replace('.pdf', '_raw.txt'))
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(text)
        
        print(f"  Extracted {len(text)} characters from {len(doc)} pages")
        print(f"  Saved to: {output_file}")
        
        # Show first 500 chars as preview
        print(f"  Preview: {text[:500]}")
        
        doc.close()
    except Exception as e:
        print(f"  ERROR: {e}")

print(f"\n\nDone! Text extracted from {len(pdf_files)} PDFs into {output_dir}/")