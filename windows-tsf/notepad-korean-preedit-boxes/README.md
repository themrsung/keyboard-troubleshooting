# Korean shows as boxes in Notepad while composing

**Status:** open, by design. Measured.

With a Korean-composing text service listed under Japanese, Hangul being composed in Notepad showed as boxes
(missing glyphs). Once committed it showed correctly, and Japanese showed fine while composing.

Cause: Notepad's own RichEdit (Office's `riched20.dll`, drawn with Direct2D) gives typed text the language of the
thread's keyboard layout, here 0411 (Japanese), and draws Hangul in a 0411 composition as missing glyphs. The text
and its font (Malgun Gothic) are right. The same composition draws correctly in Windows' own RichEdit, in that
RichEdit drawn with GDI, and under a Korean layout (0412). Marking the composition Korean (`GUID_PROP_LANGID`) or
showing it as an interim character didn't change it. Only listing the service under Korean too would.

Source: [bada `harness/windows/README.md`](https://github.com/team-mirae/bada/blob/e6f5cd2be177986dc1dfcfd614ff7ee5b64fc39e/harness/windows/README.md), "Limitations" (commit
[`b36faff`](https://github.com/team-mirae/bada/commit/b36faff585e3ade5ca44bacd2d8e30dcb348695f)).

Platform: Windows 11, Notepad 11.2609.11.0 (`riched20.dll` 16.0.20330.42276).
