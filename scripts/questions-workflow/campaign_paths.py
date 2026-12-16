"""Caminhos locais da campanha de questões de 30/10/2026."""
import os
from pathlib import Path

PROJECT_DIRECTORY = Path(__file__).resolve().parents[2]


def campaign_pdf_path(filename: str) -> Path:
    configured_directory = os.environ.get("QUESTIONS_CAMPAIGN_PDF_DIR")
    pdf_directory = (
        Path(configured_directory).expanduser()
        if configured_directory
        else PROJECT_DIRECTORY.parent / "questoes" / "novas_pdf_30-10"
    )
    return pdf_directory / filename
