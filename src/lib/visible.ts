const HIDDEN = /(?![\u200C\u200D\uFE0F\t\n\r])[\p{Default_Ignorable_Code_Point}\p{Cc}\uFFF9-\uFFFB]/gu
const STRAY_JOINERS = /(?<=^|[\0-\x7F])[\u200C\u200D\uFE0F]+|[\u200C\u200D\uFE0F]{3,}/gu

/**
 * A search link is written by whoever sends it, and the page offers its text to
 * copy into an assistant. Characters that draw nothing on the page but still
 * reach the model would be instructions the reader never saw. Joiners stay
 * where emoji, Persian and Indic text need them.
 */
export const visibleText = (text: string): string => text.replace(HIDDEN, '').replace(STRAY_JOINERS, '')
