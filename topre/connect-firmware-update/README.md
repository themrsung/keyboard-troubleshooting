# REALFORCE firmware files and what CONNECT checks

**Status:** documented. The file format is read from Topre's public RC1 A0.12 files; the update sequence ran
against an emulated RC1 only. Not tried on a real keyboard.

**The `.rfb` file** (RC1, 131,104 bytes): bytes 0–1 are an outer CRC over the rest, bytes 2–3 an inner CRC over
the 128 KB application image, both CRC-16/MCRF4XX (the same as the HHKB Hybrid's
[`.hfb`](../../hhkb/hybrid-firmware-update/README.md)), then the image, then an `FMT2` footer. The JIS and US
files differ only in the outer CRC and one letter of the model tag (`C1HJ` / `C1HK`).

**The update**: `E0` (the keyboard drops off USB and comes back as the updater under the same VID:PID, and CONNECT
asks you to press Connect to Device again), `E1` (size and outer CRC), `E2` × 2301 (57-byte blocks), `E3` (check
and restart).

**What CONNECT checks** before sending a file through Manual Firmware Update (hold Shift with the menu open): only
the outer CRC, the model tag, and that the version isn't older than the installed one. It doesn't authenticate the
file: a stock image with its USB product string changed and both CRCs recomputed was accepted and installed on the
emulated RC1. What Topre's real updater checks is unknown.

Sources: [openhhkb `connect-online-remap-and-flash-20261211.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/realforce-rc1-jis/connect-online-remap-and-flash-20261211.md) (commit [`8edf082`](https://github.com/team-mirae/openhhkb/commit/8edf0824181372e92e22fac7facbc10b2c23e19a)); [`analysis/realforce-rc1-jis/firmware-analysis.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/realforce-rc1-jis/firmware-analysis.md)
(commit [`40947f8`](https://github.com/team-mirae/openhhkb/commit/40947f8432199f11568acec87b2bde8992df7c7e)).

Platform: CONNECT ONLINE 1.4.0 (WebHID).
