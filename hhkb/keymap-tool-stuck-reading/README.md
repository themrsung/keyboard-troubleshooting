# HHKB Keymap Tool stops at "Reading the keyboard information..."

**Status:** fixed in ikarosu 1.1.1; workaround for earlier builds.

PFU's HHKB Keymap Tool, opened on an HHKB Hybrid running ikarosu 1.1.0 or earlier, stopped at "Reading the
keyboard information..." and said: "When DIP switch 1 and 2 are set to on or when the HHKB setting mode ... is
different ... change the DIP switches." Typing was fine.

Cause: those builds always reported keyboard mode `0x01` (Mac), but the real SW1/SW2 positions. With any
other setting (all OFF is HHK mode) the two disagree and the tool gives up.

Fix: with the keyboard unplugged, set SW1 ON (SW2 OFF) and reopen the tool. Later builds report SW1/SW2 as Mac
mode whatever their positions, so the tool works with any setting. Seen on the A7 with 1.1.0 and all switches
OFF, 2026-12-06.

Source: [ikarosu `CAUTION.md`](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/CAUTION.md), "Keymaps and settings" (commit
[`a76f6e7`](https://github.com/team-mirae/ikarosu/commit/a76f6e7a7f31cbec6dd641faaf042712b57aa757)).

Platform: macOS, PFU's HHKB Keymap Tool for Mac.
