# Getting an HHKB Hybrid back to stock firmware

**Status:** documented; each way was used on a real HHKB Professional HYBRID Type-S (JIS), revisions A7
(PD-KB820BS) and A8 (PD-KB820WS), from a Mac.

Source: [ikarosu `CAUTION.md`](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/CAUTION.md), "Ways back to stock"
(commits [`3ca096e`](https://github.com/team-mirae/ikarosu/commit/3ca096e977868f61dd61d847f6b90a08a3485a7d), [`7573ab9`](https://github.com/team-mirae/ikarosu/commit/7573ab9540b07871264a8305fb451dddecc0bb6a)),
step by step in [`RECOVERY.md`](https://github.com/team-mirae/ikarosu/blob/fa0d669622d2c72d17f648f34cfb7dd451bf7cbb/RECOVERY.md) (last changed in [`d3b33cd`](https://github.com/team-mirae/ikarosu/commit/d3b33cdce7170c02d0aabfe41c8dce2cc6900560)).

Before installing anything that isn't PFU's, keep the official file (`HHKB820_FW_JP_A249.hfb` for the JIS
Hybrid) and a second, wired keyboard at hand. Then, in order of preference:

1. **E0 from the running firmware.** PFU's HHKB Keymap Tool (or `ikarosu flash`) sends E0, the keyboard comes
   back as PFU's updater, and the official file goes on as usual. ikarosu builds take E0 only after you hold
   A S D F (`KeyA` `KeyS` `KeyD` `KeyF`, nothing else) for 2 s; in PFU's tool the first Write fails, so hold the four keys
   and click Write again within 10 s. Older ikarosu builds take E0 without them.
2. **DIP switch 6.** Unplug, take the batteries out, set SW6 ON, plug in. An ikarosu image wipes its own start
   and the keyboard comes up in PFU's updater; set SW6 back OFF and install the official file. This works even
   when the tool can't see the firmware, for example a build that changed the USB IDs (dmk's `cafe:4014`).
3. **ST's ROM DFU, case open.** Bridge the right pads of R6 and R85 (R85 is an empty footprint) while plugging
   in. Use it for read-only backups only; don't write flash or option bytes this way.

PFU's updater sits in Bank 1 and nothing above writes it, which is why 1 and 2 work. If an install fails at the
last step, the keyboard is already in the updater: see
[hybrid-firmware-update](../hybrid-firmware-update/README.md).

Platform: macOS with PFU's tool for Mac. The Windows tool hasn't been tried.
