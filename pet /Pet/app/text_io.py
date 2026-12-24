import ctypes, sys, time
import pyperclip

def _combo(letter):
    from pynput.keyboard import Controller, Key
    kb = Controller()
    for key in (Key.shift, Key.space, Key.ctrl, Key.alt):
        kb.release(key)
    mod = Key.cmd if sys.platform == "darwin" else Key.ctrl
    with kb.pressed(mod):
        kb.press(letter)
        kb.release(letter)

def active_window():
    return ctypes.windll.user32.GetForegroundWindow() if sys.platform == "win32" else None

def copy_selection() -> str:
    old = pyperclip.paste()
    marker = f"__linkblock_{time.time()}__"
    pyperclip.copy(marker)
    _combo("c")
    text = marker
    for _ in range(20):
        time.sleep(0.03)
        text = pyperclip.paste()
        if text != marker:
            break
    pyperclip.copy(old)
    return "" if text == marker else text.strip()

def replace_selection(window, new_text) -> bool:
    if window:
        ctypes.windll.user32.SetForegroundWindow(window)
        time.sleep(0.2)
        if active_window() != window:
            return False
    old = pyperclip.paste()
    pyperclip.copy(new_text)
    _combo("v")
    time.sleep(0.4)
    pyperclip.copy(old)
    return True
