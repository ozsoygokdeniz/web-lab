import sys
import subprocess

try:
    import pypdf
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pypdf"])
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

print("=== 2.pdf ===")
print(read_pdf(r"c:\Users\Gaming\Desktop\web-lab\web-lab\2.pdf"))

print("=== lab3 (1).pdf ===")
print(read_pdf(r"c:\Users\Gaming\Desktop\web-lab\web-lab\lab3 (1).pdf"))
