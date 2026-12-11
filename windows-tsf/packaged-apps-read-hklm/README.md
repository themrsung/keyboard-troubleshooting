# Packaged apps don't see the user's HKCU options key

**Status:** worked around by setting options in HKLM (2026-10-17); the cause for the user's own key found and fixed later (2026-11-02, below).

Source: FKeyIME, spec §8 ("US ANSI keyboards"), commit
[`aa6789f`](https://github.com/themrsung/fkeyime/commit/aa6789f).

FKeyIME reads its options from `HKCU\Software\fkeyime`, else `HKLM\Software\fkeyime`. Packaged
(Store) apps don't see the user's `HKCU\Software\fkeyime` and fall back to HKLM *(measured: Notepad
read `KeyboardLayout=0` with only HKCU set, while conhost read 1)*. HKLM's ACL grants ALL
APPLICATION PACKAGES read, so the options are set there.

Related, from FKeyIME spec §3 *(documented / measured)*: Store/AppContainer apps need the immersive
caps and an install path readable by ALL APPLICATION PACKAGES; code signing wasn't needed to load
(the unsigned DLL loaded and switched in Notepad 11.2607, `SearchHost.exe` and Settings).
JIS Korean's Windows README listed sandboxed Store apps maybe not reading its settings or training
file as *not measured yet*.

## Later: why the user's own key wasn't readable (2026-11-02)

Measured and fixed in jis-moonshot ([`13b4d1e`](https://github.com/team-mirae/jis-moonshot/commit/13b4d1e0437bebb2bfd9268e762b88e53e4134ec)) and jis-korean
([`adbf40d`](https://github.com/team-mirae/jis-korean/commit/adbf40dd44d97f56799e49da1c8c526c9da5bc52)): `HKCU\Software` grants ALL APPLICATION PACKAGES
read access but doesn't pass it on to child keys, so the TIP's own key, created by its first write, had no such
grant. AppContainer programs (the Start menu's search, Store apps) couldn't read it and ran on the defaults. Fix:
the TIP adds the read grant to its own key once per process, only when the key's DACL lacks it. Details in
[digests/2026-11-02-last-36-hours](../../digests/2026-11-02-last-36-hours/README.md).

The same applies to files (2026-12-06): Windows keeps a sandboxed program (a Store app, the search box, the new
Notepad) out of `%APPDATA%`. bada's text service, in a program that isn't sandboxed, creates its settings folder
and grants ALL APPLICATION PACKAGES read access to it, inherited by everything in it; a sandboxed program reads
the files (asking for the folder without package redirection) and writes none. Source:
[bada `harness/windows/README.md`](https://github.com/team-mirae/bada/blob/e6f5cd2be177986dc1dfcfd614ff7ee5b64fc39e/harness/windows/README.md)
(commit [`35c2c5b`](https://github.com/team-mirae/bada/commit/35c2c5b16ec834dcf174ae050ed004b071bc2373)).
