# Switching input source from a script misses about 1 in 100

**Status:** open; a macOS bug. Measured.

A key bound in Hammerspoon to select a Korean input source (`hs.keycodes.currentSourceID(id)`, which calls
`TISSelectInputSource`) worked about 99 times in 100. The other times the menu bar and the API both said 2-Set
Korean, but the focused text field kept the previous source until focus changed. 英数 (`KeyJISMacEnglish`) and
かな (`KeyJISMacKana`) never do this: they're real key events that the focused app handles itself.

Measured on macOS 27.0.1 with Hammerspoon 1.1.1 in TextEdit, about 550 switches read back from the document:

- About 1% lost. A lost switch stayed on the old source for more than 1.5 s, so it isn't just slow.
- More losses when typing started within about 50 ms of the switch; with a 400 ms gap, 0 in 60.
- A retry guard that checks the source after 150 ms can't see it: in every lost switch the source already read as
  Korean.

Tried and rejected: bouncing focus to another app for about 30 ms (it dropped the first key after the switch in
60 of 60 trials), and selecting a second time unconditionally (no measurable effect, and it brought back a double
overlay). Other tools that call `TISSelectInputSource` (im-select, issw, Karabiner-Elements'
`select_input_source`) are reported to have the same bug (Karabiner-Elements issue 1602; Apple Developer Forums
thread 748791). Posting a key event the system handles itself is the approach reported to avoid it; not tested
here. Test any candidate with a few hundred switches and typing right after each.

Source: [hhkb-ekj-trilingual `docs/04-hammerspoon.md`](https://github.com/themrsung/hhkb-ekj-trilingual/blob/4b28b2e021e17a7f5c2c50980e9b3fa367d223c3/docs/04-hammerspoon.md) (commit
[`eeb0e60`](https://github.com/themrsung/hhkb-ekj-trilingual/commit/eeb0e602e29d6dada1ff8bcf1eec6962c8406219), 2026-10-05).

Platform: macOS 27.0.1, Hammerspoon 1.1.1.
