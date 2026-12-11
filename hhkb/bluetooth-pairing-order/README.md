# An HHKB Hybrid doesn't pair, or types nothing with the cable in

**Status:** documented, seen on an HHKB Hybrid running custom firmware (ikarosu and dmk builds).

- **Pairing is cancelled.** Select the profile first (Fn+Control+1–4: `KeyHHKBLeftFunction`, `KeyLeftControl`), then
  start pairing with Fn+Q (`KeyQ`). Selecting a profile after Fn+Q cancels the pairing. One profile on the test
  keyboard wouldn't pair at all (maybe an old bond) while another did.
- **Nothing types although the USB cable is in.** Selecting a Bluetooth profile keeps output on Bluetooth even
  with the cable plugged in, so when the link drops the keys go nowhere. Fn+Control+0 returns output to USB.
- **Asleep, not dead.** dmk sleeps after 30 minutes idle and after a minute with the Bluetooth link down. Asleep
  on USB it still enumerates but sends no keys until it's replugged. ikarosu builds turn automatic sleep off.

Source: [ikarosu `CAUTION.md`](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/CAUTION.md), "The keyboard looks dead" and "Keymaps and settings" (commit
[`3ca096e`](https://github.com/team-mirae/ikarosu/commit/3ca096e977868f61dd61d847f6b90a08a3485a7d)).

Platform: macOS.
