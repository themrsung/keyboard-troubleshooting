# REALFORCE Caps Lock LED blinks and goes dark

**Status:** fixed.

On a Mac, a REALFORCE X1P JP TKL set to be ignored in Karabiner-Elements blinked its Caps Lock LED on
⇧+Caps Lock (`KeyUniversalShift`, `KeyCapsLock`) and then stayed dark, while a Keychron C2 Pro on the same Mac lit and stayed
lit. The input method setting the Caps Lock state (bada ime) hadn't opened the REALFORCE, so the state never
reached its LED.

Fix: let Karabiner-Elements manage the REALFORCE (Devices: not ignored). Karabiner then types through its virtual
keyboard and passes the Caps Lock LED on to the real one. Also check that REALFORCE CONNECT → Illumination →
CapsLock Key is on; an animated Normal lighting can hide the Caps Lock key's light.

Seen 2026-11-11. Source: [bada-ime `docs/troubleshooting.md`](https://github.com/team-mirae/bada-ime/blob/ed5cc16c3f23140c3a5022e009082b0c4b8303ea/docs/troubleshooting.md) (commit
[`329e87b`](https://github.com/team-mirae/bada-ime/commit/329e87b34d69794403aa952a5221fbd4c0bb7cbe)).

Platform: macOS, Karabiner-Elements.
