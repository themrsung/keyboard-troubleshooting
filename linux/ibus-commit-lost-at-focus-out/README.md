# IBus loses the text being composed when focus leaves

**Status:** fixed in the input method (bada-linux).

Under IBus, text still being composed (a preedit) vanished when you clicked into another field or window, instead
of being committed.

Cause: ibus-daemon detaches a global engine from a context as focus leaves, and a commit the engine sends then
is lost. Fix in an engine: show the preedit in `PREEDIT_COMMIT` mode, so the app commits it itself on focus out.
Fcitx5 doesn't have this problem: the engine commits on `reset`.

Related: Fcitx5 keeps input methods out of password fields unless Global Options → Behavior → Allow Input Method
in the password field is on.

Measured in automated tests with IBus 1.5.32. Source: [bada-linux `docs/spec.md`](https://github.com/team-mirae/bada-linux/blob/18a786e4547393210c275219f62671b3aad8a2cc/docs/spec.md) (commit [`771ee9b`](https://github.com/team-mirae/bada-linux/commit/771ee9b817c8e89b0428a5d084d81ece34596a08)), §7 and §8.

Platform: Linux, IBus 1.5.32 and Fcitx5 5.1.23.
