# Changing a DIP switch erased my HHKB Hybrid keymap

**Status:** documented; avoid it by setting the DIP switches before writing the keymap.

On the HHKB Professional HYBRID Type-S, changing a DIP switch overwrites the keymap written with PFU's HHKB
Keymap Tool, and it has to be written again. The HHKB Studio behaves differently: flipping SW4 either way, and
SW6 OFF → ON, kept the keymap, the active profile and the Bluetooth pairing slot. The Studio's other switches
weren't tested.

Why, on the Hybrid: the firmware stores a snapshot of SW2–SW6 in its EEPROM and compares it with the switches at
power-on. On a mismatch it resets the active profile's keymap (both layers) to the defaults and stores the new
snapshot. *(Read from PFU's firmware running in an emulator, not measured on the keyboard.)*

Also on the Studio: power saving is on with SW6 **OFF** and off with SW6 **ON**. If the Studio keeps falling
asleep over Bluetooth, set SW6 ON (shorter battery life).

Sources: [hhkb-ekj-trilingual `docs/01-hardware.md`](https://github.com/themrsung/hhkb-ekj-trilingual/blob/4b28b2e021e17a7f5c2c50980e9b3fa367d223c3/docs/01-hardware.md) (commit
[`3c5f021`](https://github.com/themrsung/hhkb-ekj-trilingual/commit/3c5f02123ebb3a12afd069cce5e1633f71f4f946)),
[`issues/dip-switch-6-power-saving.md`](https://github.com/themrsung/hhkb-ekj-trilingual/blob/4b28b2e021e17a7f5c2c50980e9b3fa367d223c3/issues/dip-switch-6-power-saving.md) (commit
[`13370b5`](https://github.com/themrsung/hhkb-ekj-trilingual/commit/13370b5409ddf66c114ca4abe4c30200634ab3cf), tested
2026-10-17), and [openhhkb `analysis/firmware/hybrid-emulation.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/firmware/hybrid-emulation.md)
(commit [`80272cd`](https://github.com/team-mirae/openhhkb/commit/80272cd2efd994eb89069d0bb8f170dc82550bde)).

Platform: any; the keymaps were written from macOS.
