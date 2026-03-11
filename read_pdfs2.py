import pypdf

def read_pdf(file_path):
    text = ""
    try:
        reader = pypdf.PdfReader(file_path)
        for i, page in enumerate(reader.pages):
            text += f"--- Page {i+1} ---\n"
            text += page.extract_text() + "\n"
    except Exception as e:
        text += f"Error reading {file_path}: {e}\n"
    return text

with open('output_utf8.txt', 'w', encoding='utf-8') as f:
    f.write("=== 2.pdf ===\n")
    f.write(read_pdf(r"c:\Users\Gaming\Desktop\web-lab\web-lab\2.pdf"))
    f.write("\n=== lab3 (1).pdf ===\n")
    f.write(read_pdf(r"c:\Users\Gaming\Desktop\web-lab\web-lab\lab3 (1).pdf"))
