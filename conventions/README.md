# conventions/ — conventions

Conventions this repository follows, mainly for AI agents. Each convention has its own folder,
with one folder per revision named `REV#-YYYYMMDD`: `#` is the revision number, which grows by one
with each revision (REV1, REV2, REV3, …), and `YYYYMMDD` is the revision's date, e.g.
`REV2-20261102` after `REV1-20261025`. A revision isn't edited once a newer one exists; changes go
into a new revision, and the previous one is listed as a legacy version.

- keynames: what each key is called, by its position on the HHKB JIS layout, with its legends on
  QWERTY, Korean 2-set, JIS QWERTY and Japanese Kana, and its QMK keycode.
  - [REV2-20261211](keynames/REV2-20261211/KEYNAMES.md) (current): the tables, and the same data for
    code in [keynames.js](keynames/REV2-20261211/keynames.js),
    [keynames.ts](keynames/REV2-20261211/keynames.ts) and
    [Keynames.java](keynames/REV2-20261211/Keynames.java). Names the HHKB JIS bottom row by its caps
    and drops REV1's JIS Korean names.
  - [REV1-20261025](keynames/REV1-20261025/KEYNAMES.md) (legacy): the first revision, still valid for
    pages written under it. Its 半/全 key is `KeyJISKLangKorean`, from JIS Korean.
