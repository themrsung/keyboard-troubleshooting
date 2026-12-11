# HHKB Studio firmware: the updater, and why ROM DFU is a dead end

**Status:** documented; tested on one unit, HHKB Studio JIS PD-ID120B revision A4, from an x86 Arch Linux
machine and (one install) a Mac.

- **Same USB IDs in both modes.** The Studio's firmware and PFU's updater both enumerate as `04fe:0015`. Tell
  them apart by HID usage page: `0xFF60` is the firmware's raw-HID interface, `0xFF00` is the updater.
- **Getting into the updater.** Vendor command `0B 02` on the `0xFF60` interface reboots into PFU's updater, from
  stock or from any firmware that honours it. The updater lives at `0x08000000`–`0x08008400`, checks only an 8-bit
  additive checksum, and isn't touched when firmware is installed.
- **Your keymap survives an install.** Settings (keymap and more, and the Bluetooth pairing keys) live in an
  external I²C EEPROM, not in the MCU's flash.
- **ROM DFU erases everything.** Holding SW1 under the space bar (`KeySpacebar`) for about 5 s boots ST's ROM DFU (`0483:df11`).
  The STM32L433 is at readout protection level 1, so the only thing DFU can do is drop it to level 0, which
  mass-erases all flash, PFU's updater included. Use it only with a verified full-flash snapshot to write back.

The official file is `PD-ID120_B209_JP.bin` for the JIS Studio. On 2026-12-11 a clean-room firmware was installed
from a Mac with `ikflash --execute --pfu-pid 0015` and came back as `1209:494C` (commit
[`a870bf5`](https://github.com/team-mirae/ikarosu-studio/commit/a870bf52ff1b00b97e0f06cfa0f30cef5470da3c)).

Source: [ikarosu-studio `CAUTION.md`](https://github.com/team-mirae/ikarosu-studio/blob/1743e7830fd7ee5c8a04cfc2cf692f6a2322de63/CAUTION.md) (commit [`05e3254`](https://github.com/team-mirae/ikarosu-studio/commit/05e32547d05a20b90b8177cd8f451203bb8404b5)).

Platform: Linux (`hidraw`) for the reference flasher; macOS for `ikflash`.
