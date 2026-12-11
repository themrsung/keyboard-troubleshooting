// Keynames, version REV2-20261211. The data from KEYNAMES.md's key tables, for code.
//
// A key's name is its position on the HHKB JIS layout (see KEYNAMES.md). Legends are what the
// key shows (unshifted) on each layout, null where the layout has no such key. keycode is the QMK
// keycode; hidUsage is "page:usage" in hex; code is the browser's KeyboardEvent.code. A section
// key of "numerical" inside a section's keys means "every key of the Numerical section".
// Names are not keycode-unique: several keys can share a keycode, HID usage or code.

export const VERSION = "REV2-20261211";

export type Keyname =
  | "KeyQ"
  | "KeyW"
  | "KeyE"
  | "KeyR"
  | "KeyT"
  | "KeyY"
  | "KeyU"
  | "KeyI"
  | "KeyO"
  | "KeyP"
  | "KeyA"
  | "KeyS"
  | "KeyD"
  | "KeyF"
  | "KeyG"
  | "KeyH"
  | "KeyJ"
  | "KeyK"
  | "KeyL"
  | "KeyZ"
  | "KeyX"
  | "KeyC"
  | "KeyV"
  | "KeyB"
  | "KeyN"
  | "KeyM"
  | "KeyOne"
  | "KeyTwo"
  | "KeyThree"
  | "KeyFour"
  | "KeyFive"
  | "KeySix"
  | "KeySeven"
  | "KeyEight"
  | "KeyNine"
  | "KeyZero"
  | "KeyLongKatakana"
  | "KeyMu"
  | "KeyRo"
  | "KeyJISMacEnglish"
  | "KeyJISMacKana"
  | "KeyJISMuhenkan"
  | "KeyJISHenkan"
  | "KeyEscape"
  | "KeyFunctionOne"
  | "KeyFunctionTwo"
  | "KeyFunctionThree"
  | "KeyFunctionFour"
  | "KeyFunctionFive"
  | "KeyFunctionSix"
  | "KeyFunctionSeven"
  | "KeyFunctionEight"
  | "KeyFunctionNine"
  | "KeyFunctionTen"
  | "KeyFunctionEleven"
  | "KeyFunctionTwelve"
  | "KeyFunctionThirteen"
  | "KeyFunctionFourteen"
  | "KeyFunctionFifteen"
  | "KeyFunctionSixteen"
  | "KeyFunctionSeventeen"
  | "KeyFunctionEighteen"
  | "KeyFunctionNineteen"
  | "KeyFunctionTwenty"
  | "KeyFunctionTwentyOne"
  | "KeyFunctionTwentyTwo"
  | "KeyFunctionTwentyThree"
  | "KeyFunctionTwentyFour"
  | "KeyHankakuZenkaku"
  | "KeyHo"
  | "KeyHe"
  | "KeyDeleteLeft"
  | "KeyTab"
  | "KeyDakuten"
  | "KeyHandakuten"
  | "KeyISOEnter"
  | "KeyLeftControl"
  | "KeyRe"
  | "KeyKe"
  | "KeyLeftShift"
  | "KeyISOBackslash"
  | "KeyNe"
  | "KeyRu"
  | "KeyMe"
  | "KeyUpArrow"
  | "KeyRightShift"
  | "KeyHHKBLeftFunction"
  | "KeyJISKatakanaHiragana"
  | "KeyLeftAuxiliary"
  | "KeyLeftPrimary"
  | "KeySpacebar"
  | "KeyRightPrimary"
  | "KeyRightAuxiliary"
  | "KeyHHKBRightFunction"
  | "KeyLeftArrow"
  | "KeyDownArrow"
  | "KeyRightArrow"
  | "KeyUSLeftControl"
  | "KeyRightControl"
  | "KeyWINMenu"
  | "KeyKTSHangulToggle"
  | "KeyKTSHanja"
  | "KeyMACGlobe"
  | "KeyMACTouchID"
  | "KeyMACMissionControl"
  | "KeyMACLaunchpad"
  | "KeyWINTaskView"
  | "KeyWINFileExplorer"
  | "KeyWINScreenshot"
  | "KeyWINCortana"
  | "KeyHHKBUSFunction"
  | "KeyHHKBFunctionTwo"
  | "KeyHHKBFunctionThree"
  | "KeyMomentaryLayerZero"
  | "KeyMomentaryLayerOne"
  | "KeyMomentaryLayerTwo"
  | "KeyMomentaryLayerThree"
  | "KeyMoveToLayerZero"
  | "KeyMoveToLayerOne"
  | "KeyMoveToLayerTwo"
  | "KeyMoveToLayerThree"
  | "KeyToggleLayerZero"
  | "KeyToggleLayerOne"
  | "KeyToggleLayerTwo"
  | "KeyToggleLayerThree"
  | "KeyMomentaryNextLayer"
  | "KeyNoOp"
  | "KeyPassthrough"
  | "KeyReservedForFutureUse"
  | "KeyAbstract"
  | "KeyKeyboardHardwareControl"
  | "KeyUniversalShift"
  | "KeyUniversalControl"
  | "KeyUniversalAuxiliary"
  | "KeyUniversalPrimary"
  | "KeyHHKBUniversalFunction"
  | "KeyVirtualFunction"
  | "KeyLangThree"
  | "KeyLangFour"
  | "KeyLangFive"
  | "KeyCalculator"
  | "KeySystemSleep"
  | "KeyClear"
  | "KeyMediaFastForward"
  | "KeyMediaRewind"
  | "KeyCapsLock"
  | "KeyPrintScreen"
  | "KeyScrollLock"
  | "KeyPause"
  | "KeyVolumeUp"
  | "KeyVolumeDown"
  | "KeyMute"
  | "KeyMediaPlayPause"
  | "KeyMediaNextTrack"
  | "KeyMediaPreviousTrack"
  | "KeyEject"
  | "KeyBrightnessUp"
  | "KeyBrightnessDown"
  | "KeySystemPower"
  | "KeyLeftMouseButton"
  | "KeyRightMouseButton"
  | "KeyMiddleMouseButton"
  | "KeyMouseButtonFour"
  | "KeyMouseButtonFive"
  | "KeyMouseButtonSix"
  | "KeyMouseButtonSeven"
  | "KeyMouseButtonEight"
  | "KeyMouseMoveUp"
  | "KeyMouseMoveDown"
  | "KeyMouseMoveLeft"
  | "KeyMouseMoveRight"
  | "KeyMouseWheelUp"
  | "KeyMouseWheelDown"
  | "KeyMouseWheelLeft"
  | "KeyMouseWheelRight"
  | "KeyInsert"
  | "KeyHome"
  | "KeyPageUp"
  | "KeyDeleteRight"
  | "KeyEnd"
  | "KeyPageDown"
  | "KeyWINNumlock"
  | "KeyNumpadDivide"
  | "KeyNumpadMultiply"
  | "KeyNumpadMinus"
  | "KeyNumpadPlus"
  | "KeyNumpadEnter"
  | "KeyNumpadOne"
  | "KeyNumpadTwo"
  | "KeyNumpadThree"
  | "KeyNumpadFour"
  | "KeyNumpadFive"
  | "KeyNumpadSix"
  | "KeyNumpadSeven"
  | "KeyNumpadEight"
  | "KeyNumpadNine"
  | "KeyNumpadZero"
  | "KeyNumpadDecimal"
  | "KeyNumpadEquals"
  | "KeyNumpadComma"
  | "KeyNumpadTopOne"
  | "KeyNumpadTopTwo"
  | "KeyNumpadTopThree"
  | "KeyNumpadTopFour";

export type KeynameAlias =
  | "KeyUSMinus"
  | "KeyJISMinus"
  | "KeyUSEquals"
  | "KeyJISCaret"
  | "KeyUSTilde"
  | "KeyUSGrave"
  | "KeyJISYen"
  | "KeyUSLeftBracket"
  | "KeyJISAt"
  | "KeyUSRightBracket"
  | "KeyJISLeftBracket"
  | "KeyUSEnter"
  | "KeyUSSemicolon"
  | "KeyJISSemicolon"
  | "KeyUSApostrophe"
  | "KeyJISColon"
  | "KeyUSBackslash"
  | "KeyJISRightBracket"
  | "KeyUSComma"
  | "KeyUSPeriod"
  | "KeyUSSlash"
  | "KeyJISBackslash"
  | "KeyJISKLangKorean";

export type SectionId = "alphabetical" | "numerical" | "jis" | "functionRow" | "numberRow" | "qRow" | "aRow" | "zRow" | "modifierRow" | "layoutSpecific" | "generic" | "mouse" | "navigation" | "numpad";

export interface Legends {
  readonly qwerty: string | null;
  readonly korean2Set: string | null;
  readonly jisQwerty: string | null;
  readonly kana: string | null;
}

export interface Key {
  readonly name: Keyname;
  readonly sections: readonly SectionId[];
  readonly legends: Legends;
  readonly keycode: string | null;
  readonly alternativeKeycodes: readonly string[];
  readonly hidUsage: string | null;
  readonly code: string | null;
  readonly alsoCalled: readonly string[];
}

export interface Section {
  readonly id: SectionId;
  readonly title: string;
  readonly keys: readonly (Keyname | SectionId)[];
}

export const KEYS: readonly Key[] = Object.freeze([
  { name: "KeyQ", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "Q", korean2Set: "ㅂ", jisQwerty: "Q", kana: "た" },
    keycode: "KC_Q", alternativeKeycodes: [], hidUsage: "0x07:0x14", code: "KeyQ",
    alsoCalled: [] },
  { name: "KeyW", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "W", korean2Set: "ㅈ", jisQwerty: "W", kana: "て" },
    keycode: "KC_W", alternativeKeycodes: [], hidUsage: "0x07:0x1A", code: "KeyW",
    alsoCalled: [] },
  { name: "KeyE", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "E", korean2Set: "ㄷ", jisQwerty: "E", kana: "い" },
    keycode: "KC_E", alternativeKeycodes: [], hidUsage: "0x07:0x08", code: "KeyE",
    alsoCalled: [] },
  { name: "KeyR", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "R", korean2Set: "ㄱ", jisQwerty: "R", kana: "す" },
    keycode: "KC_R", alternativeKeycodes: [], hidUsage: "0x07:0x15", code: "KeyR",
    alsoCalled: [] },
  { name: "KeyT", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "T", korean2Set: "ㅅ", jisQwerty: "T", kana: "か" },
    keycode: "KC_T", alternativeKeycodes: [], hidUsage: "0x07:0x17", code: "KeyT",
    alsoCalled: [] },
  { name: "KeyY", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "Y", korean2Set: "ㅛ", jisQwerty: "Y", kana: "ん" },
    keycode: "KC_Y", alternativeKeycodes: [], hidUsage: "0x07:0x1C", code: "KeyY",
    alsoCalled: [] },
  { name: "KeyU", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "U", korean2Set: "ㅕ", jisQwerty: "U", kana: "な" },
    keycode: "KC_U", alternativeKeycodes: [], hidUsage: "0x07:0x18", code: "KeyU",
    alsoCalled: [] },
  { name: "KeyI", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "I", korean2Set: "ㅑ", jisQwerty: "I", kana: "に" },
    keycode: "KC_I", alternativeKeycodes: [], hidUsage: "0x07:0x0C", code: "KeyI",
    alsoCalled: [] },
  { name: "KeyO", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "O", korean2Set: "ㅐ", jisQwerty: "O", kana: "ら" },
    keycode: "KC_O", alternativeKeycodes: [], hidUsage: "0x07:0x12", code: "KeyO",
    alsoCalled: [] },
  { name: "KeyP", sections: ["alphabetical", "qRow"],
    legends: { qwerty: "P", korean2Set: "ㅔ", jisQwerty: "P", kana: "せ" },
    keycode: "KC_P", alternativeKeycodes: [], hidUsage: "0x07:0x13", code: "KeyP",
    alsoCalled: [] },
  { name: "KeyA", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "A", korean2Set: "ㅁ", jisQwerty: "A", kana: "ち" },
    keycode: "KC_A", alternativeKeycodes: [], hidUsage: "0x07:0x04", code: "KeyA",
    alsoCalled: [] },
  { name: "KeyS", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "S", korean2Set: "ㄴ", jisQwerty: "S", kana: "と" },
    keycode: "KC_S", alternativeKeycodes: [], hidUsage: "0x07:0x16", code: "KeyS",
    alsoCalled: [] },
  { name: "KeyD", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "D", korean2Set: "ㅇ", jisQwerty: "D", kana: "し" },
    keycode: "KC_D", alternativeKeycodes: [], hidUsage: "0x07:0x07", code: "KeyD",
    alsoCalled: [] },
  { name: "KeyF", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "F", korean2Set: "ㄹ", jisQwerty: "F", kana: "は" },
    keycode: "KC_F", alternativeKeycodes: [], hidUsage: "0x07:0x09", code: "KeyF",
    alsoCalled: [] },
  { name: "KeyG", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "G", korean2Set: "ㅎ", jisQwerty: "G", kana: "き" },
    keycode: "KC_G", alternativeKeycodes: [], hidUsage: "0x07:0x0A", code: "KeyG",
    alsoCalled: [] },
  { name: "KeyH", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "H", korean2Set: "ㅗ", jisQwerty: "H", kana: "く" },
    keycode: "KC_H", alternativeKeycodes: [], hidUsage: "0x07:0x0B", code: "KeyH",
    alsoCalled: [] },
  { name: "KeyJ", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "J", korean2Set: "ㅓ", jisQwerty: "J", kana: "ま" },
    keycode: "KC_J", alternativeKeycodes: [], hidUsage: "0x07:0x0D", code: "KeyJ",
    alsoCalled: [] },
  { name: "KeyK", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "K", korean2Set: "ㅏ", jisQwerty: "K", kana: "の" },
    keycode: "KC_K", alternativeKeycodes: [], hidUsage: "0x07:0x0E", code: "KeyK",
    alsoCalled: [] },
  { name: "KeyL", sections: ["alphabetical", "aRow"],
    legends: { qwerty: "L", korean2Set: "ㅣ", jisQwerty: "L", kana: "り" },
    keycode: "KC_L", alternativeKeycodes: [], hidUsage: "0x07:0x0F", code: "KeyL",
    alsoCalled: [] },
  { name: "KeyZ", sections: ["alphabetical", "zRow"],
    legends: { qwerty: "Z", korean2Set: "ㅋ", jisQwerty: "Z", kana: "つ" },
    keycode: "KC_Z", alternativeKeycodes: [], hidUsage: "0x07:0x1D", code: "KeyZ",
    alsoCalled: [] },
  { name: "KeyX", sections: ["alphabetical", "zRow"],
    legends: { qwerty: "X", korean2Set: "ㅌ", jisQwerty: "X", kana: "さ" },
    keycode: "KC_X", alternativeKeycodes: [], hidUsage: "0x07:0x1B", code: "KeyX",
    alsoCalled: [] },
  { name: "KeyC", sections: ["alphabetical", "zRow"],
    legends: { qwerty: "C", korean2Set: "ㅊ", jisQwerty: "C", kana: "そ" },
    keycode: "KC_C", alternativeKeycodes: [], hidUsage: "0x07:0x06", code: "KeyC",
    alsoCalled: [] },
  { name: "KeyV", sections: ["alphabetical", "zRow"],
    legends: { qwerty: "V", korean2Set: "ㅍ", jisQwerty: "V", kana: "ひ" },
    keycode: "KC_V", alternativeKeycodes: [], hidUsage: "0x07:0x19", code: "KeyV",
    alsoCalled: [] },
  { name: "KeyB", sections: ["alphabetical", "zRow"],
    legends: { qwerty: "B", korean2Set: "ㅠ", jisQwerty: "B", kana: "こ" },
    keycode: "KC_B", alternativeKeycodes: [], hidUsage: "0x07:0x05", code: "KeyB",
    alsoCalled: [] },
  { name: "KeyN", sections: ["alphabetical", "zRow"],
    legends: { qwerty: "N", korean2Set: "ㅜ", jisQwerty: "N", kana: "み" },
    keycode: "KC_N", alternativeKeycodes: [], hidUsage: "0x07:0x11", code: "KeyN",
    alsoCalled: [] },
  { name: "KeyM", sections: ["alphabetical", "zRow"],
    legends: { qwerty: "M", korean2Set: "ㅡ", jisQwerty: "M", kana: "も" },
    keycode: "KC_M", alternativeKeycodes: [], hidUsage: "0x07:0x10", code: "KeyM",
    alsoCalled: [] },
  { name: "KeyOne", sections: ["numerical"],
    legends: { qwerty: "1", korean2Set: "1", jisQwerty: "1", kana: "ぬ" },
    keycode: "KC_1", alternativeKeycodes: [], hidUsage: "0x07:0x1E", code: "Digit1",
    alsoCalled: ["Digit1", "One"] },
  { name: "KeyTwo", sections: ["numerical"],
    legends: { qwerty: "2", korean2Set: "2", jisQwerty: "2", kana: "ふ" },
    keycode: "KC_2", alternativeKeycodes: [], hidUsage: "0x07:0x1F", code: "Digit2",
    alsoCalled: ["Digit2", "Two"] },
  { name: "KeyThree", sections: ["numerical"],
    legends: { qwerty: "3", korean2Set: "3", jisQwerty: "3", kana: "あ" },
    keycode: "KC_3", alternativeKeycodes: [], hidUsage: "0x07:0x20", code: "Digit3",
    alsoCalled: ["Digit3", "Three"] },
  { name: "KeyFour", sections: ["numerical"],
    legends: { qwerty: "4", korean2Set: "4", jisQwerty: "4", kana: "う" },
    keycode: "KC_4", alternativeKeycodes: [], hidUsage: "0x07:0x21", code: "Digit4",
    alsoCalled: ["Digit4", "Four"] },
  { name: "KeyFive", sections: ["numerical"],
    legends: { qwerty: "5", korean2Set: "5", jisQwerty: "5", kana: "え" },
    keycode: "KC_5", alternativeKeycodes: [], hidUsage: "0x07:0x22", code: "Digit5",
    alsoCalled: ["Digit5", "Five"] },
  { name: "KeySix", sections: ["numerical"],
    legends: { qwerty: "6", korean2Set: "6", jisQwerty: "6", kana: "お" },
    keycode: "KC_6", alternativeKeycodes: [], hidUsage: "0x07:0x23", code: "Digit6",
    alsoCalled: ["Digit6", "Six"] },
  { name: "KeySeven", sections: ["numerical"],
    legends: { qwerty: "7", korean2Set: "7", jisQwerty: "7", kana: "や" },
    keycode: "KC_7", alternativeKeycodes: [], hidUsage: "0x07:0x24", code: "Digit7",
    alsoCalled: ["Digit7", "Seven"] },
  { name: "KeyEight", sections: ["numerical"],
    legends: { qwerty: "8", korean2Set: "8", jisQwerty: "8", kana: "ゆ" },
    keycode: "KC_8", alternativeKeycodes: [], hidUsage: "0x07:0x25", code: "Digit8",
    alsoCalled: ["Digit8", "Eight"] },
  { name: "KeyNine", sections: ["numerical"],
    legends: { qwerty: "9", korean2Set: "9", jisQwerty: "9", kana: "よ" },
    keycode: "KC_9", alternativeKeycodes: [], hidUsage: "0x07:0x26", code: "Digit9",
    alsoCalled: ["Digit9", "Nine"] },
  { name: "KeyZero", sections: ["numerical"],
    legends: { qwerty: "0", korean2Set: "0", jisQwerty: "0", kana: "わ" },
    keycode: "KC_0", alternativeKeycodes: [], hidUsage: "0x07:0x27", code: "Digit0",
    alsoCalled: ["Digit0", "Zero"] },
  { name: "KeyLongKatakana", sections: ["jis", "numberRow"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: "¥", kana: "ー" },
    keycode: "KC_INT3", alternativeKeycodes: [], hidUsage: "0x07:0x89", code: "IntlYen",
    alsoCalled: ["Yen", "¥", "JapaneseBackslash", "JIS Yen", "International3", "KC_JYEN"] },
  { name: "KeyMu", sections: ["jis", "aRow"],
    legends: { qwerty: "\\", korean2Set: "₩", jisQwerty: "]", kana: "む" },
    keycode: "KC_NUHS", alternativeKeycodes: ["KC_BSLS"], hidUsage: "0x07:0x32", code: "Backslash",
    alsoCalled: ["JapaneseMu", "Mu", "JIS ClosingSquareBracket", "US Backslash", "Won", "UK Hash", "Non-US Hash"] },
  { name: "KeyRo", sections: ["jis", "zRow"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: "\\", kana: "ろ" },
    keycode: "KC_INT1", alternativeKeycodes: [], hidUsage: "0x07:0x87", code: "IntlRo",
    alsoCalled: ["JapaneseRo", "Ro", "JIS Backslash", "Underscore (on Mac)", "International1", "KC_RO"] },
  { name: "KeyJISMacEnglish", sections: ["jis", "modifierRow"],
    legends: { qwerty: "英数", korean2Set: "英数", jisQwerty: "英数", kana: "英数" },
    keycode: "KC_LNG2", alternativeKeycodes: [], hidUsage: "0x07:0x91", code: "Lang2",
    alsoCalled: ["Eisuu", "MacRomaji", "LangEn", "Lang2", "KC_HANJ"] },
  { name: "KeyJISMacKana", sections: ["jis", "modifierRow"],
    legends: { qwerty: "かな", korean2Set: "かな", jisQwerty: "かな", kana: "かな" },
    keycode: "KC_LNG1", alternativeKeycodes: [], hidUsage: "0x07:0x90", code: "Lang1",
    alsoCalled: ["Kana", "LangJa", "Lang1", "KC_HAEN"] },
  { name: "KeyJISMuhenkan", sections: ["jis"],
    legends: { qwerty: "無変換", korean2Set: "無変換", jisQwerty: "無変換", kana: "無変換" },
    keycode: "KC_INT5", alternativeKeycodes: [], hidUsage: "0x07:0x8B", code: "NonConvert",
    alsoCalled: ["Muhenkan", "NonConvert", "International5"] },
  { name: "KeyJISHenkan", sections: ["jis"],
    legends: { qwerty: "変換", korean2Set: "変換", jisQwerty: "変換", kana: "変換" },
    keycode: "KC_INT4", alternativeKeycodes: [], hidUsage: "0x07:0x8A", code: "Convert",
    alsoCalled: ["Henkan", "Convert", "International4"] },
  { name: "KeyEscape", sections: ["functionRow"],
    legends: { qwerty: "Esc", korean2Set: "Esc", jisQwerty: "Esc", kana: "Esc" },
    keycode: "KC_ESC", alternativeKeycodes: [], hidUsage: "0x07:0x29", code: "Escape",
    alsoCalled: ["Escape"] },
  { name: "KeyFunctionOne", sections: ["functionRow"],
    legends: { qwerty: "F1", korean2Set: "F1", jisQwerty: "F1", kana: "F1" },
    keycode: "KC_F1", alternativeKeycodes: [], hidUsage: "0x07:0x3A", code: "F1",
    alsoCalled: ["F1"] },
  { name: "KeyFunctionTwo", sections: ["functionRow"],
    legends: { qwerty: "F2", korean2Set: "F2", jisQwerty: "F2", kana: "F2" },
    keycode: "KC_F2", alternativeKeycodes: [], hidUsage: "0x07:0x3B", code: "F2",
    alsoCalled: ["F2"] },
  { name: "KeyFunctionThree", sections: ["functionRow"],
    legends: { qwerty: "F3", korean2Set: "F3", jisQwerty: "F3", kana: "F3" },
    keycode: "KC_F3", alternativeKeycodes: [], hidUsage: "0x07:0x3C", code: "F3",
    alsoCalled: ["F3"] },
  { name: "KeyFunctionFour", sections: ["functionRow"],
    legends: { qwerty: "F4", korean2Set: "F4", jisQwerty: "F4", kana: "F4" },
    keycode: "KC_F4", alternativeKeycodes: [], hidUsage: "0x07:0x3D", code: "F4",
    alsoCalled: ["F4"] },
  { name: "KeyFunctionFive", sections: ["functionRow"],
    legends: { qwerty: "F5", korean2Set: "F5", jisQwerty: "F5", kana: "F5" },
    keycode: "KC_F5", alternativeKeycodes: [], hidUsage: "0x07:0x3E", code: "F5",
    alsoCalled: ["F5"] },
  { name: "KeyFunctionSix", sections: ["functionRow"],
    legends: { qwerty: "F6", korean2Set: "F6", jisQwerty: "F6", kana: "F6" },
    keycode: "KC_F6", alternativeKeycodes: [], hidUsage: "0x07:0x3F", code: "F6",
    alsoCalled: ["F6"] },
  { name: "KeyFunctionSeven", sections: ["functionRow"],
    legends: { qwerty: "F7", korean2Set: "F7", jisQwerty: "F7", kana: "F7" },
    keycode: "KC_F7", alternativeKeycodes: [], hidUsage: "0x07:0x40", code: "F7",
    alsoCalled: ["F7"] },
  { name: "KeyFunctionEight", sections: ["functionRow"],
    legends: { qwerty: "F8", korean2Set: "F8", jisQwerty: "F8", kana: "F8" },
    keycode: "KC_F8", alternativeKeycodes: [], hidUsage: "0x07:0x41", code: "F8",
    alsoCalled: ["F8"] },
  { name: "KeyFunctionNine", sections: ["functionRow"],
    legends: { qwerty: "F9", korean2Set: "F9", jisQwerty: "F9", kana: "F9" },
    keycode: "KC_F9", alternativeKeycodes: [], hidUsage: "0x07:0x42", code: "F9",
    alsoCalled: ["F9"] },
  { name: "KeyFunctionTen", sections: ["functionRow"],
    legends: { qwerty: "F10", korean2Set: "F10", jisQwerty: "F10", kana: "F10" },
    keycode: "KC_F10", alternativeKeycodes: [], hidUsage: "0x07:0x43", code: "F10",
    alsoCalled: ["F10"] },
  { name: "KeyFunctionEleven", sections: ["functionRow"],
    legends: { qwerty: "F11", korean2Set: "F11", jisQwerty: "F11", kana: "F11" },
    keycode: "KC_F11", alternativeKeycodes: [], hidUsage: "0x07:0x44", code: "F11",
    alsoCalled: ["F11"] },
  { name: "KeyFunctionTwelve", sections: ["functionRow"],
    legends: { qwerty: "F12", korean2Set: "F12", jisQwerty: "F12", kana: "F12" },
    keycode: "KC_F12", alternativeKeycodes: [], hidUsage: "0x07:0x45", code: "F12",
    alsoCalled: ["F12"] },
  { name: "KeyFunctionThirteen", sections: ["functionRow"],
    legends: { qwerty: "F13", korean2Set: "F13", jisQwerty: "F13", kana: "F13" },
    keycode: "KC_F13", alternativeKeycodes: [], hidUsage: "0x07:0x68", code: "F13",
    alsoCalled: ["F13"] },
  { name: "KeyFunctionFourteen", sections: ["functionRow"],
    legends: { qwerty: "F14", korean2Set: "F14", jisQwerty: "F14", kana: "F14" },
    keycode: "KC_F14", alternativeKeycodes: [], hidUsage: "0x07:0x69", code: "F14",
    alsoCalled: ["F14"] },
  { name: "KeyFunctionFifteen", sections: ["functionRow"],
    legends: { qwerty: "F15", korean2Set: "F15", jisQwerty: "F15", kana: "F15" },
    keycode: "KC_F15", alternativeKeycodes: [], hidUsage: "0x07:0x6A", code: "F15",
    alsoCalled: ["F15"] },
  { name: "KeyFunctionSixteen", sections: ["functionRow"],
    legends: { qwerty: "F16", korean2Set: "F16", jisQwerty: "F16", kana: "F16" },
    keycode: "KC_F16", alternativeKeycodes: [], hidUsage: "0x07:0x6B", code: "F16",
    alsoCalled: ["F16"] },
  { name: "KeyFunctionSeventeen", sections: ["functionRow"],
    legends: { qwerty: "F17", korean2Set: "F17", jisQwerty: "F17", kana: "F17" },
    keycode: "KC_F17", alternativeKeycodes: [], hidUsage: "0x07:0x6C", code: "F17",
    alsoCalled: ["F17"] },
  { name: "KeyFunctionEighteen", sections: ["functionRow"],
    legends: { qwerty: "F18", korean2Set: "F18", jisQwerty: "F18", kana: "F18" },
    keycode: "KC_F18", alternativeKeycodes: [], hidUsage: "0x07:0x6D", code: "F18",
    alsoCalled: ["F18"] },
  { name: "KeyFunctionNineteen", sections: ["functionRow"],
    legends: { qwerty: "F19", korean2Set: "F19", jisQwerty: "F19", kana: "F19" },
    keycode: "KC_F19", alternativeKeycodes: [], hidUsage: "0x07:0x6E", code: "F19",
    alsoCalled: ["F19"] },
  { name: "KeyFunctionTwenty", sections: ["functionRow"],
    legends: { qwerty: "F20", korean2Set: "F20", jisQwerty: "F20", kana: "F20" },
    keycode: "KC_F20", alternativeKeycodes: [], hidUsage: "0x07:0x6F", code: "F20",
    alsoCalled: ["F20"] },
  { name: "KeyFunctionTwentyOne", sections: ["functionRow"],
    legends: { qwerty: "F21", korean2Set: "F21", jisQwerty: "F21", kana: "F21" },
    keycode: "KC_F21", alternativeKeycodes: [], hidUsage: "0x07:0x70", code: "F21",
    alsoCalled: ["F21"] },
  { name: "KeyFunctionTwentyTwo", sections: ["functionRow"],
    legends: { qwerty: "F22", korean2Set: "F22", jisQwerty: "F22", kana: "F22" },
    keycode: "KC_F22", alternativeKeycodes: [], hidUsage: "0x07:0x71", code: "F22",
    alsoCalled: ["F22"] },
  { name: "KeyFunctionTwentyThree", sections: ["functionRow"],
    legends: { qwerty: "F23", korean2Set: "F23", jisQwerty: "F23", kana: "F23" },
    keycode: "KC_F23", alternativeKeycodes: [], hidUsage: "0x07:0x72", code: "F23",
    alsoCalled: ["F23"] },
  { name: "KeyFunctionTwentyFour", sections: ["functionRow"],
    legends: { qwerty: "F24", korean2Set: "F24", jisQwerty: "F24", kana: "F24" },
    keycode: "KC_F24", alternativeKeycodes: [], hidUsage: "0x07:0x73", code: "F24",
    alsoCalled: ["F24"] },
  { name: "KeyHankakuZenkaku", sections: ["numberRow", "modifierRow"],
    legends: { qwerty: "`", korean2Set: "`", jisQwerty: "半角/全角", kana: "半角/全角" },
    keycode: "KC_GRV", alternativeKeycodes: [], hidUsage: "0x07:0x35", code: "Backquote",
    alsoCalled: ["Grave", "Accent", "Tilde", "Backtick", "Zenkaku", "Hankaku", "VK_OEM_AUTO", "VK_OEM_ENLW"] },
  { name: "KeyHo", sections: ["numberRow"],
    legends: { qwerty: "-", korean2Set: "-", jisQwerty: "-", kana: "ほ" },
    keycode: "KC_MINS", alternativeKeycodes: [], hidUsage: "0x07:0x2D", code: "Minus",
    alsoCalled: ["Minus", "Hyphen", "Dash"] },
  { name: "KeyHe", sections: ["numberRow"],
    legends: { qwerty: "=", korean2Set: "=", jisQwerty: "^", kana: "へ" },
    keycode: "KC_EQL", alternativeKeycodes: [], hidUsage: "0x07:0x2E", code: "Equal",
    alsoCalled: ["Caret", "Equals", "JapaneseCaret", "JISCaret"] },
  { name: "KeyDeleteLeft", sections: ["numberRow"],
    legends: { qwerty: "Backspace", korean2Set: "Backspace", jisQwerty: "Backspace", kana: "Backspace" },
    keycode: "KC_BSPC", alternativeKeycodes: [], hidUsage: "0x07:0x2A", code: "Backspace",
    alsoCalled: ["Backspace", "BS", "Delete (on Mac)"] },
  { name: "KeyTab", sections: ["qRow"],
    legends: { qwerty: "Tab", korean2Set: "Tab", jisQwerty: "Tab", kana: "Tab" },
    keycode: "KC_TAB", alternativeKeycodes: [], hidUsage: "0x07:0x2B", code: "Tab",
    alsoCalled: ["Tab"] },
  { name: "KeyDakuten", sections: ["qRow"],
    legends: { qwerty: "[", korean2Set: "[", jisQwerty: "@", kana: "゛" },
    keycode: "KC_LBRC", alternativeKeycodes: [], hidUsage: "0x07:0x2F", code: "BracketLeft",
    alsoCalled: ["JapaneseDakuten", "JIS At", "At", "US OpeningSquareBracket"] },
  { name: "KeyHandakuten", sections: ["qRow"],
    legends: { qwerty: "]", korean2Set: "]", jisQwerty: "[", kana: "゜" },
    keycode: "KC_RBRC", alternativeKeycodes: [], hidUsage: "0x07:0x30", code: "BracketRight",
    alsoCalled: ["JapaneseHandakuten", "JIS OpeningSquareBracket", "US ClosingSquareBracket"] },
  { name: "KeyISOEnter", sections: ["qRow", "aRow"],
    legends: { qwerty: "Enter", korean2Set: "Enter", jisQwerty: "Enter", kana: "Enter" },
    keycode: "KC_ENT", alternativeKeycodes: [], hidUsage: "0x07:0x28", code: "Enter",
    alsoCalled: ["Enter", "Return"] },
  { name: "KeyLeftControl", sections: ["aRow"],
    legends: { qwerty: "Control", korean2Set: "Control", jisQwerty: "Control", kana: "Control" },
    keycode: "KC_LCTL", alternativeKeycodes: [], hidUsage: "0x07:0xE0", code: "ControlLeft",
    alsoCalled: ["HHKB Control", "Control", "US Caps Lock position"] },
  { name: "KeyRe", sections: ["aRow"],
    legends: { qwerty: ";", korean2Set: ";", jisQwerty: ";", kana: "れ" },
    keycode: "KC_SCLN", alternativeKeycodes: [], hidUsage: "0x07:0x33", code: "Semicolon",
    alsoCalled: ["JIS Semicolon", "Semicolon", "JapaneseSemicolon", "JapaneseRe"] },
  { name: "KeyKe", sections: ["aRow"],
    legends: { qwerty: "'", korean2Set: "'", jisQwerty: ":", kana: "け" },
    keycode: "KC_QUOT", alternativeKeycodes: [], hidUsage: "0x07:0x34", code: "Quote",
    alsoCalled: ["JIS Colon", "US Apostrophe", "JapaneseColon", "JapaneseKe"] },
  { name: "KeyLeftShift", sections: ["zRow"],
    legends: { qwerty: "Shift", korean2Set: "Shift", jisQwerty: "Shift", kana: "Shift" },
    keycode: "KC_LSFT", alternativeKeycodes: [], hidUsage: "0x07:0xE1", code: "ShiftLeft",
    alsoCalled: ["LShift", "Left Shift", "LShft"] },
  { name: "KeyISOBackslash", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_NUBS", alternativeKeycodes: [], hidUsage: "0x07:0x64", code: "IntlBackslash",
    alsoCalled: ["Non-US Backslash", "ISO Backslash", "UK Backslash", "102nd key", "the key left of Z on ISO"] },
  { name: "KeyNe", sections: ["zRow"],
    legends: { qwerty: ",", korean2Set: ",", jisQwerty: ",", kana: "ね" },
    keycode: "KC_COMM", alternativeKeycodes: [], hidUsage: "0x07:0x36", code: "Comma",
    alsoCalled: ["Comma"] },
  { name: "KeyRu", sections: ["zRow"],
    legends: { qwerty: ".", korean2Set: ".", jisQwerty: ".", kana: "る" },
    keycode: "KC_DOT", alternativeKeycodes: [], hidUsage: "0x07:0x37", code: "Period",
    alsoCalled: ["Period", "Dot"] },
  { name: "KeyMe", sections: ["zRow"],
    legends: { qwerty: "/", korean2Set: "/", jisQwerty: "/", kana: "め" },
    keycode: "KC_SLSH", alternativeKeycodes: [], hidUsage: "0x07:0x38", code: "Slash",
    alsoCalled: ["Slash"] },
  { name: "KeyUpArrow", sections: ["zRow"],
    legends: { qwerty: "↑", korean2Set: "↑", jisQwerty: "↑", kana: "↑" },
    keycode: "KC_UP", alternativeKeycodes: [], hidUsage: "0x07:0x52", code: "ArrowUp",
    alsoCalled: ["Up", "Up Arrow"] },
  { name: "KeyRightShift", sections: ["zRow"],
    legends: { qwerty: "Shift", korean2Set: "Shift", jisQwerty: "Shift", kana: "Shift" },
    keycode: "KC_RSFT", alternativeKeycodes: [], hidUsage: "0x07:0xE5", code: "ShiftRight",
    alsoCalled: ["RShift", "Right Shift", "RShft"] },
  { name: "KeyHHKBLeftFunction", sections: ["modifierRow"],
    legends: { qwerty: "Fn", korean2Set: "Fn", jisQwerty: "Fn", kana: "Fn" },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Left Function", "LeftFn"] },
  { name: "KeyJISKatakanaHiragana", sections: ["jis", "modifierRow"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: "カタカナ", kana: "カタカナ" },
    keycode: "KC_INT2", alternativeKeycodes: [], hidUsage: "0x07:0x88", code: "KanaMode",
    alsoCalled: ["PC Katakana", "Windows JIS カタカナ/ひらがな", "International2", "KC_KANA"] },
  { name: "KeyLeftAuxiliary", sections: ["modifierRow"],
    legends: { qwerty: "⌥", korean2Set: "⌥", jisQwerty: "⌥", kana: "⌥" },
    keycode: "KC_LALT", alternativeKeycodes: [], hidUsage: "0x07:0xE2", code: "AltLeft",
    alsoCalled: ["LeftOpt", "LeftAlt", "LOpt", "LAlt", "LAux", "Left ◇"] },
  { name: "KeyLeftPrimary", sections: ["modifierRow"],
    legends: { qwerty: "⌘", korean2Set: "⌘", jisQwerty: "⌘", kana: "⌘" },
    keycode: "KC_LGUI", alternativeKeycodes: [], hidUsage: "0x07:0xE3", code: "MetaLeft",
    alsoCalled: ["LeftCommand", "LCmd", "LeftWin", "LWin", "LGUI", "Left ◆"] },
  { name: "KeySpacebar", sections: ["modifierRow"],
    legends: { qwerty: "Space", korean2Set: "Space", jisQwerty: "Space", kana: "Space" },
    keycode: "KC_SPC", alternativeKeycodes: [], hidUsage: "0x07:0x2C", code: "Space",
    alsoCalled: ["Spacebar", "Space"] },
  { name: "KeyRightPrimary", sections: ["generic"],
    legends: { qwerty: "⌘", korean2Set: "⌘", jisQwerty: "⌘", kana: "⌘" },
    keycode: "KC_RGUI", alternativeKeycodes: [], hidUsage: "0x07:0xE7", code: "MetaRight",
    alsoCalled: ["RightCommand", "RCmd", "RightWin", "RWin", "RGUI", "Right ◆"] },
  { name: "KeyRightAuxiliary", sections: ["modifierRow"],
    legends: { qwerty: "⌥", korean2Set: "⌥", jisQwerty: "⌥", kana: "⌥" },
    keycode: "KC_RALT", alternativeKeycodes: [], hidUsage: "0x07:0xE6", code: "AltRight",
    alsoCalled: ["RightOpt", "RightAlt", "ROpt", "RAlt", "RAux", "AltGr", "Right ◇"] },
  { name: "KeyHHKBRightFunction", sections: ["modifierRow"],
    legends: { qwerty: "Fn", korean2Set: "Fn", jisQwerty: "Fn", kana: "Fn" },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Right Function", "RightFn"] },
  { name: "KeyLeftArrow", sections: ["modifierRow"],
    legends: { qwerty: "←", korean2Set: "←", jisQwerty: "←", kana: "←" },
    keycode: "KC_LEFT", alternativeKeycodes: [], hidUsage: "0x07:0x50", code: "ArrowLeft",
    alsoCalled: ["Left", "Left Arrow"] },
  { name: "KeyDownArrow", sections: ["modifierRow"],
    legends: { qwerty: "↓", korean2Set: "↓", jisQwerty: "↓", kana: "↓" },
    keycode: "KC_DOWN", alternativeKeycodes: [], hidUsage: "0x07:0x51", code: "ArrowDown",
    alsoCalled: ["Down", "Down Arrow"] },
  { name: "KeyRightArrow", sections: ["modifierRow"],
    legends: { qwerty: "→", korean2Set: "→", jisQwerty: "→", kana: "→" },
    keycode: "KC_RGHT", alternativeKeycodes: [], hidUsage: "0x07:0x4F", code: "ArrowRight",
    alsoCalled: ["Right", "Right Arrow"] },
  { name: "KeyUSLeftControl", sections: ["layoutSpecific"],
    legends: { qwerty: "Control", korean2Set: "Control", jisQwerty: "Control", kana: "Control" },
    keycode: "KC_LCTL", alternativeKeycodes: [], hidUsage: "0x07:0xE0", code: "ControlLeft",
    alsoCalled: ["LCtrl", "Left Control", "LCtl"] },
  { name: "KeyRightControl", sections: ["generic"],
    legends: { qwerty: "Control", korean2Set: "Control", jisQwerty: "Control", kana: "Control" },
    keycode: "KC_RCTL", alternativeKeycodes: [], hidUsage: "0x07:0xE4", code: "ControlRight",
    alsoCalled: ["RCtrl", "Right Control", "RCtl"] },
  { name: "KeyWINMenu", sections: ["layoutSpecific"],
    legends: { qwerty: "Menu", korean2Set: "Menu", jisQwerty: "Menu", kana: "Menu" },
    keycode: "KC_APP", alternativeKeycodes: [], hidUsage: "0x07:0x65", code: "ContextMenu",
    alsoCalled: ["Application", "App", "Context Menu"] },
  { name: "KeyKTSHangulToggle", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: "한/영", jisQwerty: null, kana: null },
    keycode: "KC_LNG1", alternativeKeycodes: [], hidUsage: "0x07:0x90", code: "Lang1",
    alsoCalled: ["한/영", "HanYeong", "Hangul", "VK_HANGUL", "KC_HAEN", "Lang1"] },
  { name: "KeyKTSHanja", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: "한자", jisQwerty: null, kana: null },
    keycode: "KC_LNG2", alternativeKeycodes: [], hidUsage: "0x07:0x91", code: "Lang2",
    alsoCalled: ["한자", "Hanja", "VK_HANJA", "KC_HANJ", "Lang2"] },
  { name: "KeyMACGlobe", sections: ["layoutSpecific"],
    legends: { qwerty: "fn 🌐", korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: "0xFF:0x03", code: "Fn",
    alsoCalled: ["Globe", "🌐", "fn", "Apple fn", "kVK_Function", "Karabiner fn"] },
  { name: "KeyMACTouchID", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Touch ID", "Lock key"] },
  { name: "KeyMACMissionControl", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_MCTL", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Mission Control", "KC_MISSION_CONTROL"] },
  { name: "KeyMACLaunchpad", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_LPAD", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Launchpad", "KC_LAUNCHPAD"] },
  { name: "KeyWINTaskView", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Task View", "Win+Tab", "Keychron 0x7F07"] },
  { name: "KeyWINFileExplorer", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["File Explorer", "Win+E", "Keychron 0x7F08"] },
  { name: "KeyWINScreenshot", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Screenshot", "Keychron 0x7F09"] },
  { name: "KeyWINCortana", sections: ["layoutSpecific"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Cortana", "Keychron 0x7F0A"] },
  { name: "KeyHHKBUSFunction", sections: ["layoutSpecific"],
    legends: { qwerty: "Fn", korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["HHKB US Fn", "the Fn right of right Shift"] },
  { name: "KeyHHKBFunctionTwo", sections: ["layoutSpecific"],
    legends: { qwerty: "Fn2", korean2Set: "Fn2", jisQwerty: "Fn2", kana: "Fn2" },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Fn2", "HHKB Studio Fn2"] },
  { name: "KeyHHKBFunctionThree", sections: ["layoutSpecific"],
    legends: { qwerty: "Fn3", korean2Set: "Fn3", jisQwerty: "Fn3", kana: "Fn3" },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Fn3", "HHKB Studio Fn3"] },
  { name: "KeyMomentaryLayerZero", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MO(0)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["MO(0)", "Momentary layer 0"] },
  { name: "KeyMomentaryLayerOne", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MO(1)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["MO(1)", "Momentary layer 1"] },
  { name: "KeyMomentaryLayerTwo", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MO(2)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["MO(2)", "Momentary layer 2"] },
  { name: "KeyMomentaryLayerThree", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MO(3)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["MO(3)", "Momentary layer 3"] },
  { name: "KeyMoveToLayerZero", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "TO(0)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["TO(0)", "Move to layer 0"] },
  { name: "KeyMoveToLayerOne", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "TO(1)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["TO(1)", "Move to layer 1"] },
  { name: "KeyMoveToLayerTwo", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "TO(2)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["TO(2)", "Move to layer 2"] },
  { name: "KeyMoveToLayerThree", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "TO(3)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["TO(3)", "Move to layer 3"] },
  { name: "KeyToggleLayerZero", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "TG(0)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["TG(0)", "Toggle layer 0"] },
  { name: "KeyToggleLayerOne", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "TG(1)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["TG(1)", "Toggle layer 1"] },
  { name: "KeyToggleLayerTwo", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "TG(2)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["TG(2)", "Toggle layer 2"] },
  { name: "KeyToggleLayerThree", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "TG(3)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["TG(3)", "Toggle layer 3"] },
  { name: "KeyMomentaryNextLayer", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MO(NEXT)", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["MO(NEXT)", "Function layer", "Fn layer", "Momentary next layer"] },
  { name: "KeyNoOp", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_NO", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["KC_NO", "XXXXXXX", "No-op", "No operation", "Disabled"] },
  { name: "KeyPassthrough", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_TRNS", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["KC_TRNS", "_______", "Transparent", "Passthrough", "▽"] },
  { name: "KeyReservedForFutureUse", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_NO", alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Reserved", "RFU", "Reserved for future use"] },
  { name: "KeyAbstract", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Undefined", "Implementation-defined", "Abstract key"] },
  { name: "KeyKeyboardHardwareControl", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Hardware control", "Keyboard control", "Bluetooth pairing", "Backlight", "RGB", "Profile switch", "Pointing-stick speed", "QK_BOOT", "Bootloader", "Bluetooth slots", "RGB_*", "NK_TOGG", "NKRO toggle", "QK_CLEAR_EEPROM", "Factory reset", "Win lock"] },
  { name: "KeyUniversalShift", sections: ["generic"],
    legends: { qwerty: "Shift", korean2Set: "Shift", jisQwerty: "Shift", kana: "Shift" },
    keycode: "KC_LSFT", alternativeKeycodes: [], hidUsage: "0x07:0xE1", code: "ShiftLeft",
    alsoCalled: ["Shift", "Either Shift"] },
  { name: "KeyUniversalControl", sections: ["generic"],
    legends: { qwerty: "Control", korean2Set: "Control", jisQwerty: "Control", kana: "Control" },
    keycode: "KC_LCTL", alternativeKeycodes: [], hidUsage: "0x07:0xE0", code: "ControlLeft",
    alsoCalled: ["Control", "Ctrl", "Either Control"] },
  { name: "KeyUniversalAuxiliary", sections: ["generic"],
    legends: { qwerty: "⌥", korean2Set: "⌥", jisQwerty: "⌥", kana: "⌥" },
    keycode: "KC_LALT", alternativeKeycodes: [], hidUsage: "0x07:0xE2", code: "AltLeft",
    alsoCalled: ["Option", "Alt", "Either Option"] },
  { name: "KeyUniversalPrimary", sections: ["generic"],
    legends: { qwerty: "⌘", korean2Set: "⌘", jisQwerty: "⌘", kana: "⌘" },
    keycode: "KC_LGUI", alternativeKeycodes: [], hidUsage: "0x07:0xE3", code: "MetaLeft",
    alsoCalled: ["Command", "Win", "GUI", "Either Command"] },
  { name: "KeyHHKBUniversalFunction", sections: ["generic"],
    legends: { qwerty: "Fn", korean2Set: "Fn", jisQwerty: "Fn", kana: "Fn" },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Fn", "Either HHKB Fn"] },
  { name: "KeyVirtualFunction", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Virtual Fn", "Karabiner Fn", "Remapper Fn"] },
  { name: "KeyLangThree", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_LNG3", alternativeKeycodes: [], hidUsage: "0x07:0x92", code: "Lang3",
    alsoCalled: ["LANG3", "Katakana (HID name)"] },
  { name: "KeyLangFour", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_LNG4", alternativeKeycodes: [], hidUsage: "0x07:0x93", code: "Lang4",
    alsoCalled: ["LANG4", "Hiragana (HID name)"] },
  { name: "KeyLangFive", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_LNG5", alternativeKeycodes: [], hidUsage: "0x07:0x94", code: "Lang5",
    alsoCalled: ["LANG5", "Zenkaku/Hankaku (HID name)"] },
  { name: "KeyCalculator", sections: ["generic"],
    legends: { qwerty: "Calc", korean2Set: "Calc", jisQwerty: "Calc", kana: "Calc" },
    keycode: "KC_CALC", alternativeKeycodes: [], hidUsage: "0x0C:0x192", code: "LaunchApp2",
    alsoCalled: ["Calculator", "Calc"] },
  { name: "KeySystemSleep", sections: ["generic"],
    legends: { qwerty: "Sleep", korean2Set: "Sleep", jisQwerty: "Sleep", kana: "Sleep" },
    keycode: "KC_SLEP", alternativeKeycodes: [], hidUsage: "0x01:0x82", code: "Sleep",
    alsoCalled: ["Sleep"] },
  { name: "KeyClear", sections: ["generic"],
    legends: { qwerty: "Clear", korean2Set: "Clear", jisQwerty: "Clear", kana: "Clear" },
    keycode: "KC_CLR", alternativeKeycodes: [], hidUsage: "0x07:0x9C", code: null,
    alsoCalled: ["Clear", "KC_CLEAR"] },
  { name: "KeyMediaFastForward", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_MFFD", alternativeKeycodes: [], hidUsage: "0x0C:0xB3", code: null,
    alsoCalled: ["Fast Forward"] },
  { name: "KeyMediaRewind", sections: ["generic"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "KC_MRWD", alternativeKeycodes: [], hidUsage: "0x0C:0xB4", code: null,
    alsoCalled: ["Rewind"] },
  { name: "KeyCapsLock", sections: ["generic"],
    legends: { qwerty: "Caps Lock", korean2Set: "Caps Lock", jisQwerty: "Caps Lock", kana: "Caps Lock" },
    keycode: "KC_CAPS", alternativeKeycodes: [], hidUsage: "0x07:0x39", code: "CapsLock",
    alsoCalled: ["CapsLock", "Caps"] },
  { name: "KeyPrintScreen", sections: ["generic"],
    legends: { qwerty: "PrtSc", korean2Set: "PrtSc", jisQwerty: "PrtSc", kana: "PrtSc" },
    keycode: "KC_PSCR", alternativeKeycodes: [], hidUsage: "0x07:0x46", code: "PrintScreen",
    alsoCalled: ["Print Screen", "PrtSc", "F13 (on Mac)"] },
  { name: "KeyScrollLock", sections: ["generic"],
    legends: { qwerty: "ScrLk", korean2Set: "ScrLk", jisQwerty: "ScrLk", kana: "ScrLk" },
    keycode: "KC_SCRL", alternativeKeycodes: [], hidUsage: "0x07:0x47", code: "ScrollLock",
    alsoCalled: ["Scroll Lock", "ScrLk", "F14 (on Mac)"] },
  { name: "KeyPause", sections: ["generic"],
    legends: { qwerty: "Pause", korean2Set: "Pause", jisQwerty: "Pause", kana: "Pause" },
    keycode: "KC_PAUS", alternativeKeycodes: [], hidUsage: "0x07:0x48", code: "Pause",
    alsoCalled: ["Pause", "Break", "PauseBreak", "F15 (on Mac)"] },
  { name: "KeyVolumeUp", sections: ["generic"],
    legends: { qwerty: "Vol+", korean2Set: "Vol+", jisQwerty: "Vol+", kana: "Vol+" },
    keycode: "KC_VOLU", alternativeKeycodes: [], hidUsage: "0x0C:0xE9", code: "AudioVolumeUp",
    alsoCalled: ["Volume Up"] },
  { name: "KeyVolumeDown", sections: ["generic"],
    legends: { qwerty: "Vol−", korean2Set: "Vol−", jisQwerty: "Vol−", kana: "Vol−" },
    keycode: "KC_VOLD", alternativeKeycodes: [], hidUsage: "0x0C:0xEA", code: "AudioVolumeDown",
    alsoCalled: ["Volume Down"] },
  { name: "KeyMute", sections: ["generic"],
    legends: { qwerty: "Mute", korean2Set: "Mute", jisQwerty: "Mute", kana: "Mute" },
    keycode: "KC_MUTE", alternativeKeycodes: [], hidUsage: "0x0C:0xE2", code: "AudioVolumeMute",
    alsoCalled: ["Mute"] },
  { name: "KeyMediaPlayPause", sections: ["generic"],
    legends: { qwerty: "▶︎❚❚", korean2Set: "▶︎❚❚", jisQwerty: "▶︎❚❚", kana: "▶︎❚❚" },
    keycode: "KC_MPLY", alternativeKeycodes: [], hidUsage: "0x0C:0xCD", code: "MediaPlayPause",
    alsoCalled: ["Play/Pause", "Play"] },
  { name: "KeyMediaNextTrack", sections: ["generic"],
    legends: { qwerty: "▶︎▶︎", korean2Set: "▶︎▶︎", jisQwerty: "▶︎▶︎", kana: "▶︎▶︎" },
    keycode: "KC_MNXT", alternativeKeycodes: [], hidUsage: "0x0C:0xB5", code: "MediaTrackNext",
    alsoCalled: ["Next Track"] },
  { name: "KeyMediaPreviousTrack", sections: ["generic"],
    legends: { qwerty: "◀︎◀︎", korean2Set: "◀︎◀︎", jisQwerty: "◀︎◀︎", kana: "◀︎◀︎" },
    keycode: "KC_MPRV", alternativeKeycodes: [], hidUsage: "0x0C:0xB6", code: "MediaTrackPrevious",
    alsoCalled: ["Previous Track"] },
  { name: "KeyEject", sections: ["generic"],
    legends: { qwerty: "⏏", korean2Set: "⏏", jisQwerty: "⏏", kana: "⏏" },
    keycode: "KC_EJCT", alternativeKeycodes: [], hidUsage: "0x0C:0xB8", code: "Eject",
    alsoCalled: ["Eject"] },
  { name: "KeyBrightnessUp", sections: ["generic"],
    legends: { qwerty: "☀+", korean2Set: "☀+", jisQwerty: "☀+", kana: "☀+" },
    keycode: "KC_BRIU", alternativeKeycodes: [], hidUsage: "0x0C:0x6F", code: null,
    alsoCalled: ["Brightness Up"] },
  { name: "KeyBrightnessDown", sections: ["generic"],
    legends: { qwerty: "☀−", korean2Set: "☀−", jisQwerty: "☀−", kana: "☀−" },
    keycode: "KC_BRID", alternativeKeycodes: [], hidUsage: "0x0C:0x70", code: null,
    alsoCalled: ["Brightness Down"] },
  { name: "KeySystemPower", sections: ["generic"],
    legends: { qwerty: "Power", korean2Set: "Power", jisQwerty: "Power", kana: "Power" },
    keycode: "KC_PWR", alternativeKeycodes: [], hidUsage: "0x01:0x81", code: "Power",
    alsoCalled: ["Power"] },
  { name: "KeyLeftMouseButton", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_BTN1", alternativeKeycodes: ["KC_BTN1"], hidUsage: "0x09:0x01", code: null,
    alsoCalled: ["Left click", "Mouse button 1"] },
  { name: "KeyRightMouseButton", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_BTN2", alternativeKeycodes: ["KC_BTN2"], hidUsage: "0x09:0x02", code: null,
    alsoCalled: ["Right click", "Mouse button 2"] },
  { name: "KeyMiddleMouseButton", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_BTN3", alternativeKeycodes: ["KC_BTN3"], hidUsage: "0x09:0x03", code: null,
    alsoCalled: ["Middle click", "Mouse button 3"] },
  { name: "KeyMouseButtonFour", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_BTN4", alternativeKeycodes: ["KC_BTN4"], hidUsage: "0x09:0x04", code: null,
    alsoCalled: ["Mouse button 4", "Back"] },
  { name: "KeyMouseButtonFive", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_BTN5", alternativeKeycodes: ["KC_BTN5"], hidUsage: "0x09:0x05", code: null,
    alsoCalled: ["Mouse button 5", "Forward"] },
  { name: "KeyMouseButtonSix", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_BTN6", alternativeKeycodes: ["KC_BTN6"], hidUsage: "0x09:0x06", code: null,
    alsoCalled: ["Mouse button 6"] },
  { name: "KeyMouseButtonSeven", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_BTN7", alternativeKeycodes: ["KC_BTN7"], hidUsage: "0x09:0x07", code: null,
    alsoCalled: ["Mouse button 7"] },
  { name: "KeyMouseButtonEight", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_BTN8", alternativeKeycodes: ["KC_BTN8"], hidUsage: "0x09:0x08", code: null,
    alsoCalled: ["Mouse button 8"] },
  { name: "KeyMouseMoveUp", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_UP", alternativeKeycodes: ["KC_MS_U"], hidUsage: "0x01:0x31", code: null,
    alsoCalled: ["KC_MS_U"] },
  { name: "KeyMouseMoveDown", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_DOWN", alternativeKeycodes: ["KC_MS_D"], hidUsage: "0x01:0x31", code: null,
    alsoCalled: ["KC_MS_D"] },
  { name: "KeyMouseMoveLeft", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_LEFT", alternativeKeycodes: ["KC_MS_L"], hidUsage: "0x01:0x30", code: null,
    alsoCalled: ["KC_MS_L"] },
  { name: "KeyMouseMoveRight", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_RGHT", alternativeKeycodes: ["KC_MS_R"], hidUsage: "0x01:0x30", code: null,
    alsoCalled: ["KC_MS_R"] },
  { name: "KeyMouseWheelUp", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_WHLU", alternativeKeycodes: ["KC_WH_U"], hidUsage: "0x01:0x38", code: null,
    alsoCalled: ["KC_WH_U"] },
  { name: "KeyMouseWheelDown", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_WHLD", alternativeKeycodes: ["KC_WH_D"], hidUsage: "0x01:0x38", code: null,
    alsoCalled: ["KC_WH_D"] },
  { name: "KeyMouseWheelLeft", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_WHLL", alternativeKeycodes: ["KC_WH_L"], hidUsage: "0x0C:0x238", code: null,
    alsoCalled: ["KC_WH_L"] },
  { name: "KeyMouseWheelRight", sections: ["mouse"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: "MS_WHLR", alternativeKeycodes: ["KC_WH_R"], hidUsage: "0x0C:0x238", code: null,
    alsoCalled: ["KC_WH_R"] },
  { name: "KeyInsert", sections: ["navigation"],
    legends: { qwerty: "Insert", korean2Set: "Insert", jisQwerty: "Insert", kana: "Insert" },
    keycode: "KC_INS", alternativeKeycodes: [], hidUsage: "0x07:0x49", code: "Insert",
    alsoCalled: ["Ins", "Help (on Mac)"] },
  { name: "KeyHome", sections: ["navigation"],
    legends: { qwerty: "Home", korean2Set: "Home", jisQwerty: "Home", kana: "Home" },
    keycode: "KC_HOME", alternativeKeycodes: [], hidUsage: "0x07:0x4A", code: "Home",
    alsoCalled: ["Home"] },
  { name: "KeyPageUp", sections: ["navigation"],
    legends: { qwerty: "Page Up", korean2Set: "Page Up", jisQwerty: "Page Up", kana: "Page Up" },
    keycode: "KC_PGUP", alternativeKeycodes: [], hidUsage: "0x07:0x4B", code: "PageUp",
    alsoCalled: ["PgUp"] },
  { name: "KeyDeleteRight", sections: ["navigation"],
    legends: { qwerty: "Delete", korean2Set: "Delete", jisQwerty: "Delete", kana: "Delete" },
    keycode: "KC_DEL", alternativeKeycodes: [], hidUsage: "0x07:0x4C", code: "Delete",
    alsoCalled: ["Delete", "Del", "Forward Delete", "DeleteForward"] },
  { name: "KeyEnd", sections: ["navigation"],
    legends: { qwerty: "End", korean2Set: "End", jisQwerty: "End", kana: "End" },
    keycode: "KC_END", alternativeKeycodes: [], hidUsage: "0x07:0x4D", code: "End",
    alsoCalled: ["End"] },
  { name: "KeyPageDown", sections: ["navigation"],
    legends: { qwerty: "Page Down", korean2Set: "Page Down", jisQwerty: "Page Down", kana: "Page Down" },
    keycode: "KC_PGDN", alternativeKeycodes: [], hidUsage: "0x07:0x4E", code: "PageDown",
    alsoCalled: ["PgDn"] },
  { name: "KeyWINNumlock", sections: ["numpad"],
    legends: { qwerty: "Num Lock", korean2Set: "Num Lock", jisQwerty: "Num Lock", kana: "Num Lock" },
    keycode: "KC_NUM", alternativeKeycodes: [], hidUsage: "0x07:0x53", code: "NumLock",
    alsoCalled: ["Num Lock", "NumLk", "Clear (on Mac)"] },
  { name: "KeyNumpadDivide", sections: ["numpad"],
    legends: { qwerty: "/", korean2Set: "/", jisQwerty: "/", kana: "/" },
    keycode: "KC_PSLS", alternativeKeycodes: [], hidUsage: "0x07:0x54", code: "NumpadDivide",
    alsoCalled: ["Numpad Slash", "KP /"] },
  { name: "KeyNumpadMultiply", sections: ["numpad"],
    legends: { qwerty: "*", korean2Set: "*", jisQwerty: "*", kana: "*" },
    keycode: "KC_PAST", alternativeKeycodes: [], hidUsage: "0x07:0x55", code: "NumpadMultiply",
    alsoCalled: ["Numpad Asterisk", "KP *"] },
  { name: "KeyNumpadMinus", sections: ["numpad"],
    legends: { qwerty: "-", korean2Set: "-", jisQwerty: "-", kana: "-" },
    keycode: "KC_PMNS", alternativeKeycodes: [], hidUsage: "0x07:0x56", code: "NumpadSubtract",
    alsoCalled: ["Numpad Subtract", "KP -"] },
  { name: "KeyNumpadPlus", sections: ["numpad"],
    legends: { qwerty: "+", korean2Set: "+", jisQwerty: "+", kana: "+" },
    keycode: "KC_PPLS", alternativeKeycodes: [], hidUsage: "0x07:0x57", code: "NumpadAdd",
    alsoCalled: ["Numpad Add", "KP +"] },
  { name: "KeyNumpadEnter", sections: ["numpad"],
    legends: { qwerty: "Enter", korean2Set: "Enter", jisQwerty: "Enter", kana: "Enter" },
    keycode: "KC_PENT", alternativeKeycodes: [], hidUsage: "0x07:0x58", code: "NumpadEnter",
    alsoCalled: ["KP Enter", "Enter (keypad)"] },
  { name: "KeyNumpadOne", sections: ["numpad"],
    legends: { qwerty: "1", korean2Set: "1", jisQwerty: "1", kana: "1" },
    keycode: "KC_P1", alternativeKeycodes: [], hidUsage: "0x07:0x59", code: "Numpad1",
    alsoCalled: ["Numpad1", "KP 1"] },
  { name: "KeyNumpadTwo", sections: ["numpad"],
    legends: { qwerty: "2", korean2Set: "2", jisQwerty: "2", kana: "2" },
    keycode: "KC_P2", alternativeKeycodes: [], hidUsage: "0x07:0x5A", code: "Numpad2",
    alsoCalled: ["Numpad2", "KP 2"] },
  { name: "KeyNumpadThree", sections: ["numpad"],
    legends: { qwerty: "3", korean2Set: "3", jisQwerty: "3", kana: "3" },
    keycode: "KC_P3", alternativeKeycodes: [], hidUsage: "0x07:0x5B", code: "Numpad3",
    alsoCalled: ["Numpad3", "KP 3"] },
  { name: "KeyNumpadFour", sections: ["numpad"],
    legends: { qwerty: "4", korean2Set: "4", jisQwerty: "4", kana: "4" },
    keycode: "KC_P4", alternativeKeycodes: [], hidUsage: "0x07:0x5C", code: "Numpad4",
    alsoCalled: ["Numpad4", "KP 4"] },
  { name: "KeyNumpadFive", sections: ["numpad"],
    legends: { qwerty: "5", korean2Set: "5", jisQwerty: "5", kana: "5" },
    keycode: "KC_P5", alternativeKeycodes: [], hidUsage: "0x07:0x5D", code: "Numpad5",
    alsoCalled: ["Numpad5", "KP 5"] },
  { name: "KeyNumpadSix", sections: ["numpad"],
    legends: { qwerty: "6", korean2Set: "6", jisQwerty: "6", kana: "6" },
    keycode: "KC_P6", alternativeKeycodes: [], hidUsage: "0x07:0x5E", code: "Numpad6",
    alsoCalled: ["Numpad6", "KP 6"] },
  { name: "KeyNumpadSeven", sections: ["numpad"],
    legends: { qwerty: "7", korean2Set: "7", jisQwerty: "7", kana: "7" },
    keycode: "KC_P7", alternativeKeycodes: [], hidUsage: "0x07:0x5F", code: "Numpad7",
    alsoCalled: ["Numpad7", "KP 7"] },
  { name: "KeyNumpadEight", sections: ["numpad"],
    legends: { qwerty: "8", korean2Set: "8", jisQwerty: "8", kana: "8" },
    keycode: "KC_P8", alternativeKeycodes: [], hidUsage: "0x07:0x60", code: "Numpad8",
    alsoCalled: ["Numpad8", "KP 8"] },
  { name: "KeyNumpadNine", sections: ["numpad"],
    legends: { qwerty: "9", korean2Set: "9", jisQwerty: "9", kana: "9" },
    keycode: "KC_P9", alternativeKeycodes: [], hidUsage: "0x07:0x61", code: "Numpad9",
    alsoCalled: ["Numpad9", "KP 9"] },
  { name: "KeyNumpadZero", sections: ["numpad"],
    legends: { qwerty: "0", korean2Set: "0", jisQwerty: "0", kana: "0" },
    keycode: "KC_P0", alternativeKeycodes: [], hidUsage: "0x07:0x62", code: "Numpad0",
    alsoCalled: ["Numpad0", "KP 0"] },
  { name: "KeyNumpadDecimal", sections: ["numpad"],
    legends: { qwerty: ".", korean2Set: ".", jisQwerty: ".", kana: "." },
    keycode: "KC_PDOT", alternativeKeycodes: [], hidUsage: "0x07:0x63", code: "NumpadDecimal",
    alsoCalled: ["Numpad Period", "KP ."] },
  { name: "KeyNumpadEquals", sections: ["numpad"],
    legends: { qwerty: "=", korean2Set: "=", jisQwerty: "=", kana: "=" },
    keycode: "KC_PEQL", alternativeKeycodes: [], hidUsage: "0x07:0x67", code: "NumpadEqual",
    alsoCalled: ["Numpad Equals", "KP ="] },
  { name: "KeyNumpadComma", sections: ["numpad"],
    legends: { qwerty: ",", korean2Set: ",", jisQwerty: ",", kana: "," },
    keycode: "KC_PCMM", alternativeKeycodes: [], hidUsage: "0x07:0x85", code: "NumpadComma",
    alsoCalled: ["JIS Numpad Comma", "KP ,"] },
  { name: "KeyNumpadTopOne", sections: ["numpad"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Numpad top row, key 1 (AL21W)"] },
  { name: "KeyNumpadTopTwo", sections: ["numpad"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Numpad top row, key 2 (AL21W)"] },
  { name: "KeyNumpadTopThree", sections: ["numpad"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Numpad top row, key 3 (AL21W)"] },
  { name: "KeyNumpadTopFour", sections: ["numpad"],
    legends: { qwerty: null, korean2Set: null, jisQwerty: null, kana: null },
    keycode: null, alternativeKeycodes: [], hidUsage: null, code: null,
    alsoCalled: ["Numpad top row, key 4 (AL21W)"] },
]);

export const SECTIONS: readonly Section[] = Object.freeze([
  { id: "alphabetical", title: "Alphabetical", keys: ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP", "KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM"] },
  { id: "numerical", title: "Numerical", keys: ["KeyOne", "KeyTwo", "KeyThree", "KeyFour", "KeyFive", "KeySix", "KeySeven", "KeyEight", "KeyNine", "KeyZero"] },
  { id: "jis", title: "JIS Keys", keys: ["KeyLongKatakana", "KeyMu", "KeyRo", "KeyJISKatakanaHiragana", "KeyJISMacEnglish", "KeyJISMacKana", "KeyJISMuhenkan", "KeyJISHenkan"] },
  { id: "functionRow", title: "Function Row", keys: ["KeyEscape", "KeyFunctionOne", "KeyFunctionTwo", "KeyFunctionThree", "KeyFunctionFour", "KeyFunctionFive", "KeyFunctionSix", "KeyFunctionSeven", "KeyFunctionEight", "KeyFunctionNine", "KeyFunctionTen", "KeyFunctionEleven", "KeyFunctionTwelve", "KeyFunctionThirteen", "KeyFunctionFourteen", "KeyFunctionFifteen", "KeyFunctionSixteen", "KeyFunctionSeventeen", "KeyFunctionEighteen", "KeyFunctionNineteen", "KeyFunctionTwenty", "KeyFunctionTwentyOne", "KeyFunctionTwentyTwo", "KeyFunctionTwentyThree", "KeyFunctionTwentyFour"] },
  { id: "numberRow", title: "Number Row", keys: ["KeyHankakuZenkaku", "numerical", "KeyHo", "KeyHe", "KeyLongKatakana", "KeyDeleteLeft"] },
  { id: "qRow", title: "Q-Row", keys: ["KeyTab", "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP", "KeyDakuten", "KeyHandakuten", "KeyISOEnter"] },
  { id: "aRow", title: "A-Row", keys: ["KeyLeftControl", "KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "KeyRe", "KeyKe", "KeyMu", "KeyISOEnter"] },
  { id: "zRow", title: "Z-Row", keys: ["KeyLeftShift", "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "KeyNe", "KeyRu", "KeyMe", "KeyRo", "KeyUpArrow", "KeyRightShift"] },
  { id: "modifierRow", title: "Modifier row", keys: ["KeyHHKBLeftFunction", "KeyHankakuZenkaku", "KeyLeftAuxiliary", "KeyLeftPrimary", "KeyJISMacEnglish", "KeySpacebar", "KeyJISMacKana", "KeyJISKatakanaHiragana", "KeyRightAuxiliary", "KeyHHKBRightFunction", "KeyLeftArrow", "KeyDownArrow", "KeyRightArrow"] },
  { id: "layoutSpecific", title: "Layout-specific keys", keys: ["KeyUSLeftControl", "KeyWINMenu", "KeyISOBackslash", "KeyKTSHangulToggle", "KeyKTSHanja", "KeyMACGlobe", "KeyMACTouchID", "KeyMACMissionControl", "KeyMACLaunchpad", "KeyWINTaskView", "KeyWINFileExplorer", "KeyWINScreenshot", "KeyWINCortana", "KeyHHKBUSFunction", "KeyHHKBFunctionTwo", "KeyHHKBFunctionThree"] },
  { id: "generic", title: "Generic keys", keys: ["KeyMomentaryLayerZero", "KeyMomentaryLayerOne", "KeyMomentaryLayerTwo", "KeyMomentaryLayerThree", "KeyMoveToLayerZero", "KeyMoveToLayerOne", "KeyMoveToLayerTwo", "KeyMoveToLayerThree", "KeyToggleLayerZero", "KeyToggleLayerOne", "KeyToggleLayerTwo", "KeyToggleLayerThree", "KeyMomentaryNextLayer", "KeyNoOp", "KeyPassthrough", "KeyAbstract", "KeyReservedForFutureUse", "KeyKeyboardHardwareControl", "KeyUniversalShift", "KeyUniversalControl", "KeyUniversalAuxiliary", "KeyUniversalPrimary", "KeyHHKBUniversalFunction", "KeyVirtualFunction", "KeyRightControl", "KeyRightPrimary", "KeyCapsLock", "KeyPrintScreen", "KeyScrollLock", "KeyPause", "KeyLangThree", "KeyLangFour", "KeyLangFive", "KeyVolumeUp", "KeyVolumeDown", "KeyMute", "KeyMediaPlayPause", "KeyMediaNextTrack", "KeyMediaPreviousTrack", "KeyMediaFastForward", "KeyMediaRewind", "KeyEject", "KeyBrightnessUp", "KeyBrightnessDown", "KeySystemPower", "KeySystemSleep", "KeyCalculator", "KeyClear"] },
  { id: "mouse", title: "Mouse keys", keys: ["KeyLeftMouseButton", "KeyRightMouseButton", "KeyMiddleMouseButton", "KeyMouseButtonFour", "KeyMouseButtonFive", "KeyMouseButtonSix", "KeyMouseButtonSeven", "KeyMouseButtonEight", "KeyMouseMoveUp", "KeyMouseMoveDown", "KeyMouseMoveLeft", "KeyMouseMoveRight", "KeyMouseWheelUp", "KeyMouseWheelDown", "KeyMouseWheelLeft", "KeyMouseWheelRight"] },
  { id: "navigation", title: "Navigation keys", keys: ["KeyInsert", "KeyHome", "KeyPageUp", "KeyDeleteRight", "KeyEnd", "KeyPageDown"] },
  { id: "numpad", title: "Numpad keys", keys: ["KeyWINNumlock", "KeyNumpadDivide", "KeyNumpadMultiply", "KeyNumpadMinus", "KeyNumpadPlus", "KeyNumpadEnter", "KeyNumpadSeven", "KeyNumpadEight", "KeyNumpadNine", "KeyNumpadFour", "KeyNumpadFive", "KeyNumpadSix", "KeyNumpadOne", "KeyNumpadTwo", "KeyNumpadThree", "KeyNumpadZero", "KeyNumpadDecimal", "KeyNumpadEquals", "KeyNumpadComma", "KeyNumpadTopOne", "KeyNumpadTopTwo", "KeyNumpadTopThree", "KeyNumpadTopFour"] },
]);

// Accepted alternative name -> canonical name.
export const ALIASES: Readonly<Record<KeynameAlias, Keyname>> = Object.freeze({
  KeyUSMinus: "KeyHo",
  KeyJISMinus: "KeyHo",
  KeyUSEquals: "KeyHe",
  KeyJISCaret: "KeyHe",
  KeyUSTilde: "KeyHankakuZenkaku",
  KeyUSGrave: "KeyHankakuZenkaku",
  KeyJISYen: "KeyLongKatakana",
  KeyUSLeftBracket: "KeyDakuten",
  KeyJISAt: "KeyDakuten",
  KeyUSRightBracket: "KeyHandakuten",
  KeyJISLeftBracket: "KeyHandakuten",
  KeyUSEnter: "KeyISOEnter",
  KeyUSSemicolon: "KeyRe",
  KeyJISSemicolon: "KeyRe",
  KeyUSApostrophe: "KeyKe",
  KeyJISColon: "KeyKe",
  KeyUSBackslash: "KeyMu",
  KeyJISRightBracket: "KeyMu",
  KeyUSComma: "KeyNe",
  KeyUSPeriod: "KeyRu",
  KeyUSSlash: "KeyMe",
  KeyJISBackslash: "KeyRo",
  KeyJISKLangKorean: "KeyJISKatakanaHiragana",
});

const BY_NAME = new Map<string, Key>(KEYS.map((key) => [key.name, key]));

// Returns the key for a canonical or alternative name, or undefined.
export function resolve(name: string): Key | undefined {
  return BY_NAME.get((ALIASES as Record<string, string>)[name] ?? name);
}
