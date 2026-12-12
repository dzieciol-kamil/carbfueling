import type { CSSProperties, ReactNode } from 'react';
import { LANGS, t, type Lang } from '../i18n/strings';
import { assetHref, appHref, faqHref, landingHref } from '../urls';
import LangMenu from '../static/LangMenu';
import ThemeToggle from '../static/ThemeToggle';

const CHROME: Record<Lang, { back: string; index: string; brand: string; open: string }> = {
  en: {
    back: '← Back to the planner',
    index: 'More FAQ articles',
    brand: 'Carb Fueling',
    open: 'Open the planner →',
  },
  pl: {
    back: '← Wróć do planera',
    index: 'Więcej artykułów FAQ',
    brand: 'Carb Fueling',
    open: 'Otwórz planer →',
  },
  de: {
    back: '← Zurück zum Planer',
    index: 'Weitere FAQ-Artikel',
    brand: 'Carb Fueling',
    open: 'Planer öffnen →',
  },
  es: {
    back: '← Volver al planificador',
    index: 'Más artículos de preguntas frecuentes',
    brand: 'Carb Fueling',
    open: 'Abrir planificador →',
  },
  it: {
    back: '← Torna al pianificatore',
    index: 'Altri articoli FAQ',
    brand: 'Carb Fueling',
    open: 'Apri il pianificatore →',
  },
};

/** `<title>`/meta description for the FAQ index page itself, per language. Read by
 *  `scripts/build-static.mjs` — colocated here with the rest of the FAQ's own chrome copy
 *  rather than duplicated in the build script. */
export const FAQ_INDEX_META: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'FAQ — Carb Fueling',
    description: 'Answers about carb and hydration strategy for long bike rides.',
  },
  pl: {
    title: 'Częste pytania — Carb Fueling',
    description:
      'Odpowiedzi na pytania o strategię węglowodanową i nawodnienie na długich trasach rowerowych.',
  },
  de: {
    title: 'FAQ — Carb Fueling',
    description: 'Antworten zu Kohlenhydrat- und Flüssigkeitsstrategie auf langen Radtouren.',
  },
  es: {
    title: 'Preguntas frecuentes — Carb Fueling',
    description:
      'Respuestas sobre la estrategia de carbohidratos e hidratación en salidas largas en bici.',
  },
  it: {
    title: 'FAQ — Carb Fueling',
    description:
      'Risposte sulla strategia di carboidrati e idratazione per le lunghe uscite in bici.',
  },
};

/** Every article is written in Polish first, then carried into other languages by machine
 *  translation with no native-speaker pass yet. Shown in the footer for any language that isn't
 *  the Polish source — omitted (no key) for a language once a human has signed off on its copy.
 *  Add a translated entry here when a new locale ships; nothing else in this file needs to
 *  change. */
const MT_NOTICE: Partial<Record<Lang, ReactNode>> = {
  en: (
    <>
      This page was machine-translated and hasn't been checked by a native English speaker yet. The
      numbers are verified; the wording might not be. Something sound off?{' '}
      <a href="mailto:carbfueling@gmail.com">Email me</a> or{' '}
      <a href="https://github.com/dzieciol-kamil/carbfueling/issues/new">open an issue</a>. Even two
      fixed sentences help.
    </>
  ),
  de: (
    <>
      Diese Seite wurde maschinell übersetzt und noch nicht von einem Muttersprachler geprüft. Die
      Zahlen sind geprüft, der Wortlaut vielleicht nicht. Klingt etwas seltsam?{' '}
      <a href="mailto:carbfueling@gmail.com">Schreib mir</a> oder{' '}
      <a href="https://github.com/dzieciol-kamil/carbfueling/issues/new">öffne ein Issue</a>. Schon
      zwei korrigierte Sätze helfen.
    </>
  ),
  es: (
    <>
      Esta página se ha traducido automáticamente y todavía no la ha revisado un hablante nativo de
      español. Las cifras están verificadas; la redacción, quizá no. ¿Algo suena raro?{' '}
      <a href="mailto:carbfueling@gmail.com">Escríbeme</a> o{' '}
      <a href="https://github.com/dzieciol-kamil/carbfueling/issues/new">abre una incidencia</a>.
      Incluso dos frases corregidas ayudan.
    </>
  ),
  it: (
    <>
      Questa pagina è stata tradotta automaticamente e non è ancora stata controllata da un
      madrelingua italiano. I numeri sono verificati, il testo forse no. C'è qualcosa che suona
      strano? <a href="mailto:carbfueling@gmail.com">Scrivimi</a> oppure{' '}
      <a href="https://github.com/dzieciol-kamil/carbfueling/issues/new">apri una segnalazione</a>.
      Bastano anche due frasi corrette.
    </>
  ),
};

// The landing header, rebuilt here in inline styles: these pages ship no stylesheet of their
// own beyond renderPage.mjs's ROOT_STYLE, and the landing's own rules live inside
// Landing.*.tsx's landingCss, which FAQ pages never load. Values copied from there. The one
// thing inline styles can't express — hiding the tagline on a phone — is a `.faq-tagline` rule
// in ROOT_STYLE. Deliberately a copy rather than a component shared with the landing: the
// landing's header is signed off and fixed-positioned, and this one is neither.
const headerWordmark: CSSProperties = { fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' };
const headerTagline: CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 11,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--muted)',
};
const ctaButton: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  border: '1px solid var(--chip-border)',
  background: 'var(--surface)',
  borderRadius: 999,
  padding: '9px 16px',
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--ink)',
};

export const articleH1Style: CSSProperties = { fontSize: 26, lineHeight: 1.3, marginBottom: 18 };

export const articleTextStyle: CSSProperties = {
  fontSize: 15,
  lineHeight: 1.7,
  color: 'var(--ink-soft)',
  marginBottom: 16,
};

export const articleImgStyle: CSSProperties = {
  width: '100%',
  maxWidth: 640,
  display: 'block',
  margin: '20px 0',
};

export const articleLinkStyle: CSSProperties = { fontSize: 15, fontWeight: 600 };

/** The citation line at the foot of an article. Quieter than the body on purpose: a link to a
 *  manufacturer's help page is a footnote, not a paragraph of the article. */
export const articleSourcesStyle: CSSProperties = {
  fontSize: 12,
  lineHeight: 1.6,
  color: 'var(--muted)',
  marginBottom: 16,
};

export function FaqLayout({
  lang,
  slug,
  children,
}: {
  lang: Lang;
  /** The article this page renders, so the language switch lands on its translation rather
   *  than dumping the reader back at the index. Omitted by the FAQ index itself. */
  slug?: string;
  children: ReactNode;
}) {
  const c = CHROME[lang];
  const indexHref = faqHref(lang);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <img className="faq-bg is-light" src={assetHref('/landing/road.jpg')} alt="" />
      <img className="faq-bg is-dark" src={assetHref('/landing/road-dark.jpeg')} alt="" />
      <div className="faq-wash" />
      <header
        className="faq-header"
        style={{
          position: 'relative',
          zIndex: 2,
          // Every number here is the landing header's, down to the 61px height: the two bars
          // sit at the same place on screen, so following a link between the pages doesn't
          // shift the wordmark. Opaque for the same reason the landing's is — the photograph
          // below reaches the screen edges, where the wash has all but faded out, and dark
          // ink on bare asphalt is unreadable. The picture belongs behind the article.
          height: 61,
          boxSizing: 'border-box',
          background: 'var(--bg)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <a
          href={landingHref(lang)}
          style={{ display: 'flex', alignItems: 'baseline', gap: 12, color: 'var(--ink)' }}
        >
          <span className="faq-wordmark" style={headerWordmark}>
            CARB FUELING
          </span>
          <span className="faq-tagline" style={headerTagline}>
            {t(lang).tagline}
          </span>
        </a>
        <div className="faq-actions">
          <ThemeToggle label={t(lang).themeToggleLabel} />
          <LangMenu
            langs={LANGS}
            current={lang}
            hrefFor={(code) => faqHref(code, slug)}
            labelFor={(code) => ({ short: t(code).langShort, name: t(code).langName })}
          />
          <a href={appHref(lang)} style={ctaButton}>
            {c.open}
          </a>
        </div>
      </header>
      <main
        style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          maxWidth: 720,
          margin: '0 auto',
          padding: '32px 20px',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {children}
      </main>
      <footer
        style={{
          position: 'relative',
          zIndex: 1,
          background: 'var(--bg)',
          padding: '20px 24px',
          borderTop: '1px solid var(--border)',
          fontSize: 12,
          color: 'var(--muted)',
        }}
      >
        {MT_NOTICE[lang] && <p style={{ margin: '0 0 14px', maxWidth: 640 }}>{MT_NOTICE[lang]}</p>}
        <div
          style={{ display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}
        >
          <a href={indexHref}>{c.index}</a>
          <a href={appHref(lang)}>{c.back}</a>
        </div>
      </footer>
    </div>
  );
}
