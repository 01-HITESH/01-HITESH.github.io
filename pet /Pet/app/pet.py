import math, random
from PyQt6.QtCore import Qt, QTimer, QPoint, QPointF, QRectF, pyqtSignal
from PyQt6.QtGui import QPainter, QColor, QPixmap, QCursor, QGuiApplication
from PyQt6.QtWidgets import QWidget, QMenu
from . import config

LOOKS = {"panda": ("#f5f4ef", "#2b2825", "#ffffff"),
         "penguin": ("#263052", "#1a2140", "#f6f3ea"),
         "bear": ("#8a5a32", "#6b4223", "#d8b184")}

class Pet(QWidget):
    summon = pyqtSignal()
    tone_picked = pyqtSignal(str)
    qr_wanted = pyqtSignal()
    website_wanted = pyqtSignal()
    quit_wanted = pyqtSignal()

    def __init__(self):
        super().__init__()
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
        self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)   # empty pixels click through on Windows
        self.resize(130, 140)
        self.kind, self.tone, self.thinking, self.busy = "panda", "Corporate", False, False
        self.tick, self.direction, self.pause, self.press = 0, 1, 0, None
        area = QGuiApplication.primaryScreen().availableGeometry()
        self.move(area.center().x(), area.bottom() - self.height())
        self.timer = QTimer(self, timeout=self.step)
        self.timer.start(40)

    def step(self):
        self.tick += 1
        if not (self.thinking or self.busy or self.press):
            area = (self.screen() or QGuiApplication.primaryScreen()).availableGeometry()
            floor = area.bottom() - self.height() + 1
            y = min(floor, self.y() + 12)                  # fall back to the taskbar after a drag
            x = self.x()
            if y == floor:
                if self.pause:
                    self.pause -= 1
                elif random.random() < 0.01:
                    self.pause, self.direction = random.randint(30, 100), random.choice((-1, 1))
                else:
                    x += 2 * self.direction
                    if x <= area.left() or x >= area.right() - self.width():
                        self.direction *= -1
            self.move(max(area.left(), min(x, area.right() - self.width())), y)
        self.update()

    def paintEvent(self, _):
        p = QPainter(self)
        p.setRenderHint(QPainter.RenderHint.Antialiasing)
        sprite = QPixmap(str(config.BUNDLE / "assets" / f"{self.kind}.png"))
        if not sprite.isNull():
            p.drawPixmap(self.rect(), sprite)
        else:
            fur, dark, belly = LOOKS[self.kind]
            bob = math.sin(self.tick / 5) * 3
            def oval(x, y, rx, ry, color):
                p.setBrush(QColor(color))
                p.drawEllipse(QPointF(x, y), rx, ry)
            p.setPen(Qt.PenStyle.NoPen)
            oval(65, 134, 36, 5, "#40000000")
            step = math.sin(self.tick / 3) * 4 if not (self.pause or self.thinking) else 0
            feet = "#f7a128" if self.kind == "penguin" else dark
            oval(46, 126 - step, 15, 9, feet); oval(84, 126 + step, 15, 9, feet)
            oval(65, 100 + bob, 34, 30, fur); oval(65, 106 + bob, 21, 21, belly)
            oval(33, 102 + bob, 9, 19, dark); oval(97, 102 + bob, 9, 19, dark)
            if self.kind != "penguin":
                oval(34, 28 + bob, 14, 14, dark); oval(96, 28 + bob, 14, 14, dark)
            oval(65, 58 + bob, 42, 37, fur)
            for x in (48, 82):
                if self.kind == "panda":
                    oval(x, 58 + bob, 14, 16, dark)
                oval(x, 56 + bob, 10, 11, "#ffffff"); oval(x, 57 + bob, 7, 8, "#2a160b"); oval(x + 3, 53 + bob, 2.5, 2.5, "#ffffff")
                oval(x + (-9 if x < 65 else 9), 74 + bob, 7, 4, "#70ff7a8a")
            if self.kind == "penguin":
                oval(65, 74 + bob, 11, 7, "#f7a128")
            else:
                oval(65, 77 + bob, 17, 12, belly); oval(65, 72 + bob, 6, 4, "#2a1512")
        if self.thinking:
            p.setPen(Qt.PenStyle.NoPen)
            for i in range(3):
                p.setBrush(QColor("#7c5cff"))
                p.drawEllipse(QRectF(46 + i * 15, 6 - abs(math.sin(self.tick / 4 + i)) * 5 + 4, 9, 9))

    def mousePressEvent(self, e):
        if e.button() == Qt.MouseButton.LeftButton:
            self.press = (e.globalPosition().toPoint(), self.pos())

    def mouseMoveEvent(self, e):
        if self.press:
            self.move(self.press[1] + e.globalPosition().toPoint() - self.press[0])

    def mouseReleaseEvent(self, e):
        if self.press:
            moved = (e.globalPosition().toPoint() - self.press[0]).manhattanLength()
            self.press = None
            if moved < 5:
                self.summon.emit()

    def contextMenuEvent(self, e):
        menu = QMenu(self)
        menu.addAction("Summon Assistant", self.summon.emit)
        tones = menu.addMenu("Change Tone")
        for tone in config.TONES:
            action = tones.addAction(tone, lambda t=tone: self.tone_picked.emit(t))
            action.setCheckable(True)
            action.setChecked(tone == self.tone)
        animals = menu.addMenu("Change Pet")
        for kind in LOOKS:
            animals.addAction(kind.title(), lambda k=kind: setattr(self, "kind", k))
        menu.addAction("Make QR code", self.qr_wanted.emit)
        menu.addAction("Open Linkblock website", self.website_wanted.emit)
        menu.addSeparator()
        menu.addAction("Exit", self.quit_wanted.emit)
        self.busy = True
        menu.exec(e.globalPos())
        self.busy = False
