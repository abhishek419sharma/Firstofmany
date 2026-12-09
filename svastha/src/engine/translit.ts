/**
 * IAST (the Latin transliteration of Sanskrit used across the course) to Devanagari, so that Hindi readers see
 * Sanskrit in their own script where the content only stores the IAST (diagram labels, mostly). Classical
 * spelling: a word-final consonant keeps its virama (manas → मनस्), clusters are written with the virama
 * (jñ → ज्ञ, kṣ → क्ष), ṃ is the anusvara. A hyphen inside a compound goes when the next part starts with a
 * consonant (bṛhat-trayī → बृहत्त्रयी) and stays before a vowel, where joining would need sandhi
 * (prasanna-ātmā → प्रसन्न-आत्मा). | and || become the dandas । and ॥, and the syllable oṃ is ॐ. Anything else
 * that is not a Sanskrit letter (spaces, digits, punctuation) is kept. Checked against the glossary, which stores
 * both spellings of every term (translit.test.ts).
 */
const VOWELS: Record<string, [independent: string, sign: string]> = {
  a: ['अ', ''], ā: ['आ', 'ा'], i: ['इ', 'ि'], ī: ['ई', 'ी'], u: ['उ', 'ु'], ū: ['ऊ', 'ू'],
  ṛ: ['ऋ', 'ृ'], ṝ: ['ॠ', 'ॄ'], ḷ: ['ऌ', 'ॢ'], ḹ: ['ॡ', 'ॣ'],
  e: ['ए', 'े'], ai: ['ऐ', 'ै'], o: ['ओ', 'ो'], au: ['औ', 'ौ'],
};
const CONSONANTS: Record<string, string> = {
  k: 'क', kh: 'ख', g: 'ग', gh: 'घ', ṅ: 'ङ',
  c: 'च', ch: 'छ', j: 'ज', jh: 'झ', ñ: 'ञ',
  ṭ: 'ट', ṭh: 'ठ', ḍ: 'ड', ḍh: 'ढ', ṇ: 'ण',
  t: 'त', th: 'थ', d: 'द', dh: 'ध', n: 'न',
  p: 'प', ph: 'फ', b: 'ब', bh: 'भ', m: 'म',
  y: 'य', r: 'र', l: 'ल', v: 'व', ś: 'श', ṣ: 'ष', s: 'स', h: 'ह',
};
const MARKS: Record<string, string> = { ṃ: 'ं', ṁ: 'ं', 'm̐': 'ँ', ḥ: 'ः', "'": 'ऽ', '’': 'ऽ', '||': '॥', '|': '।' };
const VIRAMA = '्';
// Longest first, so that "kh" is read before "k", "ai" before "a" and "||" before "|".
const TOKENS = [...Object.keys(VOWELS), ...Object.keys(CONSONANTS), ...Object.keys(MARKS)].sort((a, b) => b.length - a.length);
const tokenAt = (s: string, i: number) => TOKENS.find((x) => s.startsWith(x, i));

export function iastToDeva(iast: string): string {
  // ISO 15919's r̥ and l̥ are the same vowels as IAST's ṛ and ḷ.
  const s = iast.normalize('NFC').toLowerCase().replace(/r̥̄/g, 'ṝ').replace(/r̥/g, 'ṛ').replace(/l̥/g, 'ḷ').replace(/(?<![\p{L}\p{M}])(?:oṃ|oṁ|om)(?![\p{L}\p{M}])/gu, 'ॐ');
  let out = '';
  let open = false; // the last letter written was a consonant still waiting for its vowel
  for (let i = 0; i < s.length; ) {
    const tok = tokenAt(s, i);
    if (tok === undefined) {
      const next = s[i] === '-' ? tokenAt(s, i + 1) : undefined;
      i += 1;
      if (next !== undefined && CONSONANTS[next]) continue; // the compound closes up
      if (open) out += VIRAMA;
      open = false;
      out += s[i - 1];
      continue;
    }
    i += tok.length;
    const vowel = VOWELS[tok];
    if (vowel) {
      out += open ? vowel[1] : vowel[0];
      open = false;
    } else if (CONSONANTS[tok]) {
      if (open) out += VIRAMA;
      out += CONSONANTS[tok];
      open = true;
    } else {
      if (open) out += VIRAMA;
      open = false;
      out += MARKS[tok];
    }
  }
  return open ? out + VIRAMA : out;
}
