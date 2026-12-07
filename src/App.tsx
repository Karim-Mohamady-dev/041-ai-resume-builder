import { useEffect, useMemo, useState } from 'react'
import { en, ar } from './i18n'

type Lang = 'en' | 'ar'
type LegalKey = 'privacy' | 'terms'

const LANG_KEY = 'lang-041-resume'
const COOKIE_KEY = 'cookie-041-resume'

function readLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="rtl:-scale-x-100">
      <path d="M5 12h13M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ResumeMock({ t }: { t: typeof en }) {
  return (
    <div className="card lift overflow-hidden shadow-[0_30px_70px_-45px_rgba(16,24,40,0.5)]">
      <div className="flex items-center justify-between border-b border-ink/10 bg-mist/70 px-4 py-2.5">
        <span className="mono">resume.pdf · 1 page</span>
        <span className="tag">{t.hero.badge}</span>
      </div>
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-serif text-[1.6rem] leading-none">{t.mock.name}</p>
            <p className="mt-1 text-[0.82rem] text-blue">{t.mock.role}</p>
          </div>
          <p className="max-w-[45%] text-end text-[0.6rem] leading-relaxed text-ink-soft">{t.mock.contact}</p>
        </div>
        <div className="mt-5 rule" />
        <p className="mono mt-4">{t.mock.summaryLabel}</p>
        <p className="mt-1.5 text-[0.78rem] leading-relaxed text-ink-soft">{t.mock.summary}</p>
        <p className="mono mt-5">{t.mock.expLabel}</p>
        <div className="mt-2 space-y-3.5">
          {t.mock.jobs.map((j) => (
            <div key={j.title}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[0.84rem] font-medium">{j.title}</p>
                <p className="text-[0.62rem] text-ink-soft">{j.org}</p>
              </div>
              <ul className="mt-1 space-y-1">
                {j.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-[0.74rem] leading-relaxed text-ink-soft">
                    <span className="mt-[0.45rem] h-[3px] w-[3px] shrink-0 rounded-full bg-blue" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mono mt-5">{t.mock.skillsLabel}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {t.mock.skills.map((s) => (
            <span key={s} className="rounded border border-ink/12 px-2 py-0.5 text-[0.66rem] text-ink-soft">{s}</span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-ink/10 bg-blue-soft/60 px-4 py-3">
        <span className="text-[0.68rem] text-[#2236b8]">{t.mock.keyword}</span>
        <span className="font-mono text-[0.7rem] font-medium text-[#2236b8]">{t.mock.matchValue}</span>
      </div>
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang)
  const [legal, setLegal] = useState<LegalKey | null>(null)
  const [cookie, setCookie] = useState(false)
  const t = useMemo(() => (lang === 'en' ? en : ar), [lang])

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = t.meta.title
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* noop */
    }
  }, [lang, t])

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_KEY)) setCookie(true)
    } catch {
      setCookie(true)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const dismiss = () => {
    setCookie(false)
    try {
      localStorage.setItem(COOKIE_KEY, '1')
    } catch {
      /* noop */
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#how" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white">{t.nav.skip}</a>

      <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="wrap flex items-center justify-between gap-6 py-3.5">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded bg-ink font-mono text-[0.7rem] text-white">LC</span>
            <span className="text-[1.02rem] font-medium">{t.brand}</span>
          </a>
          <nav className="hidden items-center gap-7 text-[0.85rem] text-ink-soft md:flex">
            <a href="#how" className="transition hover:text-ink">{t.nav.how}</a>
            <a href="#features" className="transition hover:text-ink">{t.nav.features}</a>
            <a href="#templates" className="transition hover:text-ink">{t.nav.templates}</a>
            <a href="#pricing" className="transition hover:text-ink">{t.nav.pricing}</a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="mono transition hover:text-ink" aria-label={t.nav.language}>{lang === 'en' ? 'العربية' : 'EN'}</button>
            <a href="#pricing" className="btn btn-primary !px-4 !py-2 text-[0.82rem] hidden sm:inline-flex">{t.nav.start}</a>
          </div>
        </div>
      </header>

      {/* hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="wrap grid items-center gap-12 py-14 md:grid-cols-[1.02fr_0.98fr] md:gap-16 md:py-20">
          <div className="rise">
            <p className="mono">{t.hero.kicker}</p>
            <h1 className="display mt-5">
              {t.hero.title1}
              <br />
              {t.hero.title2}
              <br />
              <span className="italic text-blue">{t.hero.title3}</span>
            </h1>
            <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-ink-soft">{t.hero.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#pricing" className="btn btn-primary">{t.hero.cta}<Arrow /></a>
              <a href="#templates" className="btn btn-outline">{t.hero.secondary}</a>
            </div>
            <p className="mono mt-5 normal-case tracking-normal">{t.hero.note}</p>
          </div>
          <div className="rise"><ResumeMock t={t} /></div>
        </div>
        <div className="border-y border-ink/10 bg-mist/60">
          <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 py-5">
            <span className="mono">{t.logos.label}</span>
            {t.logos.items.map((l) => (
              <span key={l} className="text-[0.86rem] font-medium text-ink/45">{l}</span>
            ))}
          </div>
        </div>
      </section>

      {/* how */}
      <section id="how" className="py-16 md:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono">{t.how.label}</p>
              <h2 className="h2 mt-3">{t.how.title}</h2>
            </div>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 md:grid-cols-3">
            {t.how.steps.map((s) => (
              <div key={s.n} className="bg-paper p-6 md:p-8">
                <span className="font-mono text-[0.72rem] text-blue">{s.n}</span>
                <h3 className="mt-3 text-[1.15rem] font-medium" style={{ fontFamily: 'inherit' }}>{s.name}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* features */}
      <section id="features" className="border-t border-ink/10 bg-mist/50 py-16 md:py-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="mono">{t.features.label}</p>
            <h2 className="h2 mt-3">{t.features.title}</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((f, i) => (
              <div key={f.name} className="rounded-lg border border-ink/10 bg-paper p-5">
                <span className="font-mono text-[0.65rem] text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-[1.02rem] font-medium" style={{ fontFamily: 'inherit' }}>{f.name}</h3>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink-soft">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* templates */}
      <section id="templates" className="py-16 md:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono">{t.templates.label}</p>
              <h2 className="h2 mt-3">{t.templates.title}</h2>
            </div>
            <p className="max-w-sm text-[0.85rem] leading-relaxed text-ink-soft">{t.templates.note}</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.templates.items.map((tpl, i) => (
              <article key={tpl.name} className="card lift overflow-hidden">
                <div className={`aspect-4/3 bg-mist p-4 ${i === 1 ? 'font-sans' : ''}`}>
                  <div className="mx-auto h-full w-full max-w-[78%] rounded-sm bg-white p-3 shadow-sm">
                    <div className={`h-2 w-1/2 rounded-sm ${i === 0 ? 'bg-ink/70' : 'bg-ink/80'}`} />
                    <div className="mt-1 h-1 w-1/3 rounded-sm bg-blue/60" />
                    <div className="mt-3 space-y-1">
                      {[92, 86, 78, 90, 70, 84, 62, 88].map((w, k) => (
                        <div key={k} className="h-[3px] rounded-full bg-ink/12" style={{ width: `${w}%` }} />
                      ))}
                    </div>
                    <div className="mt-3 h-1 w-1/4 rounded-sm bg-ink/40" />
                    <div className="mt-1.5 space-y-1">
                      {[80, 88, 66].map((w, k) => (
                        <div key={k} className="h-[3px] rounded-full bg-ink/12" style={{ width: `${w}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="border-t border-ink/10 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[1.1rem] font-medium" style={{ fontFamily: 'inherit' }}>{tpl.name}</h3>
                    <span className="tag">{tpl.tag}</span>
                  </div>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">{tpl.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="bg-ink py-14 text-white">
        <div className="wrap grid grid-cols-2 gap-8 md:grid-cols-4">
          {t.stats.items.map((s) => (
            <div key={s.k}>
              <p className="font-serif text-[2.1rem] leading-none">{s.v}</p>
              <p className="mt-2 text-[0.78rem] text-white/55">{s.k}</p>
            </div>
          ))}
        </div>
      </section>

      {/* quote */}
      <section className="py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <p className="font-serif text-[1.5rem] leading-snug md:text-[1.9rem]">“{t.quote.quote}”</p>
          <p className="mono mt-5">{t.quote.name} · {t.quote.role}</p>
        </div>
      </section>

      {/* pricing */}
      <section id="pricing" className="border-t border-ink/10 bg-mist/50 py-16 md:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono">{t.pricing.label}</p>
              <h2 className="h2 mt-3">{t.pricing.title}</h2>
            </div>
            <p className="max-w-sm text-[0.85rem] leading-relaxed text-ink-soft">{t.pricing.note}</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {t.pricing.plans.map((p) => (
              <div key={p.name} className={`flex flex-col rounded-lg border p-6 ${p.featured ? 'border-blue bg-paper shadow-[0_20px_50px_-40px_rgba(43,76,240,0.8)]' : 'border-ink/10 bg-paper'}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[1.05rem] font-medium" style={{ fontFamily: 'inherit' }}>{p.name}</h3>
                  {p.featured && <span className="tag">{t.pricing.featured}</span>}
                </div>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-serif text-[2.4rem] leading-none">{p.price}</span>
                  <span className="text-[0.72rem] text-ink-soft">{p.unit}</span>
                </p>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-soft">{p.desc}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2 text-[0.83rem] text-ink/75">
                      <span className="mt-[0.42rem] h-[4px] w-[4px] shrink-0 rounded-full bg-blue" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`btn mt-6 w-full ${p.featured ? 'btn-primary' : 'btn-outline'}`}>{p.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="py-16 md:py-24">
        <div className="wrap grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <p className="mono">{t.faq.label}</p>
            <h2 className="h2 mt-3">{t.faq.title}</h2>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {t.faq.items.map((f) => (
              <details key={f.q} className="faq group py-4">
                <summary className="flex items-center justify-between gap-4 text-[0.95rem] font-medium">
                  {f.q}
                  <span className="chev font-mono text-[0.9rem] text-ink/40 transition">+</span>
                </summary>
                <p className="mt-2.5 max-w-xl text-[0.86rem] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="bg-blue py-14 text-white md:py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="max-w-xl font-serif text-[1.8rem] leading-tight md:text-[2.3rem]">{t.cta.title}</h2>
            <p className="mt-2 max-w-lg text-[0.9rem] text-white/70">{t.cta.body}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#pricing" className="btn bg-white text-blue hover:bg-white/90">{t.cta.button}<Arrow /></a>
            <a href="#templates" className="btn border border-white/35 text-white hover:border-white">{t.cta.secondary}</a>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="py-12">
        <div className="wrap grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[1rem] font-medium">{t.brand}</p>
            <p className="mt-2 max-w-xs text-[0.83rem] leading-relaxed text-ink-soft">{t.footer.tag}</p>
          </div>
          <div>
            <p className="mono">{t.footer.product}</p>
            <ul className="mt-3 space-y-2 text-[0.84rem] text-ink-soft">
              <li><a href="#how" className="transition hover:text-ink">{t.nav.how}</a></li>
              <li><a href="#templates" className="transition hover:text-ink">{t.nav.templates}</a></li>
              <li><a href="#pricing" className="transition hover:text-ink">{t.nav.pricing}</a></li>
            </ul>
          </div>
          <div>
            <p className="mono">{t.footer.company}</p>
            <ul className="mt-3 space-y-2 text-[0.84rem] text-ink-soft">
              <li><a href="#top" className="transition hover:text-ink">{t.footer.about}</a></li>
              <li><a href="#top" className="transition hover:text-ink">{t.footer.blog}</a></li>
              <li><a href="#top" className="transition hover:text-ink">{t.footer.contact}</a></li>
            </ul>
          </div>
          <div>
            <p className="mono">{t.footer.legal}</p>
            <ul className="mt-3 space-y-2 text-[0.84rem] text-ink-soft">
              <li><button onClick={() => setLegal('privacy')} className="transition hover:text-ink">{t.footer.privacy}</button></li>
              <li><button onClick={() => setLegal('terms')} className="transition hover:text-ink">{t.footer.terms}</button></li>
            </ul>
          </div>
        </div>
        <div className="wrap mt-10 flex flex-col gap-2 border-t border-ink/10 pt-5 text-[0.72rem] text-ink/40 md:flex-row md:items-center md:justify-between">
          <p>{t.footer.rights}</p>
          <p className="max-w-xl md:text-end">{t.footer.note}</p>
        </div>
      </footer>

      {cookie && (
        <div className="fixed inset-x-3 bottom-3 z-40 rounded-lg border border-ink/12 bg-white/95 p-4 shadow-2xl backdrop-blur md:inset-x-auto md:end-6 md:bottom-6 md:max-w-sm">
          <p className="text-[0.82rem] leading-relaxed text-ink-soft">{t.cookie.text}</p>
          <div className="mt-3 flex items-center gap-4">
            <button onClick={dismiss} className="btn btn-dark !px-4 !py-2 text-[0.78rem]">{t.cookie.accept}</button>
            <button onClick={() => setLegal('privacy')} className="text-[0.76rem] text-ink-soft underline underline-offset-4">{t.cookie.more}</button>
          </div>
        </div>
      )}

      {legal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm md:items-center md:p-6" role="dialog" aria-modal="true" onClick={() => setLegal(null)}>
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-t-lg bg-white p-6 md:rounded-lg md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-6">
              <h2 className="font-serif text-[1.6rem]">{t.legal[legal].title}</h2>
              <button onClick={() => setLegal(null)} className="mono transition hover:text-ink">{t.legal.close}</button>
            </div>
            <div className="mt-4 space-y-3">
              {t.legal[legal].body.map((p, i) => (
                <p key={i} className="text-[0.87rem] leading-relaxed text-ink-soft">{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
