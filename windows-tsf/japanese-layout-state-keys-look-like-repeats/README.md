# カタカナ works once, then its later presses do nothing

**Status:** fixed in bada for Windows. Measured with injected keys; a physical key held down is still to measure.

A text service listed under Japanese, with Windows' Japanese keyboard layout, handled カタカナ (`KeyJISKLangKorean`)
the first time and ignored it after that. A Caps Lock toggle switched only once.

Cause: the Japanese layout never releases its state keys. カタカナ goes down as `VK_DBE_HIRAGANA`, and the only
key-up is a synthesized `VK_DBE_ALPHANUMERIC`, sent before the press. So every later press arrives with lParam
bit 30 ("already down") set, and a TIP that skips auto-repeats takes it for one.

Fix: never treat a press of `VK_DBE_ALPHANUMERIC`, `VK_DBE_KATAKANA` or `VK_DBE_HIRAGANA` as a repeat.

Source: [bada-windows `docs/tsf-notes.md`](https://github.com/team-mirae/bada-windows/blob/8e777fd4cee5715179c8e9df27668ea2abfbc53c/docs/tsf-notes.md), "First type test (2026-11-11)" (commit [`8279e35`](https://github.com/team-mirae/bada-windows/commit/8279e35cd35d9db2d565fc80aec1c805c8a33279)).

Platform: Windows 11 Pro build 26200, ja-JP text service, injected keys.
