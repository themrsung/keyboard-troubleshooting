# A keyboard tool can't open the keyboard on Linux

**Status:** fixed with a udev rule.

Tools that talk to a keyboard's vendor interface on Linux (a configurator, a firmware flasher, an input method
reading HID reports) open its `/dev/hidrawN` node. Those nodes are `root:root 0600` by default, so as a normal
user the tool finds the keyboard but can't open it. Running it with `sudo` works but isn't a fix.

Fix: a udev rule that tags only that keyboard's hidraw nodes `uaccess`, so the user logged in at the seat may
open them. For example, for an HHKB Professional HYBRID Type-S over USB and Bluetooth:

```
SUBSYSTEM=="hidraw", KERNELS=="0003:04FE:0022.*", TAG+="uaccess"
SUBSYSTEM=="hidraw", KERNELS=="0005:04FE:0022.*", TAG+="uaccess"
```

Put it in `/etc/udev/rules.d/` (a package installs to `/usr/lib/udev/rules.d/`), then run
`sudo udevadm control --reload && sudo udevadm trigger`, or replug the keyboard.

Which node is which: one per USB interface, in interface order. On an HHKB Studio, `hidraw0`–`hidraw4` were
interfaces 0–4; a REALFORCE's configurator interface is interface 2 (see
[connect-protocol](../../topre/connect-protocol/README.md)).

Sources: [bada `harness/linux/README.md`](https://github.com/team-mirae/bada/blob/e6f5cd2be177986dc1dfcfd614ff7ee5b64fc39e/harness/linux/README.md) (commit [`849555c`](https://github.com/team-mirae/bada/commit/849555c47658880ca0e4721fbc92e1e2f41920a7)) and its
[`udev/70-bada-tide.rules`](https://github.com/team-mirae/bada/blob/e6f5cd2be177986dc1dfcfd614ff7ee5b64fc39e/harness/linux/udev/70-bada-tide.rules);
[openhhkb `analysis/hhkb-studio-jis/README.md`](https://github.com/team-mirae/openhhkb/blob/1ca350a786614d8dabc447a7f7fd7b0f5a5d947f/analysis/hhkb-studio-jis/README.md).

Platform: Arch Linux, x86_64.
