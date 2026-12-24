from PyQt6.QtCore import QObject, QRunnable, pyqtSignal

class Signals(QObject):
    done = pyqtSignal(int, dict)
    failed = pyqtSignal(int, str)

class Task(QRunnable):
    """Runs a slow call off the UI thread and reports back through signals."""
    def __init__(self, ticket, fn, *args):
        super().__init__()
        self.ticket, self.fn, self.args, self.signals = ticket, fn, args, Signals()

    def run(self):
        try:
            self.signals.done.emit(self.ticket, self.fn(*self.args))
        except Exception as error:
            self.signals.failed.emit(self.ticket, str(error))
