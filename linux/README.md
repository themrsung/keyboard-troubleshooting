# Linux

Key names: see [KEYNAMES.md](../conventions/keynames/REV1-20261025/KEYNAMES.md).

- [hidraw-root-only](hidraw-root-only/README.md): a keyboard tool finds the keyboard but can't open it; a udev
  `uaccess` rule fixes it.
- [fcitx5-hotkeys-take-language-keys](fcitx5-hotkeys-take-language-keys/README.md): Fcitx5's default hotkeys eat
  半角/全角 and an Apple keyboard's 英数 / かな.
- [jis-keys-on-linux](jis-keys-on-linux/README.md): the evdev codes of the JIS keys, and why Caps Lock is 英数
  under the `jp` layout.
- [ibus-commit-lost-at-focus-out](ibus-commit-lost-at-focus-out/README.md): IBus drops the text being composed
  when focus leaves.
