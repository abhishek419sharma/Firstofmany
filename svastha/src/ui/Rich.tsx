/**
 * Rich text: content strings parsed into React elements (engine/richtext.ts). Never innerHTML.
 * Glossary terms open a popover with Devanagari, transliteration, pronunciation and a Listen button.
 * Citation markers become numbered superscripts that point at the reference list of their scope.
 */
import { createContext, Fragment, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { GlossaryTerm, LText } from '@/content/schema';
import { parseRich, type Token } from '@/engine/richtext';
import { canSpeak, useL, useSanskrit } from '@/app/hooks';
import { useLibrary } from '@/app/library';
import { termUrl } from '@/app/urls';
import { useSettings } from '@/store/settings';
import { Icon } from './Icon';

// ── Citations ─────────────────────────────────────────────────────────
const CiteContext = createContext<string[] | null>(null);

/** Reference ids cited in some strings, in order of first appearance. */
export function collectCites(strings: string[], extra: string[] = []): string[] {
  const ids: string[] = [];
  const walk = (ts: Token[]) =>
    ts.forEach((t) => {
      if (t.t === 'cite' && !ids.includes(t.id)) ids.push(t.id);
      if ('c' in t) walk(t.c);
    });
  strings.forEach((s) => walk(parseRich(s)));
  extra.forEach((id) => !ids.includes(id) && ids.push(id));
  return ids;
}

export function CiteScope({ ids, children }: { ids: string[]; children: ReactNode }) {
  return <CiteContext.Provider value={ids}>{children}</CiteContext.Provider>;
}

function CiteMark({ id }: { id: string }) {
  const { t } = useTranslation();
  const ids = useContext(CiteContext);
  const ref = useLibrary().REF_BY_ID[id];
  const n = ids ? ids.indexOf(id) + 1 : 0;
  const label = ref ? `${ref.authors.split(/[,(]/)[0]!.trim()}, ${ref.year}` : id;
  if (n > 0) {
    return (
      <sup className="cite-mark">
        <a href={`#fn-${id}`} aria-label={t('cite.numbered', { n, label })}>{n}</a>
      </sup>
    );
  }
  return (
    <sup className="cite-mark">
      <Link to={`/sources#ref-${id}`} aria-label={t('cite.source', { label })}>†</Link>
    </sup>
  );
}

/** "Saper RB, Phillips RS, et al. (2008). Title. Venue." with DOI or link. */
export function ReferenceText({ id }: { id: string }) {
  const r = useLibrary().REF_BY_ID[id];
  if (!r) return <>{id}</>;
  // References keep their original (English) titles, in either language.
  return (
    <span className="ref-text" lang="en">
      {r.authors} ({r.year}). <cite>{r.title}</cite>
      {r.venue ? `. ${r.venue}` : ''}.
      {r.doi && (
        <>
          {' '}
          <a href={`https://doi.org/${r.doi}`} target="_blank" rel="noopener noreferrer">doi:{r.doi}</a>
        </>
      )}
      {!r.doi && r.url && (
        <>
          {' '}
          <a href={r.url} target="_blank" rel="noopener noreferrer">{new URL(r.url).hostname.replace(/^www\./, '')}</a>
        </>
      )}
    </span>
  );
}

/** The numbered list that citation marks in this scope point to. */
export function RefList({ ids, title }: { ids: string[]; title?: string }) {
  const { t } = useTranslation();
  if (!ids.length) return null;
  return (
    <section className="reflist" aria-label={title ?? t('lesson.sources')}>
      <h2 className="label">{title ?? t('lesson.sources')}</h2>
      <ol>
        {ids.map((id) => (
          <li key={id} id={`fn-${id}`}>
            <ReferenceText id={id} />
          </li>
        ))}
      </ol>
    </section>
  );
}

// ── Rich text ─────────────────────────────────────────────────────────
/** An opening bracket or quote just before a glossary term. */
const OPENER = /[([“‘"]$/;
/** Closing punctuation just after a glossary term. */
const CLOSER = /^[,.;:!?)\]”’…]+/;
/** Whether tokens[i] is a term whose text before it ends in an opener. The term is a button, and a line could
 * otherwise break between "(" and it, so the two are kept together. */
const glued = (tokens: Token[], i: number): boolean => {
  const prev = tokens[i - 1];
  return tokens[i]?.t === 'term' && prev?.t === 'text' && OPENER.test(prev.v);
};
/** The punctuation that follows the term at tokens[i], kept on its line for the same reason: "sātmya," never
 * leaves its comma at the start of the next line. */
const trailing = (tokens: Token[], i: number): string => {
  const next = tokens[i + 1];
  return tokens[i]?.t === 'term' && next?.t === 'text' ? (CLOSER.exec(next.v)?.[0] ?? '') : '';
};

function renderTokens(tokens: Token[], keyBase = ''): ReactNode[] {
  return tokens.map((tk, i) => {
    const key = `${keyBase}${i}`;
    switch (tk.t) {
      case 'text': {
        let v = tk.v.slice(trailing(tokens, i - 1).length);
        if (glued(tokens, i + 1)) v = v.slice(0, -1);
        return <Fragment key={key}>{v}</Fragment>;
      }
      case 'b': return <strong key={key}>{renderTokens(tk.c, `${key}.`)}</strong>;
      case 'em': return <em key={key}>{renderTokens(tk.c, `${key}.`)}</em>;
      case 'term': {
        const opener = glued(tokens, i) ? (tokens[i - 1] as { v: string }).v.slice(-1) : '';
        const closer = trailing(tokens, i);
        if (!opener && !closer) return <Term key={key} id={tk.id} label={tk.label} />;
        return <span key={key} className="nowrap">{opener}<Term id={tk.id} label={tk.label} />{closer}</span>;
      }
      case 'sa': return <i key={key} className="iast" lang="sa-Latn">{tk.v}</i>;
      case 'deva': return <span key={key} className="deva" lang="sa">{tk.v}</span>;
      case 'hi': return <span key={key} className="deva" lang="hi">{tk.v}</span>;
      case 'hiLatn': return <i key={key} lang="hi-Latn">{tk.v}</i>;
      case 'cite': return <CiteMark key={key} id={tk.id} />;
      case 'link':
        if (tk.href.startsWith('/')) return <Link key={key} to={tk.href}>{renderTokens(tk.c, `${key}.`)}</Link>;
        if (tk.href.startsWith('#')) return <a key={key} href={tk.href}>{renderTokens(tk.c, `${key}.`)}</a>;
        return <a key={key} href={tk.href} target="_blank" rel="noopener noreferrer">{renderTokens(tk.c, `${key}.`)}</a>;
    }
  });
}

/** Text with Latin letters and no Devanagari outside Sanskrit or Hindi markup: English shown on a Hindi page. */
const isEnglish = (s: string) => {
  const bare = s.replace(/\{(deva|hi)\|[^}]*\}/g, '');
  return /[A-Za-z]/.test(bare) && !/[\u0900-\u097F]/.test(bare);
};

/** Renders one rich-text string (an LRich or a plain string with markup). */
export function Rich({ text }: { text: LText | string | undefined }) {
  const { i18n } = useTranslation();
  const l = useL();
  const s = l(text);
  const nodes = renderTokens(parseRich(s));
  // Not translated yet: say it is English, so a screen reader reads it with an English voice.
  return i18n.language === 'hi' && isEnglish(s) ? <span lang="en">{nodes}</span> : <>{nodes}</>;
}

// ── Speech ────────────────────────────────────────────────────────────
if (canSpeak()) window.speechSynthesis.getVoices(); // starts loading voices early in Chrome

export function speakTerm(term: Pick<GlossaryTerm, 'sa' | 'say'>) {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const voices = synth.getVoices();
  const voice = voices.find((v) => /^hi([-_]|$)/i.test(v.lang)) ?? voices.find((v) => /^(sa|mr|ne)([-_]|$)/i.test(v.lang));
  // With a Hindi voice, read the Devanagari; otherwise read the English respelling, syllable by syllable.
  const u = new SpeechSynthesisUtterance(voice ? term.sa.deva : term.say.replace(/-/g, ' ').toLowerCase());
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang;
  }
  u.rate = 0.8;
  synth.speak(u);
}

export function ListenButton({ term, className = 'btn btn-quiet' }: { term: Pick<GlossaryTerm, 'sa' | 'say'>; className?: string }) {
  const { t, i18n } = useTranslation();
  const speech = useSettings((s) => s.speech);
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(canSpeak()), []);
  if (!ok || !speech) return null;
  return (
    <button type="button" className={className} onClick={() => speakTerm(term)}>
      <Icon name="speak" />
      {t('term.listen')}
      <span className="sr-only">: {i18n.language === 'hi' ? term.sa.deva : term.sa.iast}</span>
    </button>
  );
}

// ── Terms ─────────────────────────────────────────────────────────────
export function Term({ id, label }: { id: string; label?: string }) {
  const { i18n } = useTranslation();
  const term = useLibrary().TERMS[id];
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const popId = useId();
  if (!term) return <>{label ?? id}</>;
  return (
    <>
      <button
        ref={btn}
        type="button"
        className="term"
        aria-expanded={open}
        aria-controls={open ? popId : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        {label ? label : i18n.language === 'hi' ? term.sa.deva : <i className="iast" lang="sa-Latn">{term.sa.iast}</i>}
      </button>
      {open && (
        <TermPopover
          id={popId}
          term={term}
          anchor={btn}
          onClose={(refocus) => {
            setOpen(false);
            if (refocus) btn.current?.focus();
          }}
        />
      )}
    </>
  );
}

function TermPopover({ id, term, anchor, onClose }: { id: string; term: GlossaryTerm; anchor: RefObject<HTMLButtonElement | null>; onClose: (refocus: boolean) => void }) {
  const { t, i18n } = useTranslation();
  const hi = i18n.language === 'hi';
  const l = useL();
  const pop = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const headId = `${id}-h`;

  useLayoutEffect(() => {
    const place = () => {
      const a = anchor.current?.getBoundingClientRect();
      const p = pop.current;
      if (!a || !p) return;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const w = p.offsetWidth, h = p.offsetHeight;
      const below = a.bottom + 8;
      const top = below + h <= vh - 8 || a.top - 8 - h < 8 ? Math.min(below, Math.max(8, vh - h - 8)) : a.top - 8 - h;
      const left = Math.min(Math.max(12, a.left + a.width / 2 - w / 2), vw - w - 12);
      setPos({ top, left });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [anchor]);

  // The parent passes a new onClose on every render; keep the latest without re-running the effects.
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    pop.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close.current(true);
      }
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!pop.current?.contains(target) && !anchor.current?.contains(target)) close.current(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [anchor]);

  return createPortal(
    <div
      ref={pop}
      id={id}
      className="term-pop"
      role="dialog"
      aria-labelledby={headId}
      tabIndex={-1}
      style={pos ? { top: pos.top, left: pos.left } : { top: -9999, left: 0 }}
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (next && !pop.current?.contains(next) && next !== anchor.current) close.current(false);
      }}
    >
      <p className="tp-deva" lang="sa" id={hi ? headId : undefined}>{term.sa.deva}</p>
      <p className="tp-iast" lang="sa-Latn" id={hi ? undefined : headId}>{term.sa.iast}</p>
      {!hi && <p className="tp-say">{t('term.say', { say: term.say })}</p>}
      <p>{l(term.meaning)}</p>
      {term.literal && <p className="muted">{t('term.literally', { literal: l(term.literal) })}</p>}
      <div className="tp-actions">
        <ListenButton term={term} />
        <Link to={termUrl(term.id)} onClick={() => onClose(false)}>{t('term.openGlossary')}</Link>
        <button type="button" className="icon-btn tp-close" aria-label={t('term.close')} onClick={() => onClose(true)}>
          <Icon name="cross" className="icon-md" />
        </button>
      </div>
    </div>,
    document.body,
  );
}

/** A term introduced in full, inside a lesson. */
export function TermCard({ id }: { id: string }) {
  const { t, i18n } = useTranslation();
  const hi = i18n.language === 'hi';
  const l = useL();
  const term = useLibrary().TERMS[id];
  if (!term) return null;
  return (
    <aside className="term-card" aria-label={hi ? term.sa.deva : term.sa.iast}>
      <p className="tc-deva" lang="sa">{term.sa.deva}</p>
      <p className="tc-iast" lang="sa-Latn">{term.sa.iast}</p>
      {!hi && <p className="tc-say">{t('term.say', { say: term.say })}</p>}
      <p>{l(term.meaning)}</p>
      {term.literal && <p className="muted">{t('term.literally', { literal: l(term.literal) })}</p>}
      {term.detail && <p><Rich text={term.detail} /></p>}
      <div className="tp-actions">
        <ListenButton term={term} />
        <Link to={termUrl(term.id)}>{t('term.openGlossary')}</Link>
      </div>
    </aside>
  );
}

/**
 * Sanskrit beside course text (useSanskrit): Devanagari for Hindi readers, italic IAST otherwise. Nothing in
 * Hindi when it would only repeat `beside`, the Hindi words already shown next to it.
 */
export function Sanskrit({ x, beside, className = '' }: { x: string | { deva: string; iast: string }; beside?: string; className?: string }) {
  const { hi, sa } = useSanskrit();
  const text = sa(x, beside);
  if (!text) return null;
  return hi ? <span className={`deva ${className}`.trim()} lang="sa">{text}</span> : <i className={`iast ${className}`.trim()} lang="sa-Latn">{text}</i>;
}
