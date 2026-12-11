# Installing firmware on an HHKB Hybrid: what E0–E3 do, and the tool's version cache

**Status:** measured on a real HHKB Professional HYBRID Type-S (JIS), PD-KB820WS revision A8, with PFU's
HHKB Keymap Tool for Mac and with the ikarosu CLI. The Windows tool hasn't been tried.

Sources:
[openhhkb `analysis/firmware/bank1-updater.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/firmware/bank1-updater.md)
and [`hfb-checksum.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/firmware/hfb-checksum.md)
(commits [`87d6b8b`](https://github.com/team-mirae/openhhkb/commit/87d6b8bb9d7cb8b2676c443985f6d8e45c71aba3),
[`f9da489`](https://github.com/team-mirae/openhhkb/commit/f9da489d74c3d6c71d01a537907f6d4f71f8318f),
[`87b1869`](https://github.com/team-mirae/openhhkb/commit/87b186958b1131b0fb8382c077248317898efe9e)),
[`hardware-id.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/firmware/hardware-id.md)
(commit [`9df4db0`](https://github.com/team-mirae/openhhkb/commit/9df4db0b96d0bb40eb56e01d2c0e41fa13d1f61e)), and
[ikarosu `CAUTION.md`](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/CAUTION.md)
(commit [`3ca096e`](https://github.com/team-mirae/ikarosu/commit/3ca096e977868f61dd61d847f6b90a08a3485a7d)),
with the install log in ikarosu's `docs/hardware-log.md`
([`e4e5fa5`](https://github.com/team-mirae/ikarosu/commit/e4e5fa5578b10540e4989c78ff8145bc7e94a45f)).

## What you'll see

- **The keyboard drops off USB and comes back.** E0 resets it into PFU's updater, which enumerates with
  the same USB IDs (`04fe:0022`) and the same serial. After E3 it resets again into the application.
  A tool that has to keep talking to it must find it again, by the serial in the `0x02` reply: the
  Hybrid has no USB serial number, and several units look identical on USB.
- **Erasing takes about 13 s** (E1). A whole install took 2 min 41 s to 2 min 43 s; most of it is the part
  that goes on to the Bluetooth chip (nRF52832).
- **A bad file fails at the end, not the start.** The keyboard checks the image's CRC only at E3. If it
  doesn't match, the reply is `55 55 E3 01 00` and the keyboard stays in the updater, typing nothing
  useful, until a good file is installed. It isn't bricked: install the official file again.
- **The tool refuses the next file as "old".** After an install, HHKB Keymap Tool keeps showing the
  version it read before the install (or the one stamped in the file it just wrote) and refuses the
  next file: "Current firmware version: A2.50 … old version". Quit and reopen the tool after every
  install. *(Measured on 2026-11-27: after a restart it read the keyboard again and accepted A2.49.)*

## How the update works

Requests go to interface 2 (usage page `0xFF00`), 64 bytes, no report ID: `AA AA <cmd> <chunk> <len>
<payload>`; replies are `55 55 <cmd> <status> <chunk> <len> <data>`.

| Step | What it does |
|---|---|
| `E0` (no payload) | The application writes three flags into its EEPROM and resets. The keyboard comes back as the updater in Bank 1. |
| `E1` (len 8) | File size and the file's outer CRC. The updater ignores both, erases Bank 2 and answers after about 13 s. |
| `E2` × 4960 | The `.hfb` without its first two bytes, 57 bytes a packet. The block number isn't checked. |
| `E3` | Checks the inner CRC over Bank 2. Ok: resets into the new application about 40 ms later. Mismatch: stays in the updater. |

Telling the application and the updater apart over USB: the updater reports country code 0 (the
application reports 15, JIS) and byte 62 of its `0x02` reply is 1 (the application's is 0).

## The `.hfb` file

CRC-16/MCRF4XX (polynomial `0x8408` reflected, init `0xFFFF`, no final XOR), little-endian. Bytes 0–1:
outer CRC over the rest; bytes 2–3: inner CRC over the 64 KB application image; then the image (Bank 2,
`0x08010000`), the Bluetooth chip's section, and a footer: `AHJX01` (JIS) or `AHUX01` (US), then the
version (`0a 02 04 09` = A2.49). Both of PFU's files are 282,672 bytes.

- The **official tool** checks the outer CRC and the model: a file with a bad CRC gets "This firmware
  data cannot be applied to this model.", and the US file is refused on a JIS keyboard. **The
  keyboard** never checks the outer CRC.
- A file with correct CRCs is accepted whatever its contents. According to dmk (prior work, not tried
  in these repositories), the Bluetooth section has to be PFU's own, unmodified, or Bank 2 isn't marked
  bootable.

## Hardware

STM32L072RBT6 (not an STM32F0, as earlier notes guessed), 128 KB flash, PFU's updater in Bank 1
(`0x08000000`–`0x0800FFFF`) and the application in Bank 2. Bluetooth: Kaga FEI EC2832 (nRF52832). Read
from the A8's board (2026-11-26); photos in [team-mirae/hhkb-hardware](https://github.com/team-mirae/hhkb-hardware).

Ways back if an install goes wrong: [hybrid-ways-back-to-stock](../hybrid-ways-back-to-stock/README.md).
