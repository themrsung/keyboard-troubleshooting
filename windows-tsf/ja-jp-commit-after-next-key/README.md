# Classic apps get the next key before the text that was just committed

**Status:** fixed (53 of 54 typing cases pass) except for `VK_PACKET`. Measured 2026-11-11.

In a classic Win32 Edit (and once in a RichEdit through the IMM layer), a key that a Japanese text service passed
on reached the app **before** the text it committed for that key: `HELLO world` typed as ` HELLO`, then a new line,
then `world`; Backspace edits came out as ` O` for `OK`.

Cause: the profile's language. The same DLL and engine registered under ko-KR passed all four cases in the same
run; registered under ja-JP it failed them. So the IMM layer orders a Japanese TIP's commit after the key that
follows it. Registering under another language wasn't an option, because the language keys and Windows' Japanese
layout come with ja-JP.

Fix: in a transitory context, when a key the engine doesn't consume ends a composition, report it as eaten and
send it again with `SendInput` (same virtual key, scan code, extended flag), letting the copy through when it
comes back within 500 ms. Only keys without modifiers, so a shortcut isn't faked with modifiers the user has
released. `VK_PACKET` can't be sent again (TSF gives it `wParam` `0xE7` and lParam `0x1`, no character), so
Unicode-injected characters keep the old order.

Also found in the same test: through the IMM layer the transitory context holds only the composition, so a TIP
reading the selection gets 0 characters (fall back to `EM_GETSEL`); and `IS_PASSWORD` is an app property, read with
`GetAppProperty`, not `GetProperty`.

Source: [bada-windows `docs/tsf-notes.md`](https://github.com/team-mirae/bada-windows/blob/8e777fd4cee5715179c8e9df27668ea2abfbc53c/docs/tsf-notes.md), "First type test (2026-11-11)" (commit [`8279e35`](https://github.com/team-mirae/bada-windows/commit/8279e35cd35d9db2d565fc80aec1c805c8a33279)).

Platform: Windows 11 Pro build 26200, injected keys.
