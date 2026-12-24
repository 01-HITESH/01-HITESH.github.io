# Linkblock Pet
A desktop pet that rewrites your text (Gemini) and makes QR codes. Companion to the Linkblock website.

## How the parts talk
pynput thread -> `hotkey` signal -> Controller (UI thread) -> text_io copies the selection ->
Bubble opens -> Task on QThreadPool calls ai_engine -> signal back to the UI thread -> Bubble shows it.

## Run (Windows, Python 3.10+)
    python -m venv .venv
    .venv\Scripts\activate
    pip install -r requirements.txt
    copy .env.example .env      (then put your key from Google AI Studio in .env)
    python main.py

Highlight text anywhere and press Ctrl+Shift+Space. Click the pet to type instead.

## Build the .exe
    pip install pyinstaller
    pyinstaller --noconfirm --clean --onefile --windowed --name LinkblockPet --add-data "assets;assets" --collect-all google.genai --hidden-import pynput.keyboard._win32 main.py

Copy your `.env` next to `dist\LinkblockPet.exe`. It is deliberately not bundled: anyone could extract
your API key from the exe. When sharing, send the exe without your `.env`.
On macOS build on a Mac, use `assets:assets`, drop the hidden import and allow Accessibility access.

## Notes
- Highlighted text is sent to Google when you use the hotkey. Don't use it on passwords or private data.
- Only text is restored to the clipboard; a copied image or file will be lost.
- Apps running as administrator ignore the hotkey's copy and paste.
