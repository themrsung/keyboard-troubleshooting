# Custom HHKB Hybrid firmware: what macOS does differently

**Status:** documented, seen on a real HHKB Professional HYBRID Type-S (JIS) on macOS.

- **The keyboard types nothing at all.** PFU's NKRO report descriptor is declared as an array. Firmware that
  sends a bitmap through it makes the host drop every key. Send 6-key reports through PFU's descriptor, or an
  NKRO bitmap through a descriptor of your own (commits [`3ca096e`](https://github.com/team-mirae/ikarosu/commit/3ca096e977868f61dd61d847f6b90a08a3485a7d),
  [`a56bb4b`](https://github.com/team-mirae/ikarosu/commit/a56bb4b6cd362a6ec1de542391979914c6104f70)).
- **A MacBook asks to allow the keyboard again** after firmware whose USB interfaces differ (stock, a recovery
  build, the main build). Plugged in while the Mac is asleep or locked, it does nothing until you log in with
  another keyboard and accept it. Approve it before testing sleep or wake (commit
  [`d7c56bb`](https://github.com/team-mirae/ikarosu/commit/d7c56bb19966f40913ab49be6e11c3732c58df48)).
- **JIS symbols type wrong at the FileVault unlock screen**, which treats the HHKB as ANSI. Type the password
  with that in mind (commit [`3ca096e`](https://github.com/team-mirae/ikarosu/commit/3ca096e977868f61dd61d847f6b90a08a3485a7d)).
- **Keys actuate deeper than on stock** when the firmware doesn't read the factory calibration: an early image
  used dmk's defaults and ¥ (`KeyLongKatakana`) actuated much deeper; back on stock it was normal again, so it
  wasn't the hardware (commit [`3ca096e`](https://github.com/team-mirae/ikarosu/commit/3ca096e977868f61dd61d847f6b90a08a3485a7d), and `docs/hardware-log.md`,
  2026-11-27, [`e4e5fa5`](https://github.com/team-mirae/ikarosu/commit/e4e5fa5578b10540e4989c78ff8145bc7e94a45f)).

Source: [ikarosu `CAUTION.md`](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/CAUTION.md).

Platform: macOS.
