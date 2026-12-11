# Talking to a REALFORCE: which interface, and what a remap writes

**Status:** documented; measured on a real REALFORCE X1P JP TKL (`0853:0322`, firmware A1.13) on 2026-12-11.

**Use interface 2.** Topre's configurators (REALFORCE CONNECT and CONNECT ONLINE) talk to the keyboard on its
vendor interface: interface 2, usage page `0xFF00`, usage `0x01`, 64-byte reports with no report ID. A script
that opens the keyboard or mouse interface gets nothing back. On Linux, pick the `/dev/hidrawN` node of
interface 2 (and see [hidraw-root-only](../../linux/hidraw-root-only/README.md) for permissions).

Requests are `AA AA <cmd> <param> <len> <data>`; replies are `55 55 <cmd> <status> 00 <len> <data>`.

| Command | What it does |
|---|---|
| `C1 <block>` | Read a 32-byte settings block (ROM) |
| `C2 <block>` | Write a settings block. **Live at once, without a save.** |
| `C3 <addr>` | Read RAM |
| `C0 01` | Save (CONNECT's Save button) |
| `C0 02` | Revert to what's saved (CONNECT's Discard button) |
| `C0 05` | Put keymap 1 back to factory (CONNECT's Reset settings sends one such request per area) |

**What a remap writes.** Remapping F12 (`KeyFunctionTwelve`) to F13 (`KeyFunctionThirteen`) on profile 1's
Normal layer sent one write, `aa aa c2 00 21 47 …`: the whole 32-byte block holding the key, 16 slots of
big-endian 16-bit HID usages, with F12's slot changed from `0x45` to `0x68`. Reading block `0x47` straight back
showed `0068`, before any save. Discard (`C0 02`) put `0045` back, and a read of all 192 blocks afterwards
matched the backup taken before (0 of 192 differ). Save (`C0 01`, tried on the emulated RC1 only) makes it permanent. Layers: profiles 1–4 start at blocks `0x40`, `0x50`, `0x92`,
`0xA2`, each Fn layer 8 blocks later. The X1P shows two profiles.

Sources: [openhhkb `connect-online-remap-and-flash-20261211.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/realforce-rc1-jis/connect-online-remap-and-flash-20261211.md) (commit [`8edf082`](https://github.com/team-mirae/openhhkb/commit/8edf0824181372e92e22fac7facbc10b2c23e19a)); [`analysis/realforce-x1p-jp-tkl/README.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/realforce-x1p-jp-tkl/README.md);
[`tools/realforce-read/README.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/tools/realforce-read/README.md).

Platform: Linux host, CONNECT ONLINE 1.4.0 in headless Chrome over WebHID.
