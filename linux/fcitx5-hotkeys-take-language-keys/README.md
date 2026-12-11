# Fcitx5 eats 半角/全角 and an Apple keyboard's 英数 / かな

**Status:** fixed by removing Fcitx5's default hotkeys.

With a Japanese or Korean input method under Fcitx5, 半角/全角 (`KeyHankakuZenkaku`) never reached the input
method, and neither did an Apple JIS keyboard's 英数 (`KeyJISMacEnglish`) and かな (`KeyJISMacKana`).

Cause: Fcitx5's default hotkeys take them first. `Zenkaku_Hankaku` is a default for Trigger Input Method, and
`Hangul` / `Hangul_Hanja` for Activate / Deactivate. An Apple keyboard's 英数 and かな are HID LANG2 / LANG1,
which Linux names after the Korean keys, so under the `jp` layout they arrive as `Hangul_Hanja` / `Hangul`.

Fix: in `fcitx5-configtool`, Global Options → Hotkey, remove `Zenkaku_Hankaku` from Trigger Input Method and
`Hangul` / `Hangul_Hanja` from Activate / Deactivate.

Measured in automated tests that drive a real Fcitx5 (5.1.23): with the hotkeys on, 半角/全角 never reached the
input method. Source: [bada-linux `docs/spec.md`](https://github.com/team-mirae/bada-linux/blob/18a786e4547393210c275219f62671b3aad8a2cc/docs/spec.md) (commit [`771ee9b`](https://github.com/team-mirae/bada-linux/commit/771ee9b817c8e89b0428a5d084d81ece34596a08)), §1.1 and §4.

Platform: Arch Linux, Fcitx5 5.1.23.
