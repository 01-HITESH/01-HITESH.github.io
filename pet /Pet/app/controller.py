import webbrowser
from PyQt6.QtCore import QObject, QThreadPool, QTimer, QPoint, pyqtSignal
from PyQt6.QtGui import QCursor
from . import ai_engine, config, text_io
from .bubble import Bubble
from .pet import Pet
from .worker import Task

class Controller(QObject):
    hotkey = pyqtSignal()          # carries the pynput thread's event onto the UI thread

    def __init__(self, app, listen=True):
        super().__init__()
        self.pet, self.bubble = Pet(), Bubble()
        self.window, self.ticket, self.tasks = None, 0, {}
        self.pet.summon.connect(self.summon)
        self.pet.tone_picked.connect(lambda t: setattr(self.pet, "tone", t))
        self.pet.qr_wanted.connect(self.summon)
        self.pet.website_wanted.connect(lambda: webbrowser.open(config.WEBSITE))
        self.pet.quit_wanted.connect(app.quit)
        self.bubble.rewrite.connect(self.rewrite)
        self.bubble.replace.connect(self.replace)
        self.bubble.closed.connect(self.release_pet)
        self.hotkey.connect(self.capture)
        self.pet.show()
        if listen:
            from pynput import keyboard
            self.listener = keyboard.GlobalHotKeys({config.HOTKEY: self.hotkey.emit})
            self.listener.start()

    def capture(self):
        self.window = text_io.active_window()
        QTimer.singleShot(250, self._captured)     # let the hotkey be released

    def _captured(self):
        text = text_io.copy_selection()
        cursor = QCursor.pos()
        self.pet.busy = True
        self.pet.move(cursor + QPoint(20, 10))
        self.bubble.open_with(text, self.pet.tone, can_replace=bool(text))
        self.bubble.show_near(self.pet.pos() + QPoint(self.pet.width(), self.pet.height()))
        if text:
            self.bubble.ask()
        else:
            self.bubble.show_message("I found no highlighted text. Type or paste it above.")

    def summon(self):
        self.window, self.pet.busy = None, True
        self.bubble.open_with("", self.pet.tone, can_replace=False)
        self.bubble.show_near(self.pet.pos() + QPoint(self.pet.width(), self.pet.height()))

    def rewrite(self, text, tone):
        self.ticket += 1
        self.pet.tone, self.pet.thinking = tone, True
        task = Task(self.ticket, ai_engine.analyze_and_rewrite, text, tone)
        task.signals.done.connect(self.done)
        task.signals.failed.connect(self.failed)
        self.tasks[self.ticket] = task
        QThreadPool.globalInstance().start(task)

    def done(self, ticket, data):
        self.tasks.pop(ticket, None)
        if ticket == self.ticket:                 # ignore answers to older requests
            self.pet.thinking = False
            self.bubble.show_result(data)

    def failed(self, ticket, message):
        self.tasks.pop(ticket, None)
        if ticket == self.ticket:
            self.pet.thinking = False
            self.bubble.show_message(message)

    def replace(self, text):
        self.bubble.hide()
        if text_io.replace_selection(self.window, text):
            self.release_pet()
        else:
            self.bubble.show()
            self.bubble.show_message("I couldn't return to your window. Copy the text instead.")

    def release_pet(self):
        self.ticket += 1
        self.pet.busy = self.pet.thinking = False
