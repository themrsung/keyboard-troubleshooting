# ikarosu layouts

Key legends for keyboards running [ikarosu](https://github.com/team-mirae/ikarosu) and its ports, under three
input layouts: JIS QWERTY, Korean 2-set (두벌식) and Japanese Kana. The golden design is ikarosu's own default
keymap on the HHKB Hybrid Type-S JIS; the other boards are adapted from it.

| Layout | Keyboard | Firmware | Drawing |
|---|---|---|---|
| [Golden](LEGENDS.md) | HHKB Hybrid Type-S JIS: **the golden design** | ikarosu 1.1.1, default keymap | [light](ikarosu-golden/layout-light.png), [dark](ikarosu-golden/layout-dark.png), [HTML](ikarosu-golden/layout.html) |
| [HHKB Studio](LEGENDS.md#hhkb-studio-ikarosu-studio) | HHKB Studio JIS | [ikarosu-studio](https://github.com/team-mirae/ikarosu-studio), default keymap | [light](ikarosu-studio/layout-light.png), [dark](ikarosu-studio/layout-dark.png), [HTML](ikarosu-studio/layout.html) |
| [REALFORCE RC1](LEGENDS.md#realforce-rc1-jis-ikarosu-rc1) | REALFORCE RC1 JIS (not here yet) | ikarosu-rc1, default keymap (Fn layer not decided yet) | [light](ikarosu-rc1/layout-light.png), [dark](ikarosu-rc1/layout-dark.png), [HTML](ikarosu-rc1/layout.html) |

The drawings come from the same renderer as the macOS ones
([layouts/render](../layouts/README.md#the-drawings)): the JIS cap top left, Korean 2-set bottom left and
Japanese Kana bottom right, Shift above each. The PNGs were made on Linux with Chrome's headless shell, with the
same window width, scale and theme switch as `render.sh`, so their heights can differ slightly from the Mac ones.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="ikarosu-golden/layout-dark.png">
  <img alt="ikarosu's golden design on the HHKB Hybrid Type-S JIS: each key with its JIS cap, Korean 2-set and Japanese Kana legends, on the Standard, Fn and Control layers" src="ikarosu-golden/layout-light.png">
</picture>

Unlike [`layouts/`](../layouts/README.md), which turns 半/全 into カタカナ for
[JIS Korean](https://github.com/team-mirae/jis-korean), ikarosu keeps every key as printed: 半角/全角 sends
半角/全角, and カタカナ sends カタカナ. Each language key sends one keycode of its own, and the operating
system or [bada](https://github.com/team-mirae/bada) picks the input source for it.

## Key names

The legends call keys by their caps. Their
[canonical names](../conventions/keynames/REV2-20261211/KEYNAMES.md) are given per key in
[LEGENDS.md](LEGENDS.md), as the name of what the key sends. Ones that read differently from the cap:

| Cap | Sends | Canonical name |
|---|---|---|
| Fn (golden, Studio) | `MO(1)` | `KeyMomentaryLayerOne` |
| 半角/全角 | `KC_GRV` | `KeyHankakuZenkaku` |
| カタカナ | `KC_INT2` | `KeyJISKatakanaHiragana` |
| ◇ / left Alt / right Alt (golden, Studio) | Option / Command / right Option | `KeyLeftAuxiliary` / `KeyLeftPrimary` / `KeyRightAuxiliary` |
| ¥ | `KC_INT3` | `KeyLongKatakana` |
| @ / [ / ; / : / ] (by position) | | `KeyDakuten` / `KeyHandakuten` / `KeyRe` / `KeyKe` / `KeyMu` |
