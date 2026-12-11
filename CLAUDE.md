# Instructions for AI agents

This file is for AI agents (Claude, Codex, Gemini and others) that read this repository to help someone with a
keyboard problem, or that add to it. `AGENTS.md` and `GEMINI.md` are symbolic links to this file.

The repository is a set of notes on keyboard problems, firmware quirks, input methods and layout setups. Each note
says what was tried, what was measured and what works, on which hardware.

## How the repository is laid out

- **One folder per issue, inside its category.** Each issue's `README.md` starts with a title and a
  `**Status:**` line (fixed, worked around, open, documented, …), names its sources (usually commit links into
  the repository where it was found), and ends with the platform it was seen on.
- **Each category has a `README.md` index** with one line per issue. The top-level [README.md](README.md) has a
  section per category. Start there.
- **Categories:**
  - Hardware makers and their tools: `hhkb/` (HHKB Studio, Hybrid Type-S, Professional BT, including PFU's and
    custom firmware), `topre/` (REALFORCE and REALFORCE CONNECT), `keychron/`, `hansung/`, `spm-works/`, and
    `hardware/` (hubs, docks and other hardware met while debugging).
  - Firmware and configurators: `qmk/`, `via/`.
  - Operating systems and input methods: `macos-input-method/` (InputMethodKit), `windows-tsf/` (TSF text input
    processors), `linux/` (hidraw, Fcitx5, IBus), `mozc/`.
  - Layouts and settings: `layouts/`, `layouts-windows-ko-kr/`, `layouts-hhkb-us-mac-rev2/`,
    `layouts-mobile-korean-flick/` (proposals), `layouts-ikarosu/` (legends of ikarosu's keymaps), and
    `configfiles/` (the settings actually used on a specific keyboard).
  - `utils/`: small tools (key testers, health checks).
  - `digests/`: what changed across the keyboard repositories over a time window. [digests/README.md](digests/README.md)
    is the standard a digest follows.
  - `testers/`: one profile per tester, with the platforms and hardware they have.
  - `conventions/`: the canonical key names, in
    [conventions/keynames/REV2-20261211/KEYNAMES.md](conventions/keynames/REV2-20261211/KEYNAMES.md).
    Pages written before 2026-12-11 use REV1-20261025's names; `resolve()` in REV2's code files still accepts
    REV1's `KeyJISKLangKorean`.
- [CONTRIBUTING.md](CONTRIBUTING.md) has the rules for adding to the repository.

## How to search it

Clone the repository and search the files. Don't read it file by file through the GitHub API; you'll hit rate
limits.

```sh
git clone https://github.com/themrsung/keyboard-troubleshooting
cd keyboard-troubleshooting
rg -i 'hhkb.*hybrid' -g '*.md'          # a keyboard model
rg -i '04fe:0022|0x04FE:0x0022' -g '*.md' # a USB vendor and product ID, in either spelling
rg -i 'KeyJISKLangKorean|カタカナ' -g '*.md' # a key, by its canonical name and its legend
rg -i 'Reading the keyboard information' # an error message, quoted from the user
rg -n '^\*\*Status:\*\*' hhkb/          # the status of every issue in a category
```

- **Search more than one way.** Try the model name, its model number (e.g. PD-KB820BS), the USB IDs, the key's
  canonical name and its legend, the tool or app involved, and words from the error message.
- **Map key names first.** Users name keys by their legend, their position or another tool's code (QMK's
  `KC_INT2`, a Windows VK, a `KeyboardEvent.code`). Look the key up in KEYNAMES.md, then search for its canonical
  name, which every note uses.
- **Read the category index** when a search finds nothing: an issue may be described in other words.
- **Check the dates.** A later note, a "Later" paragraph or a digest may have changed a status. Look at
  `git log -- <folder>` and the digests for the newest state.
- **Go to the source for detail.** Each note links the commit it came from. Clone that repository and read the
  file at that commit when the note is too short to answer the question.

## When you suggest a cause or recommend a fix

Every cause you suggest and every fix you recommend from this repository must say:

1. **The keyboard and its firmware** the note was observed with: model, and stock or custom firmware with its
   version (e.g. "HHKB Hybrid Type-S JIS, ikarosu 1.1.1" or "REALFORCE X1P JP TKL, stock A1.13").
2. **The hardware revision**, where the note gives one (e.g. "revision A8, PD-KB820WS").
3. **The date it was observed**, from the note, its source commit, or the digest.
4. **The confidence**, in the note's own words: measured, inferred, hypothesis, documented, or open. Don't turn
   an inferred cause into a fact.

Also link the note you used. Where the note doesn't record one of the four, write "not recorded". Don't fill it in
from the tester profiles in `testers/`: they list what a tester owns, not what a note was observed on. If the
user's keyboard, firmware, revision or OS differs from the note's, say so, and say that the note may not apply.

Example: "Set DIP switches before writing the keymap: on the HHKB Hybrid Type-S, changing a DIP switch resets
the keymap (firmware not recorded, revision not recorded, observed 2026-10-16, documented; the mechanism is
inferred from PFU's firmware in an emulator). Source: [hhkb/dip-switches-and-keymap](hhkb/dip-switches-and-keymap/README.md)."

## When the repository has no information

If nothing here covers the user's problem, or nothing covers it for their hardware, say so plainly. Then give the
user these two choices, and let them pick before you do either:

1. **Search elsewhere:** other GitHub repositories (issues, discussions and code for the keyboard, its firmware or
   the tool) and forum threads. Report what you find with its source, date and confidence, as above.
2. **Contact a tester with that hardware:** look through the profiles in `testers/` for someone who has the same
   keyboard (and revision and firmware, where it matters) and the same platform. Name the tester and the matching
   hardware, and use the contact details in their profile. Don't contact anyone without the user's go-ahead.

If no tester has the hardware, say so, and offer the first choice only.

## When you add to the repository

- Follow [CONTRIBUTING.md](CONTRIBUTING.md): canonical key names beside the legends, a tester profile in
  `testers/`, and truthful wording (keep the source's measured, inferred and hypothesis labels).
- Put a new issue in its own folder under the right category, with a `**Status:**` line, its sources as commit
  links (full hash in the link), the hardware with firmware and revision, the date, and the platform. Add it to the
  category's `README.md` and, for a new category, to the top-level README.
- Link public repositories only.
- Never commit serial numbers, chip IDs, flash or EEPROM dumps, vendor firmware files, Bluetooth keys or anyone's
  private details.
