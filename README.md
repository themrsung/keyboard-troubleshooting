# keyboard-troubleshooting

Notes on keyboard problems, firmware quirks and layout setups, each with what was tried, what was
measured and what works. Most come from setting up keyboards for
[JIS Korean](https://github.com/team-mirae/jis-korean), a Korean input method built around JIS
keyboards, on macOS: getting カタカナ, 英数, かな, ¥ and ろ onto keyboards that don't have them.

Each issue, suggestion or proposal has its own folder inside its category. Before contributing,
read [CONTRIBUTING.md](CONTRIBUTING.md).
AI agents reading or adding to the repository: see [CLAUDE.md](CLAUDE.md) (also `AGENTS.md` and `GEMINI.md`).

Keys are named after the repository's conventions in [conventions/](conventions/README.md): each key
has one canonical name, such as `KeyJISKatakanaHiragana` for the カタカナ key, listed in
[KEYNAMES.md](conventions/keynames/REV2-20261211/KEYNAMES.md).

## conventions/ — conventions

The conventions this repository follows, one versioned folder per convention. So far:
[keynames](conventions/keynames/REV2-20261211/KEYNAMES.md), what each key is called (REV2-20261211),
also as data for code in JavaScript, TypeScript and Java. [Index](conventions/README.md).

## hhkb/ — HHKB

- [fn-layer-is-firmware-only](hhkb/fn-layer-is-firmware-only/README.md): the HHKB's Fn never reaches
  the computer, so a remapper can't move it; it can only build a second Fn layer of its own.
- [studio-jis-stored-as-ansi](hhkb/studio-jis-stored-as-ansi/README.md): a JIS HHKB stored by
  macOS as ANSI, so the keys that need a JIS keyboard type are lost.
- key-legends: every key's plain, Shift and Fn output on macOS in Mac Mode, for the
  [JIS](hhkb/key-legends/hhkb-jis.md) Hybrid Type S and the [US](hhkb/key-legends/hhkb-us.md)
  Professional BT.
- HHKB Hybrid firmware, PFU's and custom: [installing it](hhkb/hybrid-firmware-update/README.md) (E0–E3, the
  `.hfb` file, the tool refusing the next file as "old"), [ways back to stock](hhkb/hybrid-ways-back-to-stock/README.md),
  [the tool stuck at "Reading the keyboard information..."](hhkb/keymap-tool-stuck-reading/README.md),
  [tools locking each other out](hhkb/one-tool-at-a-time/README.md),
  [Bluetooth pairing order](hhkb/bluetooth-pairing-order/README.md),
  [what macOS does differently with custom firmware](hhkb/custom-firmware-and-macos/README.md), and
  [DIP switches resetting the keymap](hhkb/dip-switches-and-keymap/README.md).
- [studio-firmware-update](hhkb/studio-firmware-update/README.md): the HHKB Studio's updater, and why its ROM
  DFU erases everything.

[Index](hhkb/README.md).

## topre/ — Topre (REALFORCE)

REALFORCE CONNECT's vendor protocol (interface 2; a remap is live before you save), why CONNECT ONLINE refuses
a keyboard, the `.rfb` file and what CONNECT checks before installing it, and a Caps Lock LED that goes dark when
Karabiner-Elements ignores the keyboard. [Index](topre/README.md).

## linux/ — Linux

A keyboard tool that can't open the keyboard (`hidraw` and a udev rule), Fcitx5's default hotkeys eating 半角/全角
and an Apple keyboard's 英数 / かな, the evdev codes of the JIS keys, and IBus losing text at focus out.
[Index](linux/README.md).

## via/ — VIA

- [any-key-rejects-layer-tap](via/any-key-rejects-layer-tap/README.md): VIA's Any key wouldn't
  take `LT(x,y)` for a Hansung keyboard; writing the keycode over raw HID worked.
- [raw-hid-keymap-editing](via/raw-hid-keymap-editing/README.md): `viahid`, a small macOS tool
  that reads and writes a VIA keyboard's keymap without the VIA app.
- [keycap-legend-language-and-jis](via/keycap-legend-language-and-jis/README.md): an ANSI board
  started working as JIS on macOS right after VIA's keycap legend language was set to Japanese.

## qmk/ — QMK keycodes

- [japanese-keycodes-on-macos](qmk/japanese-keycodes-on-macos/README.md): which of QMK's Japanese
  and language keycodes macOS acts on, and which it drops.
- [lang-keycode-names](qmk/lang-keycode-names/README.md): `KC_HANJ`, `KC_HAEN` and `KC_KANA` are
  named for Korean and Windows, and arrive on a Mac as 英数, かな and カタカナ.

## hansung/ — Hansung (한성컴퓨터) keyboards

- [mod-tap-rshift-bug](hansung/mod-tap-rshift-bug/README.md): mod-tap keys add right Shift and
  send the modifier and the tap key together on every press. Layer-tap is fine.
- [web-driver-internals](hansung/web-driver-internals/README.md): what Hansung's web driver
  (app.superstore.co.kr) is built on: VIA's raw-HID protocol with vendor commands.
- [via-definition-magnetox-xf](hansung/via-definition-magnetox-xf/README.md): a VIA definition for
  the TFG Magnetox XF, converted from Hansung's own, and the converter.

## spm-works/ — SPM Works (MONGDOL, SPM)

- [slow-file-downloads-from-spm-works-website](spm-works/slow-file-downloads-from-spm-works-website/README.md):
  downloads come from a Synology QuickConnect share, probably a NAS without a CDN. Expect them to
  be slow; agents shouldn't retry in a loop, and should hand the link to a human if `curl` fails.
- [al21w-factory-reset](spm-works/al21w-factory-reset/README.md): resetting the AL21W numpad's
  keymap over VIA, and the hardware reset: hold Fn + 0 for about 3 seconds.

## keychron/ — Keychron

- [nape-pro-usb-settings](keychron/nape-pro-usb-settings/README.md): the Nape Pro trackball's
  buttons, DPI, ball orientation and gestures, read and written over USB without Keychron Launcher.

## layouts/ — layout proposals

- [us-ansi-104-key-to-jis](layouts/us-ansi-104-key-to-jis/README.md): a full-size US board (TFG
  Magnetox XF) with JIS's keys in firmware alone, no mod-tap.
- [us-ansi-104-key-to-jis-with-lt](layouts/us-ansi-104-key-to-jis-with-lt/README.md): the same on a
  Keychron C2 Pro, with カタカナ and 英数 on a tap of the left Fn and the left ⌘.
- [us-ansi-87-key-to-jis](layouts/us-ansi-87-key-to-jis/README.md): a tenkeyless US board (MONGDOL
  87) with JIS's keys in firmware, tap vs hold on two layers.
- [numpad-numbers](layouts/numpad-numbers/README.md): a numpad (SPM AL21W) as a number input
  device: Backspace for Num Lock, and Esc, =, Tab and Fn on the top row.
- [hhkb-pro-bt-us-to-jis](layouts/hhkb-pro-bt-us-to-jis/README.md): an HHKB Professional BT (US)
  with JIS's keys through Karabiner-Elements.
- [macbook-us-to-jis](layouts/macbook-us-to-jis/README.md): a MacBook's built-in US keyboard with
  JIS's keys through Karabiner-Elements.
- [macbook-jis-to-hhkb](layouts/macbook-jis-to-hhkb/README.md): a MacBook's built-in JIS keyboard
  with the HHKB Fn layer on Caps Lock (カタカナ on a tap) and on 🌐, through Karabiner-Elements.

## layouts-windows-ko-kr/ — layout proposals for Windows (ko-KR)

- [windows-104-key-golden](layouts-windows-ko-kr/windows-104-key-golden/README.md): the golden
  layout for Windows with the Microsoft IME Korean, in progress, on a full-size board (Keychron C2
  Pro), from the Windows defaults up. [Principles](layouts-windows-ko-kr/PRINCIPLES.md).

## layouts-hhkb-us-mac-rev2/ — an HHKB US on a Mac, rev2

- [hhkb-us-mac-golden-rev2](layouts-hhkb-us-mac-rev2/hhkb-us-mac-golden-rev2/README.md): the
  measured HHKB Professional BT (US) with one Karabiner-Elements rule: カタカナ, 英数 and かな on a
  tap of left ◇, left ◆ and right ◆, ろ on right Shift and ¥ on `` ` ``.

## layouts-ikarosu/ — key legends for ikarosu keyboards

- [LEGENDS](layouts-ikarosu/LEGENDS.md): every key of ikarosu's default keymap (HHKB Hybrid Type-S
  JIS, the golden design) under JIS QWERTY, Korean 2-set and Japanese Kana, with its Fn layer, and
  where the HHKB Studio and REALFORCE RC1 ports differ.

## layouts-mobile-korean-flick/ — a Korean flick keyboard for phones

- [korean-flick-golden](layouts-mobile-korean-flick/korean-flick-golden/README.md): the golden
  layout, a Korean 12-key flick keyboard in Gboard's 12-key frame, with A (QWERTY) and 1 (JIS
  symbols) layers, typeable in the browser.
  [Candidates](layouts-mobile-korean-flick/README.md#candidates) it was picked from, including 천지인
  and 나랏글 for reference. [Principles](layouts-mobile-korean-flick/PRINCIPLES.md).

## configfiles/ — configuration files for specific keyboards

- [keychron-c2-pro-us-ansi-to-jis](configfiles/keychron-c2-pro-us-ansi-to-jis/README.md): a
  Keychron C2 Pro's VIA keymap, the macOS layout on the Mac side of its switch and the Windows
  golden layout on the Windows side.
- [hhkb-studio-jis](configfiles/hhkb-studio-jis/README.md): the golden layout's HHKB Studio
  profile, with Back and Forward (⌘[ / ⌘]) on Fn2 + 英数 / かな, and a one-handed option with
  ⌘ shortcuts, app and tab switching on Fn2.
- [realforce-compact-jis](configfiles/realforce-compact-jis/README.md): a Karabiner-Elements rule
  for a RealForce Compact (JIS), with Control left of A and one key per language along the bottom
  row. [Index](configfiles/README.md).

## utils/ — tools

- [windows-tester](utils/windows-tester/README.md): a Mac app that shows keys as Windows receives
  them and simulates the Microsoft IME Korean, for trying Windows layouts without Windows.
- [hhkb-studio-profiles](utils/hhkb-studio-profiles/README.md): splits an HHKB Studio Keymap Tool
  file into its four profiles, or merges profiles into one, filling the rest with PFU's factory
  keymap.
- [keyboard-health-check](utils/keyboard-health-check/README.md): a Mac app that logs every key
  down and up on full-size US, ISO and JIS boards drawn on screen, to find dead, chattering or stuck
  switches.
- [key-groups](utils/key-groups/README.md): a Mac app that makes several keys act as one: a
  bar on two switches stays down until the last is released (OR), or AND, XOR, exactly one, or N
  of M. Try it in its window with any keys; system-wide needs Accessibility.
- [typing-robot](utils/typing-robot/README.md): asks which finger you type each letter with and how
  big your hands are, builds a robot that types the same way on a VIA board (the GUTS WECAT4 by
  default), and searches for easier letter layouts under constraints such as no row changes.

## macos-input-method/ — macOS input methods (InputMethodKit)

From [JIS Korean](https://github.com/team-mirae/jis-korean)'s macOS shell: an input method that
stops launching after a reinstall, fields committing bare jamo in Chrome, the カタカナ key macOS
discards, 英数 going to ABC, making 英数 and かな run your own code without Karabiner, switch keys
in iTerm and after login, signing and permissions, TIS calls on macOS 27, Keyboard Viewer and the
menu-bar badge, and diagnostic gotchas. Later, from jis-moonshot, bada and hhkb-ekj-trilingual: HID reports an
input method's process doesn't get, ⌘C read as ⌘ㅊ, and input source switches from a script that miss 1 in 100.
[Index](macos-input-method/README.md).

## windows-tsf/ — Windows TSF text input processors

From [FKeyIME](https://github.com/themrsung/fkeyime) and JIS Korean's Windows shell: apps that
keep an old TIP, sign-in starting on the Microsoft IME, Settings not listing the TIP, the IMM
compatibility layer and Korean compositions, keys lost between `OnTestKeyDown` and `OnKeyDown`,
modifier taps a TIP never sees, LANG1/LANG2 per layout, an AutoHotkey hook taking the F-keys,
password fields, Parsec, and development pitfalls. Later, from bada for Windows (a TIP listed under ja-JP):
カタカナ presses taken for repeats, a ja-JP TIP's commit arriving after the next key, Korean shown as boxes in
Notepad, sandboxed apps that can't read the settings, and TSF not starting over SSH.
[Index](windows-tsf/README.md).

## mozc/ — Mozc as a conversion server

From FKeyIME: the server's watch dog aborting it, running it outside Mozc's sandbox, building Mozc
with Bazel on Windows, and learning that changes test results. [Index](mozc/README.md).

## hardware/ — hardware met while debugging input methods

A keyboard resting on a laptop's keys (hypothesis), a USB mouse behind a USB-C dock, a
hall-effect keyboard that stopped working behind a USB hub, macOS's volume keys unmuting only
when the volume changes, and an HHKB Studio not seen behind a Thunderbolt dock that had lost its
USB 2.0 side; and Keyboard Setup Assistant unable to identify a keyboard that Karabiner-Elements
is modifying.
[Index](hardware/README.md).

## digests/ — what changed across the keyboard repositories

- [2026-11-02-last-36-hours](digests/2026-11-02-last-36-hours/README.md): every commit in the
  keyboard repositories from 2026-10-31 22:08 to 2026-11-02 10:08 (UTC+9), with findings and fixes:
  an unsigned macOS input method that types nothing, sandboxed Windows apps that can't read TIP
  settings, classic controls showing one character of a composition, US ANSI symbols in JIS
  password fields, and more. Hardware that the commits don't record is marked "not recorded".

How a digest is collected, checked and laid out, for the AI agents that write them:
[Index and standard](digests/README.md).

## testers/

People who can test on their own hardware, with what they have:
[themrsung](testers/themrsung.md).

## Background: keyboard types on macOS

macOS stores a type for each keyboard it has seen, in `/Library/Preferences/com.apple.keyboardtype`
(`product-vendor-country` = 40 ANSI, 41 ISO, 42 JIS), set by Keyboard Setup Assistant (System
Settings → Keyboard → Change Keyboard Type…). The type decides how macOS reads keys that differ
between the families: on a keyboard stored as ANSI, the JIS-only keys (¥ `0x89`, ろ `0x87`) can be
dropped. A keyboard modified by Karabiner-Elements reaches macOS through Karabiner's virtual
keyboard (`593-1452-0`), which has a type of its own; Karabiner's "Virtual Keyboard: JIS" setting
doesn't set it.

```sh
defaults read /Library/Preferences/com.apple.keyboardtype
sudo defaults write /Library/Preferences/com.apple.keyboardtype keyboardtype -dict-add "593-1452-0" -int 42
```

Keyboard Setup Assistant asks for the key right of the left Shift and the key left of the right
Shift. Pressing Z and then ろ makes it pick JIS, which is how a remapped ANSI board with ろ on a
layer gets stored as JIS. Built-in keyboards have no entry and take their type from the hardware.
If the keyboard is turned on in Karabiner-Elements' Devices settings, the assistant can't
identify it: turn it off there first (no restart needed), run the assistant, then turn it back on
([hardware/setup-assistant-behind-karabiner](hardware/setup-assistant-behind-karabiner/README.md)).
