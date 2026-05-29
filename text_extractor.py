from pathlib import Path
import fitz  # PyMuPDF
from docx import Document


def extract_text_from_pdf(file_path: Path) -> str:
    text = ""

    pdf_document = fitz.open(file_path)

    for page in pdf_document:
        text += page.get_text()

    pdf_document.close()
    return text


def extract_text_from_docx(file_path: Path) -> str:
    document = Document(file_path)
    text = ""

    for paragraph in document.paragraphs:
        text += paragraph.text + "\n"

    return text


def extract_text_from_txt(file_path: Path) -> str:
    with open(file_path, "r", encoding="utf-8", errors="ignore") as file:
        return file.read()


def extract_text_from_file(file_path: Path) -> str:
    file_extension = file_path.suffix.lower()

    if file_extension == ".pdf":
        return extract_text_from_pdf(file_path)

    elif file_extension == ".docx":
        return extract_text_from_docx(file_path)

    elif file_extension == ".txt":
        return extract_text_from_txt(file_path)

    else:
        raise ValueError("Unsupported file type")