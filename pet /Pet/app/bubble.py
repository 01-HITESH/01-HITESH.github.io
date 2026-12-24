import io
import qrcode
from PyQt6.QtCore import Qt, pyqtSignal
from PyQt6.QtGui import QPixmap, QGuiApplication
from PyQt6.QtWidgets import (QWidget, QFrame, QVBoxLayout, QHBoxLayout, QLabel, QComboBox,
                             QPushButton, QPlainTextEdit, QFileDialog)
from . import config

STYLE = """
QFrame#card{background:#fffdf7;border:2px solid #4b3a8f;border-radius:18px}
QLabel,QPlainTextEdit,QComboBox{color:#1b1646;font-size:13px}
QPlainTextEdit,QComboBox{background:#ffffff;border:1px solid #c9c2ea;border-radius:8px;padding:4px}
QPushButton{background:#4b3a8f;color:white;border:0;border-radius:12px;padding:7px 12px}
QPushButton:hover{background:#6a53c4}
QPushButton:disabled{background:#b8b2d6}
"""

class Bubble(QWidget):
    rewrite = pyqtSignal(str, str)
    replace = pyqtSignal(str)
    closed = pyqtSignal()

    def __init__(self):
        super().__init__()
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
        self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)
        self.setStyleSheet(STYLE)
        self.setFixedWidth(380)
        card = QFrame(objectName="card")
        QVBoxLayout(self).addWidget(card)
        box = QVBoxLayout(card)
        self.source = QPlainTextEdit(placeholderText="Type or paste your text or link")
        self.source.setFixedHeight(64)
        self.tone = QComboBox()
        self.tone.addItems(config.TONES)
        self.result = QPlainTextEdit(placeholderText="The rewrite appears here (you can edit it)")
        self.result.setFixedHeight(84)
        self.words, self.note, self.qr = QLabel(), QLabel(), QLabel()
        for label in (self.words, self.note):
            label.setWordWrap(True)
            label.setTextFormat(Qt.TextFormat.PlainText)
        self.qr.setAlignment(Qt.AlignmentFlag.AlignCenter)
        top, buttons = QHBoxLayout(), QHBoxLayout()
        top.addWidget(self.tone)
        top.addWidget(self._button("Rewrite", self.ask))
        self.replace_button = self._button("Replace Text", lambda: self.replace.emit(self.result.toPlainText()))
        for button in (self.replace_button, self._button("QR code", self.make_qr), self._button("Close", self.dismiss)):
            buttons.addWidget(button)
        self.save = self._button("Save QR", self.save_qr)
        box.addWidget(self.source)
        box.addLayout(top)
        for widget in (self.result, self.words, self.note, self.qr, self.save):
            box.addWidget(widget)
        box.addLayout(buttons)
        self.tone.textActivated.connect(lambda _: self.ask())

    def _button(self, text, slot):
        button = QPushButton(text)
        button.clicked.connect(slot)
        return button

    def open_with(self, text, tone, can_replace):
        self.source.setPlainText(text)
        self.tone.setCurrentText(tone)
        self.can_replace = can_replace
        self.clear()

    def clear(self):
        self.result.clear(); self.words.clear(); self.note.clear(); self.qr.clear()
        self.qr.hide(); self.save.hide()
        self.replace_button.setEnabled(False)

    def ask(self):
        text = self.source.toPlainText().strip()
        if text:
            self.clear()
            self.note.setText("Professor is thinking…")
            self.rewrite.emit(text, self.tone.currentText())

    def show_result(self, data):
        self.result.setPlainText(data["rewritten_sentence"])
        self.words.setText("Try: " + ", ".join(data["word_suggestions"]))
        self.note.setText("🎓 " + data["professor_note"])
        self.replace_button.setEnabled(self.can_replace)
        self.adjustSize()

    def show_message(self, message):
        self.note.setText(message)
        self.adjustSize()

    def make_qr(self):
        text = self.source.toPlainText().strip()
        if not text:
            return self.show_message("Paste a link first.")
        try:
            buffer = io.BytesIO()
            qrcode.make(text).save(buffer, format="PNG")
        except Exception:
            return self.show_message("That is too long for one QR code.")
        self.image = QPixmap()
        self.image.loadFromData(buffer.getvalue())
        self.qr.setPixmap(self.image.scaled(200, 200))
        self.qr.show(); self.save.show()
        self.adjustSize()

    def save_qr(self):
        path, _ = QFileDialog.getSaveFileName(self, "Save QR code", "qr-code.png", "PNG (*.png)")
        if path:
            self.image.save(path)

    def show_near(self, point):
        self.show()
        self.adjustSize()
        screen = QGuiApplication.screenAt(point) or QGuiApplication.primaryScreen()
        area = screen.availableGeometry()
        x = max(area.left(), min(point.x(), area.right() - self.width()))
        y = max(area.top(), min(point.y() - self.height(), area.bottom() - self.height()))
        self.move(x, y)
        self.raise_()

    def dismiss(self):
        self.hide()
        self.closed.emit()
