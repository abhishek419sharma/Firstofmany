import { describe, expect, it } from 'vitest';
import { GLOSSARY } from '@/content/glossary';
import { iastToDeva } from './translit';

describe('IAST to Devanagari', () => {
  it('spells every glossary term as the glossary does', () => {
    // A name the glossary writes as one word in Devanagari but as two in IAST.
    const joined = new Set(['āhāra vidhi']);
    const bad = GLOSSARY.filter((t) => !joined.has(t.sa.iast) && iastToDeva(t.sa.iast) !== t.sa.deva).map((t) => `${t.sa.iast} → ${iastToDeva(t.sa.iast)}, not ${t.sa.deva}`);
    expect(bad).toEqual([]);
    expect(GLOSSARY.length).toBeGreaterThan(250);
  });

  it('follows classical spelling', () => {
    expect(iastToDeva('manas')).toBe('मनस्'); // a final consonant keeps its virama
    expect(iastToDeva('prajñā')).toBe('प्रज्ञा');
    expect(iastToDeva('kṣetra')).toBe('क्षेत्र');
    expect(iastToDeva('saṃhitā')).toBe('संहिता');
    expect(iastToDeva('duḥkha')).toBe('दुःख');
    expect(iastToDeva('ṛtu')).toBe('ऋतु');
    expect(iastToDeva('pṛthvī')).toBe('पृथ्वी');
    expect(iastToDeva('auṣadha')).toBe('औषध');
    expect(iastToDeva('vaidya')).toBe('वैद्य');
    expect(iastToDeva('Caraka')).toBe('चरक');
    expect(iastToDeva('so ’ham')).toBe('सो ऽहम्');
    expect(iastToDeva('oṃ')).toBe('ॐ');
    expect(iastToDeva('soma')).toBe('सोम');
  });

  it('closes up a compound before a consonant and keeps the hyphen before a vowel', () => {
    expect(iastToDeva('bṛhat-trayī')).toBe('बृहत्त्रयी');
    expect(iastToDeva('śrama-śvāsa')).toBe('श्रमश्वास');
    expect(iastToDeva('prasanna-ātmā')).toBe('प्रसन्न-आत्मा');
  });

  it('keeps what is not a Sanskrit letter, with dandas for | and ||', () => {
    expect(iastToDeva('vāta, pitta / kapha (3)')).toBe('वात, पित्त / कफ (3)');
    expect(iastToDeva('ca | ca ||')).toBe('च । च ॥');
  });
});
