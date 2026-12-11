# ⌘C types ㅊ: shortcuts read the input method's layout

**Status:** fixed in JIS Moonshot (2026-11-03).

With a Korean input method that gives apps its own keyboard layout (`overrideKeyboard(withKeyboardNamed:)`),
apps that match shortcuts by `charactersIgnoringModifiers` read the layout's plain layer, which is jamo. In
zenteru, ⌘C was read as ⌘ㅊ, and in JIS Dvorak shortcuts followed Dvorak's letters.

Fix: while ⌘ or Control is held, give the app JIS English's layout (QWERTY on its plain layer), and put the mode's
layout back on release. If ⌘Tab released it in another app, put it back before the next key there without ⌘ or
Control. The engine commits what's showing and passes the shortcut on. Keyboard Viewer shows QWERTY while ⌘ is
held.

Source: [jis-moonshot `docs/moonshot.md`](https://github.com/team-mirae/jis-moonshot/blob/00a90bf3e0173beb67ef09cae96c207d8fb54034/docs/moonshot.md) (commit
[`e1566c0`](https://github.com/team-mirae/jis-moonshot/commit/e1566c0bffe3b14b8188313d9182d4062c82b37d)).

Platform: macOS, InputMethodKit.
