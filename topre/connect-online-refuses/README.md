# REALFORCE CONNECT ONLINE refuses to connect

**Status:** documented from CONNECT ONLINE 1.4.0's connect sequence, seen against a real X1P and an emulated
RC1. The messages below are CONNECT's own; which real keyboards trigger them is inferred.

On connecting, CONNECT ONLINE reads a few things and drops the keyboard if one fails:

| Message | Why |
|---|---|
| "setting limit device" | The model block (`C1 00`) has byte 7 bit 7 set. |
| "boot version firmware" | The version (`02`) starts with `B`. *(Most likely the keyboard is in Topre's updater, for example after a firmware update stopped halfway: inferred.)* |
| "The CRC for the FW is zero" | Bytes 2–3 of block `0xBF` are zero. A real X1P returns non-zero bytes; an emulator that left them zero failed here. |

Then it reads about 120 settings blocks. Closing or leaving the page sends nothing to the keyboard; CONNECT tells
the keyboard it's disconnecting (`01` with payload `01`) only when you disconnect in the app.

**Firmware Update is greyed out** while the keyboard already runs the version CONNECT has. Hold Shift while the
menu is open and the item becomes **Manual Firmware Update**, which takes a local file: see
[connect-firmware-update](../connect-firmware-update/README.md).

Source: [openhhkb `connect-online-remap-and-flash-20261211.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/realforce-rc1-jis/connect-online-remap-and-flash-20261211.md) (commit [`8edf082`](https://github.com/team-mirae/openhhkb/commit/8edf0824181372e92e22fac7facbc10b2c23e19a)).

Platform: CONNECT ONLINE 1.4.0 (WebHID), Chrome on Linux.
