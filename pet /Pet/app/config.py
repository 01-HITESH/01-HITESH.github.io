import os, sys
from pathlib import Path
from dotenv import load_dotenv

FROZEN = getattr(sys, "frozen", False)
ROOT = Path(__file__).resolve().parent.parent
BUNDLE = Path(getattr(sys, "_MEIPASS", ROOT))              # bundled assets
HOME = Path(sys.executable).parent if FROZEN else ROOT     # .env lives beside the app
load_dotenv(HOME / ".env")

API_KEY = os.getenv("GEMINI_API_KEY", "")
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
HOTKEY = "<ctrl>+<shift>+<space>"
WEBSITE = "https://01-hitesh.github.io/qr-site/"
TONES = ["Academic", "Corporate", "Gen Z", "Local Slang"]
