# An input method can't read a keyboard's HID reports

**Status:** worked around with a helper process.

An input method that opened a keyboard's vendor interface with IOHIDManager from its own process could send to
the keyboard, but mostly never got its input reports back. The input method's process is an NSApplication, and
there macOS mostly doesn't deliver them.

Workaround: a small helper process (the same binary, started with a flag) opens the keyboard's interface
non-exclusively, reads the reports and passes key events to the input method over a pipe. The input method starts
the helper, and starts it again if it stops.

Source: [bada `harness/mac/README.md`](https://github.com/team-mirae/bada/blob/e6f5cd2be177986dc1dfcfd614ff7ee5b64fc39e/harness/mac/README.md) (commit
[`58676f2`](https://github.com/team-mirae/bada/commit/58676f2a4bba0c750b55cb102aa6c9c4cebc3f27)).

Platform: macOS, InputMethodKit.
