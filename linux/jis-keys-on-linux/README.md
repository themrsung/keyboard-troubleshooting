# What JIS keys send on Linux

**Status:** documented. The Apple keyboard rows are marked "to measure" in the source.

Input methods on Linux see the evdev code (Fcitx5's XKB keycode − 8; IBus's keycode), which doesn't depend on
the layout:

| Key | evdev code |
|---|---|
| 無変換 (`KeyJISMuhenkan`) | `KEY_MUHENKAN` 94 |
| 変換 (`KeyJISHenkan`) | `KEY_HENKAN` 92 |
| カタカナ/ひらがな (`KeyJISKLangKorean`) | `KEY_KATAKANAHIRAGANA` 93 (also 90, 91) |
| 英数 on an Apple JIS keyboard (`KeyJISMacEnglish`) | `KEY_HANJA` 123 *(to measure)* |
| かな on an Apple JIS keyboard (`KeyJISMacKana`) | `KEY_HANGEUL` 122 *(to measure)* |
| Caps Lock (`KeyCapsLock`) | `KEY_CAPSLOCK` 58 |
| 半角/全角 (`KeyHankakuZenkaku`) | `KEY_GRAVE` 41, or `KEY_ZENKAKUHANKAKU` 85 |

Two surprises:

- **Under the `jp` layout, Caps Lock alone is 英数** (`Eisu_toggle`) and doesn't change the lock;
  ⇧+Caps Lock (`KeyUniversalShift`, `KeyCapsLock`) is Caps Lock.
- **An input method can't set the Caps Lock lock** on Linux (Wayland has no way to), so a Caps Lock that an
  input method uses for something else still flips the lock and its light.

Sources: [bada-linux `docs/spec.md`](https://github.com/team-mirae/bada-linux/blob/18a786e4547393210c275219f62671b3aad8a2cc/docs/spec.md) (commit [`771ee9b`](https://github.com/team-mirae/bada-linux/commit/771ee9b817c8e89b0428a5d084d81ece34596a08)), §4 and §5; [bada `harness/linux/README.md`](https://github.com/team-mirae/bada/blob/e6f5cd2be177986dc1dfcfd614ff7ee5b64fc39e/harness/linux/README.md) (commit [`849555c`](https://github.com/team-mirae/bada/commit/849555c47658880ca0e4721fbc92e1e2f41920a7)).

Platform: Linux, Fcitx5 5.1.23 and IBus 1.5.32; tested by hand on Arch Linux with sway 1.12 and a JIS keyboard.
