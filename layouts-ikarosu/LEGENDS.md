# ikarosu key legends: JIS QWERTY, Korean 2-set, Japanese Kana

What each key of an [ikarosu](https://github.com/team-mirae/ikarosu) keyboard types under three input
layouts, with its Fn layer. Left to right, row by row from top to bottom. The golden design is ikarosu's
default keymap on the HHKB Hybrid Type-S JIS; the [HHKB Studio](#hhkb-studio-ikarosu-studio) and the
[REALFORCE RC1](#realforce-rc1-jis-ikarosu-rc1) sections list only where they differ from it.

**Status:** drawn from the firmware sources, not typed out on a board. The keymap is ikarosu's default
([`main-keymap.json`](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/recovery/keymap/main-keymap.json)
at `fa0d669`, 2026-12-06, last changed in
[`526aec1`](https://github.com/team-mirae/ikarosu/commit/526aec140fb415a6d16c259a6c79c47b5823bce3), firmware
1.1.1). A keyboard keeps the keymap saved in Vial across firmware installs, so a board that was edited may not
match this. The Korean 2-set and Japanese Kana legends are the standard layouts.

## Reading the tables

- **Key** is the keycap. **Name** is the [canonical name](../conventions/keynames/REV2-20261211/KEYNAMES.md)
  of what the key sends by default, not of its position: the 半角/全角 cap sends `KeyHankakuZenkaku`, and the
  カタカナ cap sends `KeyJISKatakanaHiragana` (`KC_INT2`; REV1 called it `KeyJISKLangKorean`).
- **JIS QWERTY**, **Korean 2-set** and **Japanese Kana** give the legend typed alone, then with Shift, each in
  its own code span: `` `1` `!` `` is 1, and ! with Shift. One span means Shift types the same, or nothing of
  its own. Keys that type no character (Esc, the language keys, modifiers) have the cap's legend in all three.
- **The host reads the board as JIS.** macOS does by itself (it keeps a keyboard type per keyboard). On a host
  set to the US layout, such as Windows with the Korean 2-set layout, turn on ikarosu's
  [ANSI mode](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/docs/ansi-mode.md)
  (Fn+RShift) and the JIS symbols below are what it types.
- **Fn** and **Fn name** are what the key sends with either Fn held. An empty Fn name is ▽, passthrough
  (`KeyPassthrough`).

## Number Row

| Key | Name | JIS QWERTY | Korean 2-set | Japanese Kana | Fn | Fn name |
|---|---|---|---|---|---|---|
| Esc | `KeyEscape` | `Esc` | `Esc` | `Esc` | Power | `KeySystemPower` |
| 1 | `KeyOne` | `1` `!` | `1` `!` | `ぬ` | F1 | `KeyFunctionOne` |
| 2 | `KeyTwo` | `2` `"` | `2` `"` | `ふ` | F2 | `KeyFunctionTwo` |
| 3 | `KeyThree` | `3` `#` | `3` `#` | `あ` `ぁ` | F3 | `KeyFunctionThree` |
| 4 | `KeyFour` | `4` `$` | `4` `$` | `う` `ぅ` | F4 | `KeyFunctionFour` |
| 5 | `KeyFive` | `5` `%` | `5` `%` | `え` `ぇ` | F5 | `KeyFunctionFive` |
| 6 | `KeySix` | `6` `&` | `6` `&` | `お` `ぉ` | F6 | `KeyFunctionSix` |
| 7 | `KeySeven` | `7` `'` | `7` `'` | `や` `ゃ` | F7 | `KeyFunctionSeven` |
| 8 | `KeyEight` | `8` `(` | `8` `(` | `ゆ` `ゅ` | F8 | `KeyFunctionEight` |
| 9 | `KeyNine` | `9` `)` | `9` `)` | `よ` `ょ` | F9 | `KeyFunctionNine` |
| 0 | `KeyZero` | `0` | `0` | `わ` `を` | F10 | `KeyFunctionTen` |
| - | `KeyHo` | `-` `=` | `-` `=` | `ほ` | F11 | `KeyFunctionEleven` |
| ^ | `KeyHe` | `^` `~` | `^` `~` | `へ` | F12 | `KeyFunctionTwelve` |
| ¥ | `KeyLongKatakana` | `¥` `\|` | `¥` `\|` | `ー` | Insert | `KeyInsert` |
| BS | `KeyDeleteLeft` | `BS` | `BS` | `BS` | Delete | `KeyDeleteRight` |

## Q Row

| Key | Name | JIS QWERTY | Korean 2-set | Japanese Kana | Fn | Fn name |
|---|---|---|---|---|---|---|
| Tab | `KeyTab` | `Tab` | `Tab` | `Tab` | Caps Lock | `KeyCapsLock` |
| Q | `KeyQ` | `q` `Q` | `ㅂ` `ㅃ` | `た` | Bluetooth: start pairing the connected device, or the last one used | `KeyKeyboardHardwareControl` |
| W | `KeyW` | `w` `W` | `ㅈ` `ㅉ` | `て` | ▽ | |
| E | `KeyE` | `e` `E` | `ㄷ` `ㄸ` | `い` `ぃ` | ▽ | |
| R | `KeyR` | `r` `R` | `ㄱ` `ㄲ` | `す` | ▽ | |
| T | `KeyT` | `t` `T` | `ㅅ` `ㅆ` | `か` | ▽ | |
| Y | `KeyY` | `y` `Y` | `ㅛ` | `ん` | ▽ | |
| U | `KeyU` | `u` `U` | `ㅕ` | `な` | ▽ | |
| I | `KeyI` | `i` `I` | `ㅑ` | `に` | Print Screen | `KeyPrintScreen` |
| O | `KeyO` | `o` `O` | `ㅐ` `ㅒ` | `ら` | Scroll Lock | `KeyScrollLock` |
| P | `KeyP` | `p` `P` | `ㅔ` `ㅖ` | `せ` | Play/Pause | `KeyMediaPlayPause` |
| @ | `KeyDakuten` | `@` `` ` `` | `@` `` ` `` | `゛` | ↑ | `KeyUpArrow` |
| [ | `KeyHandakuten` | `[` `{` | `[` `{` | `゜` `「` | ▽ | |
| Enter | `KeyISOEnter` | `Enter` | `Enter` | `Enter` | Keypad Enter | `KeyNumpadEnter` |

## A Row

| Key | Name | JIS QWERTY | Korean 2-set | Japanese Kana | Fn | Fn name |
|---|---|---|---|---|---|---|
| Control | `KeyLeftControl` | `Control` | `Control` | `Control` | the Control layer (below) | `KeyMomentaryLayerTwo` |
| A | `KeyA` | `a` `A` | `ㅁ` | `ち` | Volume Down | `KeyVolumeDown` |
| S | `KeyS` | `s` `S` | `ㄴ` | `と` | Volume Up | `KeyVolumeUp` |
| D | `KeyD` | `d` `D` | `ㅇ` | `し` | Mute | `KeyMute` |
| F | `KeyF` | `f` `F` | `ㄹ` | `は` | Eject | `KeyEject` |
| G | `KeyG` | `g` `G` | `ㅎ` | `き` | ▽ | |
| H | `KeyH` | `h` `H` | `ㅗ` | `く` | Keypad * | `KeyNumpadMultiply` |
| J | `KeyJ` | `j` `J` | `ㅓ` | `ま` | Keypad / | `KeyNumpadDivide` |
| K | `KeyK` | `k` `K` | `ㅏ` | `の` | Home | `KeyHome` |
| L | `KeyL` | `l` `L` | `ㅣ` | `り` | Page Up | `KeyPageUp` |
| ; | `KeyRe` | `;` `+` | `;` `+` | `れ` | ← | `KeyLeftArrow` |
| : | `KeyKe` | `:` `*` | `:` `*` | `け` | → | `KeyRightArrow` |
| ] | `KeyMu` | `]` `}` | `]` `}` | `む` `」` | ▽ | |

## Z Row

| Key | Name | JIS QWERTY | Korean 2-set | Japanese Kana | Fn | Fn name |
|---|---|---|---|---|---|---|
| Shift | `KeyLeftShift` | `Shift` | `Shift` | `Shift` | ▽ | |
| Z | `KeyZ` | `z` `Z` | `ㅋ` | `つ` `っ` | ▽ | |
| X | `KeyX` | `x` `X` | `ㅌ` | `さ` | ▽ | |
| C | `KeyC` | `c` `C` | `ㅊ` | `そ` | ▽ | |
| V | `KeyV` | `v` `V` | `ㅍ` | `ひ` | ▽ | |
| B | `KeyB` | `b` `B` | `ㅠ` | `こ` | ▽ | |
| N | `KeyN` | `n` `N` | `ㅜ` | `み` | Keypad + | `KeyNumpadPlus` |
| M | `KeyM` | `m` `M` | `ㅡ` | `も` | Keypad − | `KeyNumpadMinus` |
| , | `KeyNe` | `,` `<` | `,` `<` | `ね` `、` | End | `KeyEnd` |
| . | `KeyRu` | `.` `>` | `.` `>` | `る` `。` | Page Down | `KeyPageDown` |
| / | `KeyMe` | `/` `?` | `/` `?` | `め` `・` | ↓ | `KeyDownArrow` |
| ろ | `KeyRo` | `\` `_` | `\` `_` | `ろ` | ▽ | |
| ↑ | `KeyUpArrow` | `↑` | `↑` | `↑` | Right Shift | `KeyRightShift` |
| Shift | `KeyRightShift` | `Shift` | `Shift` | `Shift` | ANSI mode on | `KeyKeyboardHardwareControl` |

On macOS, ろ types _ even without Shift: the cap's \ is a PC legend
([measured on the stock HHKB JIS](../hhkb/key-legends/hhkb-jis.md#z-row)).

## Modifier Row

| Key | Name | JIS QWERTY | Korean 2-set | Japanese Kana | Fn | Fn name |
|---|---|---|---|---|---|---|
| Fn | `KeyMomentaryLayerOne` | `Fn` | `Fn` | `Fn` | ∈ | `KeyMomentaryLayerOne` |
| 半角/全角 | `KeyHankakuZenkaku` | `半角/全角` | `半角/全角` | `半角/全角` | ▽ | |
| ◇ | `KeyLeftAuxiliary` | `⌥` | `⌥` | `⌥` | ▽ | |
| Alt | `KeyLeftPrimary` | `⌘` | `⌘` | `⌘` | ▽ | |
| 英数 | `KeyJISMacEnglish` | `英数` | `英数` | `英数` | ▽ | |
| Space | `KeySpacebar` | `Space` | `Space` | `Space` | ▽ | |
| かな | `KeyJISMacKana` | `かな` | `かな` | `かな` | ▽ | |
| カタカナ | `KeyJISKatakanaHiragana` | `カタカナ` | `カタカナ` | `カタカナ` | ▽ | |
| Alt | `KeyRightAuxiliary` | `⌥` | `⌥` | `⌥` | ▽ | |
| Fn | `KeyMomentaryLayerOne` | `Fn` | `Fn` | `Fn` | ∈ | `KeyMomentaryLayerOne` |
| ← | `KeyLeftArrow` | `←` | `←` | `←` | Delete | `KeyDeleteRight` |
| ↓ | `KeyDownArrow` | `↓` | `↓` | `↓` | Right ⌘ | `KeyRightPrimary` |
| → | `KeyRightArrow` | `→` | `→` | `→` | Right Control | `KeyRightControl` |

◇ and the left Alt are Option and Command, as on a Mac, and the right Alt is the right Option. Every language
key is its own key: 半角/全角, 英数, かな and カタカナ each send one keycode on every layer, and the operating
system or [bada](https://github.com/team-mirae/bada) decides which input source each one selects.

## Control layer (Fn, then Control)

Hold Fn, then Control. Releasing Fn first keeps the layer until Control is released. Every other key is ▽.

| Key | Does | Name |
|---|---|---|
| 1, 2, 3, 4 | Bluetooth device 1–4 | `KeyKeyboardHardwareControl` |
| 0 | Output to USB | `KeyKeyboardHardwareControl` |

## HHKB Studio (ikarosu-studio)

The default keymap of [ikarosu-studio](https://github.com/team-mirae/ikarosu-studio) at
[`1743e78`](https://github.com/team-mirae/ikarosu-studio/blob/1743e7830fd7ee5c8a04cfc2cf692f6a2322de63/docs/spec/keymap.md#default-keymap)
(2026-12-11), whose bottom row was set to match the golden one that day. Whether the Studio on the desk
shows it isn't recorded: its firmware was flashed before that commit, and ikarosu-studio uses the keymap
stored in the keyboard when there is one. Every key in the tables above types the same; these differ:

| Key | Golden (Hybrid) | Studio |
|---|---|---|
| Fn+Q | Bluetooth: start pairing | ▽ (Q); pairing is Fn+Control+Q |
| Fn+P | Play/Pause (`KeyMediaPlayPause`) | Pause (`KeyPause`) |
| Fn+Control | the Control layer, layer 2 (`KeyMomentaryLayerTwo`) | the Control layer, layer 3 (`KeyMomentaryLayerThree`) |
| Fn+Control+Q | ▽ | Bluetooth: start pairing (`KeyKeyboardHardwareControl`) |
| Fn+right Shift | ANSI mode on | ▽: ikarosu-studio has no ANSI mode |
| Left / middle / right thumb button | (no such keys) | left click (`KeyLeftMouseButton`) / scroll while held, layer 2 (`KeyMomentaryLayerTwo`) / right click (`KeyRightMouseButton`), on every layer |
| Gesture pads | (no such keys) | ↑ ↓, ← →, wheel ← → and wheel ↑ ↓, at stock's positions |

Layer 2 on the Studio is the Scroll layer: every key is ▽, and the pointing stick scrolls instead of moving
the pointer.

## REALFORCE RC1 JIS (ikarosu-rc1)

ikarosu-rc1's default, as decided by the user on 2026-12-11. The board is ordered and hasn't arrived, so
nothing here is tested, and the drawing's key sizes are read off Topre's product photo of the RC1 JIS (82 keys).
Every other key keeps its RC1 JIS cap and the golden design's Korean 2-set and Japanese Kana legends, and F1–F12
are plain F-keys. Unlike the golden row, it is a Windows bottom row: 無変換 and 変換 in place of 英数 and かな, Win and
Alt in place of Option and Command, Caps Lock next to Fn, and Control right of カタカナ.

| Key | Name | JIS QWERTY | Korean 2-set | Japanese Kana |
|---|---|---|---|---|
| Control, left of A | `KeyLeftControl` | `Control` | `Control` | `Control` |

Bottom row, left to right:

| Key | Name | JIS QWERTY | Korean 2-set | Japanese Kana |
|---|---|---|---|---|
| Fn | `KeyMomentaryNextLayer` | `Fn` | `Fn` | `Fn` |
| Caps Lock | `KeyCapsLock` | `Caps Lock` | `Caps Lock` | `Caps Lock` |
| Win | `KeyLeftPrimary` | `Win` | `Win` | `Win` |
| Alt | `KeyLeftAuxiliary` | `Alt` | `Alt` | `Alt` |
| 無変換 | `KeyJISMuhenkan` | `無変換` | `無変換` | `無変換` |
| Space | `KeySpacebar` | `Space` | `Space` | `Space` |
| 変換 | `KeyJISHenkan` | `変換` | `変換` | `変換` |
| カタカナ | `KeyJISKatakanaHiragana` | `カタカナ` | `カタカナ` | `カタカナ` |
| Control | `KeyRightControl` | `Control` | `Control` | `Control` |
| ← | `KeyLeftArrow` | `←` | `←` | `←` |
| ↓ | `KeyDownArrow` | `↓` | `↓` | `↓` |
| → | `KeyRightArrow` | `→` | `→` | `→` |

What Fn reaches on the RC1 isn't recorded yet.
