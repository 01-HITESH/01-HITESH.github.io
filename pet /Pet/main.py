import sys
from PyQt6.QtWidgets import QApplication
from app.controller import Controller

if __name__ == "__main__":
    app = QApplication(sys.argv)
    app.setQuitOnLastWindowClosed(False)
    controller = Controller(app)
    sys.exit(app.exec())
