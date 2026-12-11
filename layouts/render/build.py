"""Draws the layouts in layouts/, layouts-windows-ko-kr/, layouts-hhkb-us-mac-rev2/ and layouts-ikarosu/: one layout.html per layout, with every
key showing three legends.

    python3 -B layouts/render/build.py            # writes <directory>/<name>/layout.html
    sh layouts/render/render.sh                   # and layout-light.png / layout-dark.png (Chrome)

Each key shows its US QWERTY cap (top left), what it types in Korean (bottom left, Shift above) and
in Japanese Kana (bottom right, Shift above). The Korean is JIS Korean's Mode A for the macOS
layouts and the Microsoft IME's dubeolsik for the Windows ones. Both come from the key code the key
sends, so a remapped key shows what it types, not what's printed on it.
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
LAYOUTS = os.path.dirname(HERE)

# What each JIS key position types. Mode A is JIS Korean's original layout (spec §3); Kana is the
# JIS kana layout. (base, shift); None where the key has nothing of its own.
MODE_A = {
    "Digit1": ("ㅃ", "1"), "Digit2": ("ㅉ", "2"), "Digit3": ("ㄸ", "3"), "Digit4": ("ㄲ", "4"),
    "Digit5": ("ㅆ", "5"), "Digit6": ("ㅟ", "6"), "Digit7": ("ㅝ", "7"), "Digit8": ("ㅚ", "8"),
    "Digit9": ("ㅢ", "9"), "Digit0": ("ㅘ", "0"), "Minus": ("!", "?"), "Equal": ("(", ")"),
    "IntlYen": ("—", "^"),
    "KeyQ": ("ㅂ", "ㅃ"), "KeyW": ("ㅈ", "ㅉ"), "KeyE": ("ㄷ", "ㄸ"), "KeyR": ("ㄱ", "ㄲ"),
    "KeyT": ("ㅅ", "ㅆ"), "KeyY": ("ㅛ", None), "KeyU": ("ㅕ", None), "KeyI": ("ㅑ", None),
    "KeyO": ("ㅐ", "ㅒ"), "KeyP": ("ㅔ", "ㅖ"), "BracketLeft": ("'", '"'), "BracketRight": ("[", "「"),
    "KeyA": ("ㅁ", None), "KeyS": ("ㄴ", None), "KeyD": ("ㅇ", None), "KeyF": ("ㄹ", None),
    "KeyG": ("ㅎ", None), "KeyH": ("ㅗ", None), "KeyJ": ("ㅓ", None), "KeyK": ("ㅏ", None),
    "KeyL": ("ㅣ", None), "Semicolon": ("~", "-"), "Quote": (":", ";"), "Backslash": ("]", "」"),
    "KeyZ": ("ㅋ", "반각"), "KeyX": ("ㅌ", None), "KeyC": ("ㅊ", None), "KeyV": ("ㅍ", None),
    "KeyB": ("ㅠ", None), "KeyN": ("ㅜ", None), "KeyM": ("ㅡ", None), "Comma": (",", None),
    "Period": (".", None), "Slash": ("·", None), "IntlRo": ("\\", "_"),
}
KANA = {
    "Digit1": ("ぬ", None), "Digit2": ("ふ", None), "Digit3": ("あ", "ぁ"), "Digit4": ("う", "ぅ"),
    "Digit5": ("え", "ぇ"), "Digit6": ("お", "ぉ"), "Digit7": ("や", "ゃ"), "Digit8": ("ゆ", "ゅ"),
    "Digit9": ("よ", "ょ"), "Digit0": ("わ", "を"), "Minus": ("ほ", None), "Equal": ("へ", None),
    "IntlYen": ("ー", None),
    "KeyQ": ("た", None), "KeyW": ("て", None), "KeyE": ("い", "ぃ"), "KeyR": ("す", None),
    "KeyT": ("か", None), "KeyY": ("ん", None), "KeyU": ("な", None), "KeyI": ("に", None),
    "KeyO": ("ら", None), "KeyP": ("せ", None), "BracketLeft": ("゛", None), "BracketRight": ("゜", "「"),
    "KeyA": ("ち", None), "KeyS": ("と", None), "KeyD": ("し", None), "KeyF": ("は", None),
    "KeyG": ("き", None), "KeyH": ("く", None), "KeyJ": ("ま", None), "KeyK": ("の", None),
    "KeyL": ("り", None), "Semicolon": ("れ", None), "Quote": ("け", None), "Backslash": ("む", "」"),
    "KeyZ": ("つ", "っ"), "KeyX": ("さ", None), "KeyC": ("そ", None), "KeyV": ("ひ", None),
    "KeyB": ("こ", None), "KeyN": ("み", None), "KeyM": ("も", None), "Comma": ("ね", "、"),
    "Period": ("る", "。"), "Slash": ("め", "・"), "IntlRo": ("ろ", None),
}
# The Microsoft IME Korean's default, dubeolsik (두벌식 표준), on the Korean layout: jamo on the
# letters, and the US layout's characters elsewhere. Backquote is drawn on its own, as with Mode A.
DUBEOLSIK = {
    **{f"Key{c}": (j, None) for c, j in zip("QWERTYUIOPASDFGHJKLZXCVBNM", "ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡ")},
    "KeyQ": ("ㅂ", "ㅃ"), "KeyW": ("ㅈ", "ㅉ"), "KeyE": ("ㄷ", "ㄸ"), "KeyR": ("ㄱ", "ㄲ"), "KeyT": ("ㅅ", "ㅆ"),
    "KeyO": ("ㅐ", "ㅒ"), "KeyP": ("ㅔ", "ㅖ"),
    **{f"Digit{d}": (d, s) for d, s in zip("1234567890", "!@#$%^&*()")},
    "Minus": ("-", "_"), "Equal": ("=", "+"), "BracketLeft": ("[", "{"), "BracketRight": ("]", "}"),
    "Backslash": ("\\", "|"), "Semicolon": (";", ":"), "Quote": ("'", '"'), "Comma": (",", "<"),
    "Period": (".", ">"), "Slash": ("/", "?"),
    # JIS's extra keys, by name: what the Korean layout types with them is unverified.
    "IntlYen": ("¥", None), "IntlRo": ("ろ", None),
}
# Korean 2-set (두벌식) with the keyboard read as JIS, as the ikarosu layouts assume: jamo on the
# letters, and JIS's own symbols elsewhere (what the JIS caps print).
KO_2SET_JIS = {
    **{k: v for k, v in DUBEOLSIK.items() if k.startswith("Key")},
    **{f"Digit{d}": (d, s) for d, s in zip("123456789", '!"#$%&\'()')}, "Digit0": ("0", None),
    "Minus": ("-", "="), "Equal": ("^", "~"), "IntlYen": ("¥", "|"),
    "BracketLeft": ("@", "`"), "BracketRight": ("[", "{"),
    "Semicolon": (";", "+"), "Quote": (":", "*"), "Backslash": ("]", "}"),
    "Comma": (",", "<"), "Period": (".", ">"), "Slash": ("/", "?"), "IntlRo": ("\\", "_"),
}
# JIS Korean's F6–F10 (spec §6).
F_KEYS = {6: "한글", 7: "한자", 8: "두벌식", 9: "전각", 10: "반각"}

LETTERS = "QWERTYUIOPASDFGHJKLZXCVBNM"
US = {f"Key{c}": c for c in LETTERS}
US.update({f"Digit{i}": str(i) for i in range(10)})
US.update({"Backquote": "`", "Minus": "-", "Equal": "=", "BracketLeft": "[", "BracketRight": "]",
           "Backslash": "\\", "Semicolon": ";", "Quote": "'", "Comma": ",", "Period": ".", "Slash": "/"})


# --- Geometry: rows of (key id, US cap, width); a number alone is a gap. ---
# A key's id is its browser KeyboardEvent.code where it has one (the MODE_A / KANA / DUBEOLSIK / US
# dicts are keyed by these codes). Keys without one of their own use the repository's canonical name
# (conventions/keynames/REV1-20261025/KEYNAMES.md): KeyHHKBLeftFunction, KeyHHKBRightFunction,
# KeyHHKBUSFunction, KeyHHKBFunctionTwo, KeyJISKLangKorean, KeyMACGlobe, KeyMACTouchID,
# KeyLeftMouseButton, KeyRightMouseButton, KeyNumpadTopOne to KeyNumpadTopFour, and
# KeyWINMenu (the Keychron's Fn, in the Menu key's place).

def place(rows, y0=0.0, x0=0.0, row_height=1.0):
    keys = []
    for r, row in enumerate(rows):
        x = x0
        y = y0 + r * row_height
        for item in row:
            if isinstance(item, (int, float)):
                x += item
                continue
            key_id, cap, w = item[0], item[1], item[2] if len(item) > 2 else 1
            h = item[3] if len(item) > 3 else 1
            keys.append({"id": key_id, "us": cap, "x": x, "y": y, "w": w, "h": h})
            x += w
    return keys


def main_block(y, bottom_row):
    return place([
        [("Backquote", "`")] + [(f"Digit{i}", str(i)) for i in "1234567890"] + [("Minus", "-"), ("Equal", "="), ("Backspace", "Backspace", 2)],
        [("Tab", "Tab", 1.5)] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("BracketLeft", "["), ("BracketRight", "]"), ("Backslash", "\\", 1.5)],
        [("CapsLock", "Caps Lock", 1.75)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Semicolon", ";"), ("Quote", "'"), ("Enter", "Enter", 2.25)],
        [("ShiftLeft", "Shift", 2.25)] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("Slash", "/"), ("ShiftRight", "Shift", 2.75)],
        bottom_row,
    ], y0=y)


PC_BOTTOM = [("ControlLeft", "Ctrl", 1.25), ("MetaLeft", "Win", 1.25), ("AltLeft", "Alt", 1.25), ("Space", "", 6.25),
             ("AltRight", "Alt", 1.25), ("MetaRight", "Win", 1.25), ("ContextMenu", "Menu", 1.25), ("ControlRight", "Ctrl", 1.25)]
F_ROW = [("Escape", "Esc"), 1] + [(f"F{i}", f"F{i}") for i in range(1, 5)] + [0.5] + \
        [(f"F{i}", f"F{i}") for i in range(5, 9)] + [0.5] + [(f"F{i}", f"F{i}") for i in range(9, 13)]


def tkl():
    keys = place([F_ROW])
    keys += main_block(1.25, PC_BOTTOM)
    keys += place([[("PrintScreen", "PrtSc"), ("ScrollLock", "ScrLk"), ("Pause", "Pause")]], x0=15.25)
    keys += place([[("Insert", "Ins"), ("Home", "Home"), ("PageUp", "PgUp")],
                   [("Delete", "Del"), ("End", "End"), ("PageDown", "PgDn")]], y0=1.25, x0=15.25)
    keys += place([[1, ("ArrowUp", "↑")], [("ArrowLeft", "←"), ("ArrowDown", "↓"), ("ArrowRight", "→")]], y0=4.25, x0=15.25)
    return keys


def full_size():
    keys = tkl()
    keys += place([
        [("NumLock", "Num"), ("NumpadDivide", "/"), ("NumpadMultiply", "*"), ("NumpadSubtract", "-")],
        [("Numpad7", "7"), ("Numpad8", "8"), ("Numpad9", "9"), ("NumpadAdd", "+", 1, 2)],
        [("Numpad4", "4"), ("Numpad5", "5"), ("Numpad6", "6")],
        [("Numpad1", "1"), ("Numpad2", "2"), ("Numpad3", "3"), ("NumpadEnter", "Enter", 1, 2)],
        [("Numpad0", "0", 2), ("NumpadDecimal", ".")],
    ], y0=1.25, x0=18.5)
    return keys


def keychron_c2_pro():
    """A full-size board with the Keychron C2 Pro's caps: Cortana and a light key right of Print
    Screen, and Fn where the Menu key would be."""
    keys = full_size()
    caps = {"ScrollLock": "Cortana", "Pause": "Light", "ContextMenu": "Fn"}
    for k in keys:
        k["us"] = caps.get(k["id"], k["us"])
        if k["id"] == "ContextMenu":
            k["id"] = "KeyWINMenu"
    return keys


def hhkb():
    return place([
        [("Escape", "Esc")] + [(f"Digit{i}", str(i)) for i in "1234567890"] + [("Minus", "-"), ("Equal", "="), ("Backslash", "\\"), ("Backquote", "`")],
        [("Tab", "Tab", 1.5)] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("BracketLeft", "["), ("BracketRight", "]"), ("Backspace", "Delete", 1.5)],
        [("ControlLeft", "Control", 1.75)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Semicolon", ";"), ("Quote", "'"), ("Enter", "Return", 2.25)],
        [("ShiftLeft", "Shift", 2.25)] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("Slash", "/"), ("ShiftRight", "Shift", 1.75), ("KeyHHKBUSFunction", "Fn")],
        [1.5, ("AltLeft", "◇"), ("MetaLeft", "◆", 1.5), ("Space", "", 6), ("MetaRight", "◆", 1.5), ("AltRight", "◇")],
    ])


def hhkb_studio_jis():
    """The HHKB Studio JIS: caps are JIS (the id is still the key's code, or its canonical name), the pointing-stick buttons below Space."""
    keys = place([
        [("Escape", "Esc")] + [(f"Digit{i}", str(i)) for i in "1234567890"] + [("Minus", "-"), ("Equal", "^"), ("IntlYen", "¥"), ("Backspace", "BS")],
        [("Tab", "Tab", 1.5)] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("BracketLeft", "@"), ("BracketRight", "[")],
        [("ControlLeft", "Control", 1.75)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Semicolon", ";"), ("Quote", ":"), ("Backslash", "]")],
        [("ShiftLeft", "Shift", 2)] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("Slash", "/"), ("IntlRo", "\\"), ("ArrowUp", "↑"), ("ShiftRight", "Shift")],
        [("KeyHHKBLeftFunction", "Fn1"), 0.25, ("KeyJISKLangKorean", "半/全"), ("AltLeft", "Opt"), ("MetaLeft", "⌘"), ("Lang2", "英数"), ("Space", "", 2.5),
         ("Lang1", "かな"), ("MetaRight", "⌘"), ("AltRight", "Opt"), ("KeyHHKBRightFunction", "Fn1"), 0.25, ("ArrowLeft", "←"), ("ArrowDown", "↓"), ("ArrowRight", "→")],
        [4.75, ("KeyLeftMouseButton", "LB", 1.5), ("KeyHHKBFunctionTwo", "Fn2"), ("KeyRightMouseButton", "RB", 1.5)],
    ])
    # JIS's Enter: 1.5 wide on the Tab row, 1.25 on the Control row.
    keys.append({"id": "Enter", "us": "Enter", "x": 13.5, "y": 1, "w": 1.5, "h": 2, "ell": 0.25})
    return keys


def hhkb_jis():
    """An HHKB JIS (Hybrid Type-S), with US QWERTY caps: the JIS-only keys, ¥ and ろ, have none."""
    keys = place([
        [("Escape", "Esc")] + [(f"Digit{i}", str(i)) for i in "1234567890"] + [("Minus", "-"), ("Equal", "="), ("IntlYen", ""), ("Backspace", "BS")],
        [("Tab", "Tab", 1.5)] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("BracketLeft", "["), ("BracketRight", "]")],
        [("ControlLeft", "Control", 1.75)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Semicolon", ";"), ("Quote", "'"), ("Backslash", "\\")],
        [("ShiftLeft", "Shift", 2)] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("Slash", "/"), ("IntlRo", ""), ("ArrowUp", "↑"), ("ShiftRight", "Shift")],
        [("KeyHHKBLeftFunction", "Fn"), 0.25, ("KeyJISKLangKorean", "カタカナ"), ("AltLeft", "Opt"), ("MetaLeft", "⌘"), ("Lang2", "英数"), ("Space", "", 2.5),
         ("Lang1", "かな"), ("MetaRight", "⌘"), ("AltRight", "Opt"), ("KeyHHKBRightFunction", "Fn"), 0.25, ("ArrowLeft", "←"), ("ArrowDown", "↓"), ("ArrowRight", "→")],
    ])
    keys.append({"id": "Enter", "us": "Enter", "x": 13.5, "y": 1, "w": 1.5, "h": 2, "ell": 0.25})
    return keys


def hhkb_jis_ikarosu(studio=False):
    """An HHKB JIS (Hybrid Type-S, or the Studio with studio=True) with its JIS caps and ikarosu's
    bottom row: Fn, 半角/全角, ◇, Alt, 英数, Space, かな, カタカナ, Alt, Fn, arrows. Ids are the codes the
    keys send by default (Backquote for 半角/全角, KanaMode for カタカナ)."""
    rows = [
        [("Escape", "Esc")] + [(f"Digit{i}", str(i)) for i in "1234567890"] + [("Minus", "-"), ("Equal", "^"), ("IntlYen", "¥"), ("Backspace", "BS")],
        [("Tab", "Tab", 1.5)] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("BracketLeft", "@"), ("BracketRight", "[")],
        [("ControlLeft", "Control", 1.75)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Semicolon", ";"), ("Quote", ":"), ("Backslash", "]")],
        [("ShiftLeft", "Shift", 2)] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("Slash", "/"), ("IntlRo", "\\"), ("ArrowUp", "↑"), ("ShiftRight", "Shift")],
        [("KeyHHKBLeftFunction", "Fn"), 0.25, ("Backquote", "半/全"), ("AltLeft", "◇"), ("MetaLeft", "Alt"), ("Lang2", "英数"), ("Space", "", 2.5),
         ("Lang1", "かな"), ("KanaMode", "カタカナ"), ("AltRight", "Alt"), ("KeyHHKBRightFunction", "Fn"), 0.25, ("ArrowLeft", "←"), ("ArrowDown", "↓"), ("ArrowRight", "→")],
    ]
    if studio:
        rows.append([4.75, ("KeyLeftMouseButton", "LB", 1.5), ("KeyHHKBFunctionTwo", "", 1), ("KeyRightMouseButton", "RB", 1.5)])
    keys = place(rows)
    keys.append({"id": "Enter", "us": "Enter", "x": 13.5, "y": 1, "w": 1.5, "h": 2, "ell": 0.25})
    return keys


def realforce_rc1_jis():
    """The REALFORCE RC1 JIS (82 keys), with its printed caps. Ids are the codes the keys send by default
    (Backquote for 半角/全角, KanaMode for Kana, KeyFn for the RC1's own Fn). Sizes are read off Topre's
    product photo: an F row 0.25u above the rest with 0.25u gaps, Space 3.5u, Kana and right Ctrl 1.25u,
    and the arrows flush against right Ctrl."""
    keys = place([[("Escape", "Esc"), 0.25] + [(f"F{i}", f"F{i}") for i in range(1, 5)] + [0.25] +
                   [(f"F{i}", f"F{i}") for i in range(5, 9)] + [0.25] + [(f"F{i}", f"F{i}") for i in range(9, 13)] + [0.25, ("Delete", "Delete")]])
    keys += place([
        [("Backquote", "E/J")] + [(f"Digit{i}", str(i)) for i in "1234567890"] + [("Minus", "-"), ("Equal", "^"), ("IntlYen", "¥"), ("Backspace", "BS")],
        [("Tab", "Tab", 1.5)] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("BracketLeft", "@"), ("BracketRight", "[")],
        [("CapsLock", "Caps", 1.75)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Semicolon", ";"), ("Quote", ":"), ("Backslash", "]")],
        [("ShiftLeft", "Shift", 2)] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("Slash", "/"), ("IntlRo", "\\"), ("ArrowUp", "↑"), ("ShiftRight", "Shift")],
        [("ControlLeft", "Ctrl"), ("KeyFn", "Fn"), ("MetaLeft", "Win"), ("AltLeft", "Alt"), ("NonConvert", "無変換"), ("Space", "", 3.5),
         ("Convert", "変換"), ("KanaMode", "Kana", 1.25), ("ControlRight", "Ctrl", 1.25), ("ArrowLeft", "←"), ("ArrowDown", "↓"), ("ArrowRight", "→")],
    ], y0=1.25)
    keys.append({"id": "Enter", "us": "Enter", "x": 13.5, "y": 2.25, "w": 1.5, "h": 2, "ell": 0.25})
    return keys


def numpad_al21w():
    """The SPM AL21W: a numpad with a row of four keys above it (SPM's VIA definition, split Backspace)."""
    keys = place([[("KeyNumpadTopOne", "Esc"), ("KeyNumpadTopTwo", "Calc"), ("KeyNumpadTopThree", "BS"), ("KeyNumpadTopFour", "Fn")]])
    keys += place([
        [("NumLock", "Num"), ("NumpadDivide", "/"), ("NumpadMultiply", "*"), ("NumpadSubtract", "-")],
        [("Numpad7", "7"), ("Numpad8", "8"), ("Numpad9", "9"), ("NumpadAdd", "+", 1, 2)],
        [("Numpad4", "4"), ("Numpad5", "5"), ("Numpad6", "6")],
        [("Numpad1", "1"), ("Numpad2", "2"), ("Numpad3", "3"), ("NumpadEnter", "Enter", 1, 2)],
        [("Numpad0", "0", 2), ("NumpadDecimal", ".")],
    ], y0=1.25)
    return keys


def macbook():
    keys = place([[("Escape", "esc", 1.5)] + [(f"F{i}", f"F{i}") for i in range(1, 13)] + [("KeyMACTouchID", "")]])
    keys += place([
        [("Backquote", "`")] + [(f"Digit{i}", str(i)) for i in "1234567890"] + [("Minus", "-"), ("Equal", "="), ("Backspace", "delete", 1.5)],
        [("Tab", "tab", 1.5)] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("BracketLeft", "["), ("BracketRight", "]"), ("Backslash", "\\")],
        [("CapsLock", "caps lock", 1.75)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Semicolon", ";"), ("Quote", "'"), ("Enter", "return", 1.75)],
        [("ShiftLeft", "shift", 2.25)] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("Slash", "/"), ("ShiftRight", "shift", 2.25)],
        [("KeyMACGlobe", "🌐"), ("ControlLeft", "control"), ("AltLeft", "option"), ("MetaLeft", "command", 1.25), ("Space", "", 5),
         ("MetaRight", "command", 1.25), ("AltRight", "option")],
    ], y0=1)
    keys += [
        {"id": "ArrowLeft", "us": "←", "x": 11.5, "y": 5.5, "w": 1, "h": 0.5},
        {"id": "ArrowUp", "us": "↑", "x": 12.5, "y": 5, "w": 1, "h": 0.5},
        {"id": "ArrowDown", "us": "↓", "x": 12.5, "y": 5.5, "w": 1, "h": 0.5},
        {"id": "ArrowRight", "us": "→", "x": 13.5, "y": 5.5, "w": 1, "h": 0.5},
    ]
    return keys


def macbook_jis():
    """A MacBook's built-in JIS keyboard: caps are JIS, Caps Lock bottom left, fn bottom right, ISO Enter."""
    fw = 12.75 / 13  # F1–F12 and Touch ID share what's left of the row after a Shift-wide esc.
    keys = place([[("Escape", "esc", 1.75)] + [(f"F{i}", f"F{i}", fw) for i in range(1, 13)] + [("KeyMACTouchID", "", fw)]])
    keys += place([
        [("Digit1", "1", 1.25)] + [(f"Digit{i}", str(i)) for i in "234567890"] + [("Minus", "-"), ("Equal", "^"), ("IntlYen", "¥"), ("Backspace", "delete", 1.25)],
        [("Tab", "tab")] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("BracketLeft", "@"), ("BracketRight", "[")],
        [("ControlLeft", "control", 1.25)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Semicolon", ";"), ("Quote", ":"), ("Backslash", "]")],
        [("ShiftLeft", "shift", 1.75)] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("Slash", "/"), ("IntlRo", "\\"), ("ShiftRight", "shift", 1.75)],
        [("CapsLock", "caps"), ("AltLeft", "option"), ("MetaLeft", "command", 1.25), ("Lang2", "英数", 1.25), ("Space", "", 3.5),
         ("Lang1", "かな", 1.25), ("MetaRight", "command", 1.25), ("KeyMACGlobe", "🌐")],
    ], y0=1)
    # ISO Enter: 1.5 wide on the tab row, 1.25 on the control row.
    keys.append({"id": "Enter", "us": "return", "x": 13, "y": 2, "w": 1.5, "h": 2, "ell": 0.25})
    keys += [
        {"id": "ArrowLeft", "us": "←", "x": 11.5, "y": 5.5, "w": 1, "h": 0.5},
        {"id": "ArrowUp", "us": "↑", "x": 12.5, "y": 5, "w": 1, "h": 0.5},
        {"id": "ArrowDown", "us": "↓", "x": 12.5, "y": 5.5, "w": 1, "h": 0.5},
        {"id": "ArrowRight", "us": "→", "x": 13.5, "y": 5.5, "w": 1, "h": 0.5},
    ]
    return keys


def mini_numberless():
    """A 13u, four-row board without a number row (the MONSTARGEAR pebble mini, GUTS WECAT4): / left of
    Z, no ; or ', and a split Space with an Fn cap between the halves. The halves have no canonical
    names of their own: the left one is Space, the right one SpaceRight. The cap between them is drawn
    as KeyHHKBFunctionTwo, but on this board it's MO(1), the same as the bottom-left key."""
    return place([
        [("Tab", "Tab", 1.5)] + [(f"Key{c}", c) for c in "QWERTYUIOP"] + [("Backspace", "Backspace", 1.5)],
        [("CapsLock", "Caps Lock", 1.75)] + [(f"Key{c}", c) for c in "ASDFGHJKL"] + [("Enter", "Enter", 2.25)],
        [("ShiftLeft", "Shift", 1.25), ("Slash", "/")] + [(f"Key{c}", c) for c in "ZXCVBNM"] + [("Comma", ","), ("Period", "."), ("ShiftRight", "Shift", 1.75)],
        [("ControlLeft", "Ctrl", 1.25), ("MetaLeft", "Win"), ("AltLeft", "Alt", 1.25), ("Space", "", 2.25), ("KeyHHKBFunctionTwo", "Fn"),
         ("SpaceRight", "", 2.75), ("AltRight", "Alt", 1.25), ("ContextMenu", "Menu"), ("ControlRight", "Ctrl", 1.25)],
    ])

# --- What a key does on a layer. ---
# send(code): types the JIS key `code` (legends from MODE_A / KANA), marked moved if not its own.
# lang(tap, hold): a language key (tap), with what holding does.
# tap(code, hold): types `code` on a tap, and holding is `hold`.
# fn(label, small): a function on a layer (navigation, media, F-keys...).
# mod(label): a modifier or other key, moved if `moved`.

def send(code):
    return {"kind": "send", "code": code}


def lang(tap, hold=""):
    return {"kind": "lang", "tap": tap, "hold": hold}


def tap(code, hold):
    return {"kind": "tap", "code": code, "hold": hold}


def fn(label, small="", moved=False):
    return {"kind": "fn", "label": label, "small": small, "moved": moved}


def mod(label, moved=False):
    return {"kind": "mod", "label": label, "moved": moved}


def fkey(n, moved=False):
    return {"kind": "fkey", "label": f"F{n}", "jk": F_KEYS.get(n, ""), "moved": moved}


def base_layer(keys, overrides):
    """A key's own behaviour, unless overridden: characters send themselves, F-keys are F-keys."""
    layer = {}
    for k in keys:
        if k["id"] in overrides:
            layer[k["id"]] = overrides[k["id"]]
        elif k["id"] in MODE_A or k["id"] == "Backquote":
            layer[k["id"]] = send(k["id"])
        elif k["id"].startswith("F") and k["id"][1:].isdigit():
            layer[k["id"]] = fkey(int(k["id"][1:]))
        else:
            layer[k["id"]] = mod(k["us"])
    return layer


def fn_layer(keys, overrides):
    """Only the overridden keys do anything; the rest are blank."""
    return {k["id"]: overrides.get(k["id"], {"kind": "blank"}) for k in keys}


def open_layer(keys, overrides):
    """Like fn_layer, but the rest are deliberately undefined: passthrough here, free for any implementation."""
    return {k["id"]: overrides.get(k["id"], {"kind": "undef"}) for k in keys}


HHKB_FN = {  # The HHKB US Fn layer, Mac extras version, by key.
    **{f"Digit{d}": fkey(i + 1) for i, d in enumerate("1234567890")}, "Minus": fkey(11), "Equal": fkey(12),
    "Backslash": fn("Ins"), "Backquote": fn("Del"), "Tab": fn("Caps"),
    "KeyI": fn("⌘⇧4", "PrtSc"), "KeyO": fn("ScrLk"), "KeyP": fn("▶︎❚❚", "Pause"),
    "BracketLeft": fn("↑"), "Semicolon": fn("←"), "Quote": fn("→"), "Slash": fn("↓"),
    "KeyK": fn("Home"), "KeyL": fn("PgUp"), "Comma": fn("End"), "Period": fn("PgDn"),
    "KeyH": fn("*"), "KeyJ": fn("/"), "KeyN": fn("+"), "KeyM": fn("−"), "Enter": fn("Enter", "keypad"),
    "KeyA": fn("Vol−"), "KeyS": fn("Vol+"), "KeyD": fn("Mute"), "KeyF": fn("⏏"),
}


HHKB_FN_MEASURED = {  # The stock HHKB Fn layer as measured in hhkb/key-legends, without Karabiner. Keys the two boards share.
    "Escape": fn("Power"), **{f"Digit{d}": fkey(i + 1) for i, d in enumerate("1234567890")}, "Minus": fkey(11), "Equal": fkey(12),
    "Tab": fn("Caps"), "KeyQ": fn("BT", "connect"), "KeyI": fn("PrtSc"), "KeyO": fn("ScrLk"), "KeyP": fn("Pause"),
    "BracketLeft": fn("↑"), "Semicolon": fn("←"), "Quote": fn("→"), "Slash": fn("↓"),
    "KeyK": fn("Home"), "KeyL": fn("PgUp"), "Comma": fn("End"), "Period": fn("PgDn"),
    "KeyH": fn("*"), "KeyJ": fn("/"), "KeyN": fn("+"), "KeyM": fn("−"), "Enter": fn("Enter", "keypad"),
    "KeyA": fn("Vol−"), "KeyS": fn("Vol+"), "KeyD": fn("Mute"), "KeyF": fn("⏏"),
}


STUDIO_LANG = {  # Set on every layer of the golden layout, so they work while Fn1 or Fn2 is held.
    "KeyJISKLangKorean": lang("カタカナ"), "Lang2": lang("英数"), "Lang1": lang("かな"),
}


def plain_fkey(n, small=""):
    """An F-key without JIS Korean's meaning for it, for the Windows layouts."""
    return {"kind": "fkey", "label": f"F{n}", "jk": small}


def layouts():
    out = {}

    keys = hhkb_studio_jis()
    out["hhkb-jis-golden"] = {
        "title": "HHKB Studio JIS, the golden layout",
        "lede": "The reference every other layout here follows: an HHKB Studio JIS in PFU's keymap tool, one key per language on the bottom row, and the HHKB Fn layer.",
        "cap_legend": "the JIS key cap",
        "keys": keys,
        "layers": [
            ("Standard", base_layer(keys, {
                **STUDIO_LANG, "KeyHHKBLeftFunction": lang("Fn1"), "KeyHHKBRightFunction": lang("Fn1"), "KeyHHKBFunctionTwo": lang("Fn2"),
                "KeyLeftMouseButton": mod("Left click"), "KeyRightMouseButton": mod("Right click"), "Space": mod(""),
            })),
            ("Fn1 (hold either Fn1)", fn_layer(keys, {
                "Escape": fn("Power"), **{f"Digit{d}": fkey(i + 1) for i, d in enumerate("1234567890")},
                "Minus": fkey(11), "Equal": fkey(12), "IntlYen": fn("Ins"), "Backspace": fn("Del"), "Tab": fn("Caps"),
                "KeyI": fn("PrtSc", "→ ⌘⇧4"), "KeyO": fn("ScrLk"), "KeyP": fn("Pause", "→ ▶︎❚❚"),
                "BracketLeft": fn("↑"), "Semicolon": fn("←"), "Quote": fn("→"), "Slash": fn("↓"),
                "KeyK": fn("Home"), "KeyL": fn("PgUp"), "Comma": fn("End"), "Period": fn("PgDn"),
                "KeyH": fn("*"), "KeyJ": fn("/"), "KeyN": fn("+"), "KeyM": fn("−"), "Enter": fn("Enter", "keypad"),
                "KeyA": fn("Vol−"), "KeyS": fn("Vol+"), "KeyD": fn("Mute"), "KeyF": fn("⏏"),
                "ArrowUp": fn("Shift", "right"), "ArrowLeft": fn("Del"), "ArrowDown": fn("⌘", "right"), "ArrowRight": fn("Control", "right"),
                **STUDIO_LANG, "KeyHHKBLeftFunction": lang("Fn1"), "KeyHHKBRightFunction": lang("Fn1"),
            })),
            ("Fn2 (hold Fn2, below Space)", fn_layer(keys, {
                **{f"Digit{i}": fn(str(i), "stick speed") for i in range(1, 5)},
                "KeyG": fn("+", "stick speed"), "KeyB": fn("−", "stick speed"),
                **{f"Digit{d}": fn(s, "pad speed") for d, s in zip("6789", ["Low", "Mid", "Hi", "Max"])},
                **{f"Key{c}": fn(p, "pad on") for c, p in zip("ASDF", ["Left", "Front L", "Front R", "Right"])},
                **{f"Key{c}": fn(p, "pad off") for c, p in zip("ZXCV", ["Left", "Front L", "Front R", "Right"])},
                "Space": fn("Middle click"), **STUDIO_LANG, "KeyHHKBFunctionTwo": lang("Fn2"),
            })),
        ],
    }

    keys = hhkb_studio_jis()
    out["hhkb-studio-jis-one-handed"] = {
        "title": "HHKB Studio JIS, one-handed: Fn2",
        "lede": "The Fn2 layer of configfiles/hhkb-studio-jis's one-handed profile, for macOS, with what each key does. Right hand only: the thumb holds Fn2, letting go briefly for the left click; the fingers work the pointing stick and the keys around it.",
        "plain": True,
        "cap_legend": "the JIS key cap",
        "dir": "configfiles",
        "path": "hhkb-studio-jis/one-handed-fn2",
        "keys": keys,
        "layers": [
            ("Fn2 (hold Fn2, below Space)", fn_layer(keys, {
                **{f"Digit{i}": fn(str(i), "stick speed") for i in range(1, 5)},
                **{f"Digit{d}": fn(s, "pad speed") for d, s in zip("6789", ["Low", "Mid", "Hi", "Max"])},
                **{f"Key{c}": fn(p, "pad on") for c, p in zip("ASDF", ["Left", "Front L", "Front R", "Right"])},
                **{f"Key{c}": fn(p, "pad off") for c, p in zip("ZXCV", ["Left", "Front L", "Front R", "Right"])},
                "KeyT": fn("Quit", "⌘Q", True), "KeyY": fn("Close", "⌘W", True), "KeyU": fn("New", "⌘N win", True),
                "KeyI": fn("Shot", "⌘⇧4", True), "KeyO": fn("Mute", "", True), "KeyP": fn("▶︎❚❚", "Pause", True),
                "KeyG": fn("Apps", "⌘Tab", True), "KeyH": fn("Tab →", "⌃Tab next", True), "KeyJ": fn("Tab +", "⌘T new", True),
                "KeyK": fn("Vol−", "", True), "KeyL": fn("Vol+", "", True), "Semicolon": fn("Shift", "right", True),
                "KeyB": fn("Link", "⌘-click", True), "KeyN": fn("Copy", "⌘C", True), "KeyM": fn("Paste", "⌘V", True),
                "Comma": fn("Undo", "⌘Z", True), "Period": fn("Redo", "⌘⇧Z", True),
                "Lang2": fn("Back", "⌘[", True), "Lang1": fn("Fwd", "⌘] forward", True), "Space": fn("Middle click"),
                "KeyJISKLangKorean": lang("カタカナ"), "AltLeft": mod("⌥"), "MetaLeft": mod("⌘"), "MetaRight": mod("⌘"),
                "KeyLeftMouseButton": mod("Left click"), "KeyHHKBFunctionTwo": lang("Fn2"), "KeyRightMouseButton": mod("Right click"),
            })),
        ],
    }

    keys = numpad_al21w()
    numpad ={k["id"]: fn(k["us"]) for k in keys if k["id"].startswith("Numpad")}
    out["numpad-numbers"] = {
        "title": "Numpad for numbers",
        "lede": "An SPM AL21W as a number input device: the numpad section, with Backspace in place of Num Lock and Esc, =, Tab and Fn1 (play/pause on a tap) on the top row; arrows, modifiers, volume and connection modes on Fn1; the lighting toggle and hardware reset on Fn2.",
        "plain": True,
        "keys": keys,
        "layers": [
            ("Layer 0", {
                **numpad, "KeyNumpadTopOne": fn("Esc"), "KeyNumpadTopTwo": fn("=", "keypad", True), "KeyNumpadTopThree": fn("Tab", "", True),
                "KeyNumpadTopFour": lang("▶︎❚❚", "Fn1"), "NumLock": fn("⌫", "Backspace", True),
            }),
            ("Layer 1 (Fn1)", fn_layer(keys, {
                "KeyNumpadTopOne": fn("Vol−"), "KeyNumpadTopTwo": fn("Vol+"), "KeyNumpadTopThree": lang("Tab", "Fn2"), "KeyNumpadTopFour": lang("Fn1"),
                "NumLock": fn("Del", "forward", True), "NumpadDivide": fn("↑"), "Numpad7": fn("←"), "Numpad8": fn("↓"), "Numpad9": fn("→"),
                "Numpad4": fn("⌥", "right"), "Numpad5": fn("⌘", "right"), "Numpad6": fn("⇧", "right"), "NumpadAdd": fn("Control", "right"), "NumpadMultiply": mod("RFU"), "NumpadSubtract": mod("RFU"), "NumpadEnter": fn("6KRO", "/ NKRO", True),
                "Numpad1": fn("BT 1"), "Numpad2": fn("BT 2"), "Numpad3": fn("BT 3"),
                "Numpad0": fn("USB", "mode", True), "NumpadDecimal": fn("2.4G", "mode", True),
            })),
            ("Layer 2 (Fn2: hold Fn1, then Tab)", open_layer(keys, {
                "KeyNumpadTopOne": fn("Light", "on/off", True), "KeyNumpadTopTwo": lang("英数"), "KeyNumpadTopThree": lang("Fn2"), "KeyNumpadTopFour": lang("Fn1"),
                "Numpad0": fn("Reset", "hold 3 s", True), "NumpadMultiply": mod("RFU"), "NumpadSubtract": mod("RFU"),
            })),
        ],
    }

    keys = full_size()
    out["us-ansi-104-key-to-jis"] = {
        "title": "Full-size US as JIS",
        "lede": "A Hansung TFG Magnetox XF set up as a JIS keyboard in its own firmware: plain keys and MO() only, because the firmware's mod-tap is broken.",
        "keys": keys,
        "layers": [
            ("Layer 0", base_layer(keys, {
                "CapsLock": mod("Control", True), "PrintScreen": fn("⌘⇧4"), "ScrollLock": fn("Caps"), "Pause": fn("▶︎❚❚"),
                "ControlLeft": lang("Fn"), "MetaLeft": mod("⌥", True), "AltLeft": mod("⌘", True), "Space": mod(""),
                "AltRight": lang("かな"), "MetaRight": mod("⌘", True), "ContextMenu": mod("⌥", True), "ControlRight": lang("Fn"),
            })),
            ("Layer 1 (Fn)", fn_layer(keys, {
                **{f"F{i}": fkey(i + 12) for i in range(1, 13)}, "F6": {**fkey(18), "jk": "Korean Key"},
                **HHKB_FN, "Backquote": {"kind": "blank"}, "Backspace": fn("Del"), "Backslash": fn("Ins"),
                "KeyZ": fn("⌥"), "KeyX": fn("⌘"),
                "MetaLeft": lang("カタカナ"), "AltLeft": lang("英数"), "Space": mod(""),
                "AltRight": send("IntlYen"), "MetaRight": send("Slash"), "ContextMenu": send("IntlRo"),
                "ControlLeft": lang("Fn"), "ControlRight": lang("Fn"),
                "PrintScreen": fn("PrtSc"), "ScrollLock": fn("ScrLk"), "Pause": fn("Pause"),
            })),
        ],
    }

    keys = keychron_c2_pro()
    out["us-ansi-104-key-to-jis-with-lt"] = {
        "title": "Full-size US as JIS, with tap vs hold",
        "lede": "The full-size layout on a Keychron C2 Pro's Mac side, with one-tap language keys: カタカナ on a tap of the left Fn, 英数 on a tap of the left ⌘. The Fn layer keeps ⌥ and ⌘ as they are.",
        "keys": keys,
        "layers": [
            ("Layer 0", base_layer(keys, {
                "CapsLock": mod("Control", True), "PrintScreen": fn("⌘⇧4"), "ScrollLock": fn("Caps", "", True), "Pause": fn("▶︎❚❚", "", True),
                "ControlLeft": lang("カタカナ", "Fn"), "MetaLeft": mod("⌥", True), "AltLeft": lang("英数", "⌘"), "Space": mod(""),
                "AltRight": lang("かな"), "MetaRight": mod("⌘", True), "KeyWINMenu": mod("⌥", True), "ControlRight": lang("Fn"),
            })),
            ("Layer 1 (Fn)", fn_layer(keys, {
                **{f"F{i}": fkey(i + 12) for i in range(1, 13)}, "F6": {**fkey(18), "jk": "Korean Key"},
                **HHKB_FN, "Backquote": {"kind": "blank"}, "Backspace": fn("Del"), "Backslash": fn("Ins"),
                "Space": mod(""),
                "AltRight": send("IntlYen"), "MetaRight": send("Slash"), "KeyWINMenu": send("IntlRo"),
                "ControlLeft": lang("Fn"), "ControlRight": lang("Fn"),
                "PrintScreen": fn("PrtSc"), "ScrollLock": fn("ScrLk"), "Pause": fn("Pause"),
            })),
        ],
    }

    keys = tkl()
    out["us-ansi-87-key-to-jis"] = {
        "title": "Tenkeyless US as JIS",
        "lede": "A MONGDOL 87 remapped in its firmware: カタカナ, 英数 and かな on the thumbs with Fn and ⌘ on hold, ¥ and ろ on the Fn layer.",
        "keys": keys,
        "layers": [
            ("Layer 0", base_layer(keys, {
                "CapsLock": mod("Control", True), "PrintScreen": fn("⌘⇧4"), "ScrollLock": fn("Caps"), "Pause": fn("▶︎❚❚"),
                "ControlLeft": lang("カタカナ", "Fn"), "MetaLeft": mod("⌥", True), "AltLeft": lang("英数", "⌘"), "Space": mod(""),
                "AltRight": lang("かな"), "MetaRight": mod("⌘", True), "ContextMenu": mod("⌥", True), "ControlRight": lang("Fn"),
            })),
            ("Layer 2 (Fn)", fn_layer(keys, {
                **{f"F{i}": fkey(i + 12) for i in range(1, 13)}, "F6": {**fkey(18), "jk": "Korean Key"},
                "AltRight": send("IntlYen"), "MetaRight": send("Slash"), "ContextMenu": send("IntlRo"),
                "ControlLeft": lang("Fn"), "ControlRight": lang("Fn"),
            })),
        ],
    }

    keys = mini_numberless()
    fn1 = lang("Fn1")
    fn_shared = {  # Below the top row, Fn1 and Fn2 are the same.
        "KeyA": fn("Vol−"), "KeyS": fn("Vol+"), "KeyD": fn("Mute"), "KeyF": fn("⏏"),
        "KeyH": fn("←"), "KeyJ": fn("↓"), "KeyK": fn("↑"), "KeyL": fn("→"),
        "Slash": send("Backquote"), "KeyV": send("BracketLeft"), "KeyB": send("BracketRight"), "KeyN": send("Backslash"),
        "KeyM": send("Semicolon"), "Comma": send("Quote"), "Period": send("IntlRo"),
        "Space": lang("英数"), "SpaceRight": lang("かな"),
    }
    out["mini-numberless"] = {
        "title": "Mini without a number row",
        "lede": "A MONSTARGEAR pebble mini (몬스타기어 조약돌 미니), the GUTS WECAT4 (0x342D:0xE47E): four rows, 13 keys wide, no number row, caps as printed. The keymap as set on the board over VIA on 2026-11-04. Control is left of A; the bottom row is Fn1, ⌥, ⌘, Space, Fn1, Space, ⌘, ⌥, Fn2. Fn1 has the number row and Fn2 F1–F12 across the top; below it both have volume, vim arrows, the missing symbols, and 英数 and かな on the two spaces. Layer 3 is all passthrough.",
        "keys": keys,
        "layers": [
            ("Layer 0", base_layer(keys, {
                "CapsLock": mod("Control", True),
                "ControlLeft": fn1, "MetaLeft": mod("⌥", True), "AltLeft": mod("⌘", True), "Space": mod(""),
                "KeyHHKBFunctionTwo": fn1, "SpaceRight": mod(""),
                "AltRight": mod("⌘", True), "ContextMenu": mod("⌥", True), "ControlRight": lang("Fn2"),
            })),
            ("Layer 1 (hold Fn1: bottom left, or between the spaces)", fn_layer(keys, {
                "Tab": fn("Esc"), **{f"Key{c}": send(f"Digit{d}") for c, d in zip("QWERTYUIOP", "1234567890")}, "Backspace": fn("Del"),
                **fn_shared, "ControlLeft": fn1, "KeyHHKBFunctionTwo": fn1,
            })),
            ("Layer 2 (hold Fn2: bottom right)", fn_layer(keys, {
                "Tab": fkey(1), **{f"Key{c}": fkey(i + 2) for i, c in enumerate("QWERTYUIOP")}, "Backspace": fkey(12),
                **fn_shared, "ControlRight": lang("Fn2"),
            })),
            ("Layer 3 (all passthrough)", open_layer(keys, {})),
        ],
    }

    keys = hhkb()
    out["hhkb-pro-bt-us-to-jis"] = {
        "title": "HHKB US as JIS",
        "lede": "An HHKB Professional BT (US) through Karabiner-Elements: tap vs hold on the modifiers, ¥ and JIS's ] on spare keys, Backspace top right, and a second Fn on right ◇.",
        "keys": keys,
        "layers": [
            ("Base", base_layer(keys, {
                "AltLeft": lang("カタカナ", "⌥"), "MetaLeft": lang("英数", "⌘"), "MetaRight": lang("かな", "⌘"),
                "AltRight": lang("Fn"), "KeyHHKBUSFunction": lang("Fn"), "ShiftRight": tap("IntlRo", "Shift"), "Space": mod(""),
                "Backslash": send("IntlYen"), "Backspace": send("Backslash"), "Backquote": mod("⌫", True),
            })),
            ("Fn (the HHKB's Fn, or right ◇)", fn_layer(keys, {**HHKB_FN, "KeyHHKBUSFunction": lang("Fn"), "AltRight": lang("Fn")})),
        ],
    }

    keys = hhkb_jis()
    jis_lang = {"KeyJISKLangKorean": lang("カタカナ"), "Lang2": lang("英数"), "Lang1": lang("かな")}
    out["hhkb-jis"] = {
        "dir": "hhkb", "path": "key-legends/hhkb-jis",
        "title": "HHKB Hybrid Type-S JIS, as measured",
        "lede": "What each key sends on macOS in Mac Mode (DIP switches 1 and 5 on), with the owner's bottom row: one key per language, Opt and ⌘ on both sides. From hhkb/key-legends/hhkb-jis.md.",
        "cap_legend": "the US QWERTY key with the same code (none on ¥ and ろ)",
        "keys": keys,
        "layers": [
            ("Standard", base_layer(keys, {**jis_lang, "KeyHHKBLeftFunction": lang("Fn"), "KeyHHKBRightFunction": lang("Fn"), "Space": mod("")})),
            ("Fn (hold either Fn)", fn_layer(keys, {
                **HHKB_FN_MEASURED, "IntlYen": fn("Ins"), "Backspace": fn("Del"),
                "ArrowUp": fn("Shift", "right"), "ArrowLeft": fn("Del"), "ArrowDown": fn("⌘", "right"), "ArrowRight": fn("Control", "right"),
                "KeyHHKBLeftFunction": lang("Fn"), "KeyHHKBRightFunction": lang("Fn"),
            })),
        ],
    }

    keys = hhkb()
    out["hhkb-us"] = {
        "dir": "hhkb", "path": "key-legends/hhkb-us",
        "title": "HHKB Professional BT US, as measured",
        "lede": "What each key sends on macOS in Mac Mode (DIP switches 2 and 6 on), stock: ◇ is Opt and ◆ is ⌘. From hhkb/key-legends/hhkb-us.md.",
        "keys": keys,
        "layers": [
            ("Standard", base_layer(keys, {"KeyHHKBUSFunction": lang("Fn"), "AltLeft": mod("Opt"), "MetaLeft": mod("⌘"), "MetaRight": mod("⌘"),
                                           "AltRight": mod("Opt"), "Space": mod("")})),
            ("Fn (hold Fn)", fn_layer(keys, {
                **HHKB_FN_MEASURED, "Backslash": fn("Ins"), "Backquote": fn("Del"), "Backspace": fn("NumLk"), "KeyHHKBUSFunction": lang("Fn"),
            })),
        ],
    }

    keys = hhkb()
    bt_lang = {"AltLeft": lang("カタカナ", "⌥"), "MetaLeft": lang("英数", "⌘"), "MetaRight": lang("かな", "⌘")}
    out["hhkb-us-mac-golden-rev2"] = {
        "dir": "layouts-hhkb-us-mac-rev2",
        "title": "HHKB US on a Mac, golden rev2",
        "lede": "The measured HHKB Professional BT (US) through Karabiner-Elements, Bluetooth only: one key per language on a tap of left ◇, left ◆ and right ◆, ろ on a tap of right Shift and ¥ on `. Right ◇ and the firmware Fn layer are as measured.",
        "keys": keys,
        "layers": [
            ("Standard", base_layer(keys, {
                **bt_lang, "AltRight": mod("⌥"), "KeyHHKBUSFunction": lang("Fn"), "Space": mod(""),
                "ShiftRight": tap("IntlRo", "Shift"), "Backquote": send("IntlYen"),
            })),
            ("Fn (hold Fn)", fn_layer(keys, {
                **HHKB_FN_MEASURED, "KeyI": fn("⌘⇧4", "PrtSc"),
                "Backslash": fn("Ins"), "Backquote": fn("Del"), "Backspace": fn("NumLk"), "KeyHHKBUSFunction": lang("Fn"),
                **bt_lang, "ShiftRight": tap("IntlRo", "Shift"),
            })),
        ],
    }

    keys = macbook()
    out["macbook-us-to-jis"] = {
        "title": "MacBook US as JIS",
        "lede": "A MacBook's built-in US keyboard through Karabiner-Elements; the keyboard itself stays US ANSI, so it types as printed whenever Karabiner isn't running.",
        "keys": keys,
        "layers": [
            ("Base", base_layer(keys, {
                "ControlLeft": lang("カタカナ", "control"), "MetaLeft": lang("英数", "⌘"), "MetaRight": lang("かな", "⌘"),
                "ShiftRight": tap("IntlRo", "shift"), "CapsLock": mod("control", True), "KeyMACGlobe": lang("🌐", "Fn"),
                "AltRight": lang("Fn"), "AltLeft": mod("⌥"), "Space": mod(""), "KeyMACTouchID": {"kind": "blank"},
            })),
            ("Fn (🌐, or right ⌥)", fn_layer(keys, {
                **HHKB_FN, "Backquote": {"kind": "blank"}, "Minus": send("IntlYen"), "Equal": {"kind": "blank"},
                **{f"F{i}": fkey(i) for i in range(1, 13)}, "Backspace": fn("Del"),
                "ArrowLeft": fn("Home"), "ArrowRight": fn("End"), "ArrowUp": fn("PgUp"), "ArrowDown": fn("PgDn"),
                "KeyMACGlobe": lang("Fn"), "AltRight": lang("Fn"),
            })),
        ],
    }

    keys = macbook_jis()
    jis_lang = {"Lang2": lang("英数"), "Lang1": lang("かな")}
    out["macbook-jis-to-hhkb"] = {
        "title": "MacBook JIS as HHKB",
        "lede": "A MacBook's built-in JIS keyboard through Karabiner-Elements: Caps Lock is カタカナ on a tap and the HHKB Fn layer on a hold, and 🌐 reaches the same layer; every other key stays as it is, and Caps Lock with the top row acts as 🌐 with it.",
        "cap_legend": "the JIS key cap",
        "keys": keys,
        "layers": [
            ("Base", base_layer(keys, {
                "CapsLock": lang("カタカナ", "Fn"), **jis_lang, "KeyMACGlobe": lang("🌐", "Fn"), "Space": mod(""), "KeyMACTouchID": {"kind": "blank"},
            })),
            ("Fn (hold Caps Lock, or 🌐)", fn_layer(keys, {
                **HHKB_FN, "Backquote": {"kind": "blank"}, "Backslash": {"kind": "blank"}, "IntlYen": fn("Ins"),
                **{f"F{i}": fn(f"F{i}", "as 🌐+") for i in range(1, 13)}, "Backspace": fn("Del"),
                "ArrowLeft": fn("Home"), "ArrowRight": fn("End"), "ArrowUp": fn("PgUp"), "ArrowDown": fn("PgDn"),
                "CapsLock": lang("Fn"), "KeyMACGlobe": lang("Fn"), **jis_lang,
            })),
        ],
    }
    keys = keychron_c2_pro()
    rhc = "RHC"
    out["windows-104-key-golden"] = {
        "dir": "layouts-windows-ko-kr",
        "title": "Windows 104-key, the golden layout",
        "lede": "The reference for the Windows (ko-KR) layouts: a Keychron C2 Pro's Windows side, from the Windows defaults up, for the Microsoft IME Korean. Right Alt is 한/영 on the IME's Type 1 keyboard, which also makes Right Control 한자; a tap of the right Fn is 한자 on any type. Kana is shown for reference only.",
        "korean": DUBEOLSIK,
        "ko_legend": "Korean, dubeolsik: the Microsoft IME's default (Shift above)",
        "kana_legend": "Japanese Kana, for reference only (Shift above)",
        "footer": "Dubeolsik legends are the Microsoft IME Korean's default layout; ¥ and ろ are JIS's keys, named: what the Korean layout types with them is unverified. Kana legends are the JIS kana layout, for reference. RHC: reserved for hardware control. ",
        "keys": keys,
        "layers": [
            ("Standard (layer 2)", base_layer(keys, {
                **{f"F{i}": plain_fkey(i) for i in range(1, 13)},
                "CapsLock": mod("Ctrl", True), "ControlLeft": lang("Fn"), "Space": mod(""),
                "AltLeft": lang("無変換", "Alt"), "AltRight": lang("한/영"), "KeyWINMenu": mod("Ctrl", True), "ControlRight": lang("한자", "Fn"),
                "ScrollLock": fn("ScrLk", "", True), "Pause": fn("Pause", "", True),
            })),
            ("Fn (layer 3: hold either Fn)", fn_layer(keys, {
                "F1": fn("Bright−", "screen"), "F2": fn("Bright+", "screen"), "F3": fn("Tasks", "Task View"), "F4": fn("Files", "Explorer"),
                "F5": fn("Light−", rhc), "F6": fn("Light+", rhc), "F7": fn("⏮"), "F8": fn("▶︎❚❚"), "F9": fn("⏭"),
                "F10": fn("Mute"), "F11": fn("Vol−"), "F12": fn("Vol+"),
                "PrintScreen": fn("Effect−", rhc), "ScrollLock": fn("Effect+", rhc), "Pause": fn("Light", rhc + " on/off"),
                **HHKB_FN,
                **{f"Digit{d}": plain_fkey(i + 1, rhc if d in "123450" else "") for i, d in enumerate("1234567890")},
                "Minus": plain_fkey(11, rhc), "Equal": plain_fkey(12, rhc),
                "Backquote": {"kind": "blank"}, "Backspace": fn("Del"), "Backslash": fn("Ins"),
                "KeyI": fn("PrtSc"), "KeyP": fn("▶︎❚❚"), "KeyB": fn("NKRO", rhc + " on/off"),
                "ControlLeft": lang("Fn"), "ControlRight": lang("Fn"), "Space": lang("変換"),
                "AltLeft": lang("無変換"), "KeyX": fn("Alt", "left"), "MetaLeft": lang("カタカナ"), "KeyZ": fn("Win", "left"),
                "AltRight": send("IntlYen"), "MetaRight": send("Backslash"), "KeyWINMenu": send("IntlRo"),
            })),
        ],
    }
    ikarosu_common = {
        "dir": "layouts-ikarosu",
        "cap_legend": "the JIS key cap (JIS QWERTY)",
        "korean": KO_2SET_JIS,
        "ko_legend": "Korean 2-set (dubeolsik), with the keyboard read as JIS (Shift above)",
        "kana_legend": "Japanese Kana (Shift above)",
        "footer": "Korean 2-set legends are the standard dubeolsik jamo, with JIS's own symbols on the other keys, as on a host that reads the keyboard as JIS (macOS, or ikarosu's ANSI mode elsewhere). Kana legends are the JIS kana layout. Drawn from the default keymaps, not typed out on a board. ",
    }
    ikarosu_lang = {"Backquote": lang("半角/全角"), "Lang2": lang("英数"), "Lang1": lang("かな"), "KanaMode": lang("カタカナ")}
    ikarosu_fn = {  # Plain F-keys: JIS Korean's F6–F10 meanings don't apply to ikarosu.
        "Escape": fn("Power"), **{f"Digit{d}": plain_fkey(i + 1) for i, d in enumerate("1234567890")},
        "Minus": plain_fkey(11), "Equal": plain_fkey(12),
        "IntlYen": fn("Ins"), "Backspace": fn("Del"), "Tab": fn("Caps"),
        "KeyI": fn("PrtSc"), "KeyO": fn("ScrLk"),
        "BracketLeft": fn("↑"), "Semicolon": fn("←"), "Quote": fn("→"), "Slash": fn("↓"),
        "KeyK": fn("Home"), "KeyL": fn("PgUp"), "Comma": fn("End"), "Period": fn("PgDn"),
        "KeyH": fn("*"), "KeyJ": fn("/"), "KeyN": fn("+"), "KeyM": fn("−"), "Enter": fn("Enter", "keypad"),
        "KeyA": fn("Vol−"), "KeyS": fn("Vol+"), "KeyD": fn("Mute"), "KeyF": fn("⏏"),
        "ArrowUp": fn("Shift", "right"), "ArrowLeft": fn("Del"), "ArrowDown": fn("⌘", "right"), "ArrowRight": fn("Control", "right"),
        "ControlLeft": lang("Control", "layer"), "KeyHHKBLeftFunction": lang("Fn"), "KeyHHKBRightFunction": lang("Fn"),
    }
    ikarosu_base = {
        **ikarosu_lang, "KeyHHKBLeftFunction": lang("Fn"), "KeyHHKBRightFunction": lang("Fn"), "Space": mod(""),
        "AltLeft": mod("⌥"), "MetaLeft": mod("⌘"), "AltRight": mod("⌥"),
    }

    keys = hhkb_jis_ikarosu()
    out["ikarosu-golden"] = {
        **ikarosu_common,
        "title": "ikarosu, the golden design",
        "lede": "ikarosu's default keymap on the HHKB Hybrid Type-S JIS (firmware 1.1.1): every key as printed, one keycode per language key (半角/全角, 英数, かな, カタカナ), ◇ and the left Alt as ⌥ and ⌘, and the HHKB Fn layer.",
        "keys": keys,
        "layers": [
            ("Standard", base_layer(keys, ikarosu_base)),
            ("Fn (hold either Fn)", fn_layer(keys, {
                **ikarosu_fn, "KeyQ": fn("BT", "pair"), "KeyP": fn("▶︎❚❚"), "ShiftRight": fn("ANSI", "mode on"),
            })),
            ("Control layer (hold Fn, then Control)", fn_layer(keys, {
                **{f"Digit{i}": fn(f"BT {i}") for i in range(1, 5)}, "Digit0": fn("USB"),
                "KeyHHKBLeftFunction": lang("Fn"), "KeyHHKBRightFunction": lang("Fn"), "ControlLeft": lang("Control", "layer"),
            })),
        ],
    }

    keys = hhkb_jis_ikarosu(studio=True)
    studio_thumbs = {"KeyLeftMouseButton": mod("Left click"), "KeyHHKBFunctionTwo": lang("Scroll"), "KeyRightMouseButton": mod("Right click")}
    out["ikarosu-studio"] = {
        **ikarosu_common,
        "title": "ikarosu-studio, adapted from the golden design",
        "lede": "ikarosu-studio's default keymap on the HHKB Studio JIS (1743e78): the golden bottom row and Fn layer, with Pause on Fn+P, Bluetooth pairing on Fn+Control+Q, no ANSI mode, and the pointing-stick buttons below Space (the middle one scrolls with the stick while held).",
        "keys": keys,
        "layers": [
            ("Standard", base_layer(keys, {**ikarosu_base, **studio_thumbs})),
            ("Fn (hold either Fn)", fn_layer(keys, {**ikarosu_fn, "KeyP": fn("Pause"), **studio_thumbs})),
            ("Control layer (hold Fn, then Control)", fn_layer(keys, {
                **{f"Digit{i}": fn(f"BT {i}") for i in range(1, 5)}, "Digit0": fn("USB"), "KeyQ": fn("BT", "pair"),
                "KeyHHKBLeftFunction": lang("Fn"), "KeyHHKBRightFunction": lang("Fn"), "ControlLeft": lang("Control", "layer"), **studio_thumbs,
            })),
        ],
    }

    keys = realforce_rc1_jis()
    out["ikarosu-rc1"] = {
        **ikarosu_common,
        "title": "ikarosu-rc1, the REALFORCE RC1 JIS",
        "lede": "The REALFORCE RC1 JIS with ikarosu's legends and the bottom row decided on 2026-12-11, a Windows one: Fn, Caps Lock, Win, Alt, 無変換, Space, 変換, カタカナ, Control, arrows, with Control left of A. The board hasn't arrived: key sizes are read off Topre's product photo, and the Fn layer isn't decided yet.",
        "keys": keys,
        "layers": [
            ("Standard", base_layer(keys, {
                **ikarosu_lang, **{f"F{i}": plain_fkey(i) for i in range(1, 13)},
                "CapsLock": mod("Control", True), "ControlLeft": lang("Fn"), "KeyFn": mod("Caps Lock", True),
                "MetaLeft": mod("Win"), "AltLeft": mod("Alt"), "NonConvert": lang("無変換"), "Space": mod(""),
                "Convert": lang("変換"), "ControlRight": mod("Control"),
            })),
        ],
    }
    return out


def main():
    template = open(os.path.join(HERE, "template.html"), encoding="utf-8").read()
    for name, layout in layouts().items():
        data = {"title": layout["title"], "lede": layout["lede"], "keys": layout["keys"],
                "capLegend": layout.get("cap_legend", "the US QWERTY key cap"),
                "plain": layout.get("plain", False),
                "layers": [{"name": n, "keys": l} for n, l in layout["layers"]],
                "modeA": layout.get("korean", MODE_A), "kana": KANA,
                "koLegend": layout.get("ko_legend", "JIS Korean, Mode A (Shift above)"),
                "kanaLegend": layout.get("kana_legend", "Japanese Kana (Shift above)"),
                "footer": layout.get("footer", "Mode A legends from JIS Korean's spec §3 (github.com/team-mirae/jis-korean); Kana legends are the JIS kana layout. ")}
        html = template.replace("{{TITLE}}", layout["title"]).replace("{{DATA}}", json.dumps(data, ensure_ascii=False))
        directory = layout.get("dir", "layouts")
        page = layout["path"] + ".html" if "path" in layout else f"{name}/layout.html"
        with open(os.path.join(os.path.dirname(LAYOUTS), directory, page), "w", encoding="utf-8") as f:
            f.write(html)
        print(f"{directory}/{page}")


if __name__ == "__main__":
    main()
