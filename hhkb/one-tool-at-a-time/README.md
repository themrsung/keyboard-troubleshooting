# Keyboard tools lock each other out

**Status:** documented; work around it by running one tool at a time.

With an HHKB Hybrid on a Mac, configurators failed with errors when another one had the keyboard open:

- **Several configurators at once.** VIA, Vial, PFU's HHKB Keymap Tool and scripts on the same keyboard at the
  same time produce errors. Close the others first.
- **Karabiner-Elements seizes the keyboard** it modifies, and every other tool is locked out. Set the device to
  ignored in Karabiner while you work (and see
  [caps-lock-led-with-karabiner-ignore](../../topre/caps-lock-led-with-karabiner-ignore/README.md) for the side
  effect on a REALFORCE).
- **hidapi on macOS opens a device exclusively** by default, so a script using it locks out the others while it
  runs.
- **Vial accepts only VIA protocol 9.** A build that reports 12 makes vial.rocks fail right after it loads.

Source: [ikarosu `CAUTION.md`](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/CAUTION.md), "Keymaps and settings" (commit
[`3ca096e`](https://github.com/team-mirae/ikarosu/commit/3ca096e977868f61dd61d847f6b90a08a3485a7d)).

Platform: macOS.
