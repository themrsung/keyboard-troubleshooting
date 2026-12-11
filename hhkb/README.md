# HHKB

- [fn-layer-is-firmware-only](fn-layer-is-firmware-only/README.md): Fn never reaches the computer,
  so a remapper can't move it, and a second Fn key has to rebuild the layer key by key.
- [studio-jis-stored-as-ansi](studio-jis-stored-as-ansi/README.md): a JIS HHKB Studio, and
  Karabiner's virtual keyboard, stored by macOS as ANSI.
- key-legends: what each key sends on macOS in Mac Mode, plain, with Shift and with Fn, and the
  DIP switches: [JIS](key-legends/hhkb-jis.md) (Hybrid Type S) and [US](key-legends/hhkb-us.md)
  (Professional BT).

HHKB Professional HYBRID Type-S firmware (PFU's and custom):

- [hybrid-firmware-update](hybrid-firmware-update/README.md): what E0–E3 do, the `.hfb` file, a bad file failing
  only at the end, and the official tool refusing the next file as "old" until it's restarted.
- [hybrid-ways-back-to-stock](hybrid-ways-back-to-stock/README.md): E0, DIP switch 6, ROM DFU.
- [keymap-tool-stuck-reading](keymap-tool-stuck-reading/README.md): HHKB Keymap Tool stops at "Reading the
  keyboard information..." (ikarosu up to 1.1.0).
- [one-tool-at-a-time](one-tool-at-a-time/README.md): configurators, Karabiner-Elements and hidapi lock each
  other out; Vial wants VIA protocol 9.
- [bluetooth-pairing-order](bluetooth-pairing-order/README.md): select the profile before Fn+Q; output stuck on
  Bluetooth with the cable in.
- [custom-firmware-and-macos](custom-firmware-and-macos/README.md): NKRO reports that type nothing, MacBooks
  asking to allow the keyboard again, FileVault treating it as ANSI.
- [dip-switches-and-keymap](dip-switches-and-keymap/README.md): a DIP change resets the Hybrid's keymap, not the
  Studio's; the Studio's inverted SW6.

HHKB Studio firmware:

- [studio-firmware-update](studio-firmware-update/README.md): same USB IDs for firmware and updater, `0B 02`,
  and why ROM DFU erases everything.

Over USB: [hardware/tb-dock-usb2-side-missing](../hardware/tb-dock-usb2-side-missing/README.md),
a Studio not seen behind a Thunderbolt dock, and what its four blue LEDs mean.

Layouts: [hhkb-pro-bt-us-to-jis](../layouts/hhkb-pro-bt-us-to-jis/README.md), an HHKB US with
JIS's keys through Karabiner.
