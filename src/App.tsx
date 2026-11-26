import { useEffect, useMemo, useState } from 'react'
import { Download, FileText, Plus, Sparkle, Trash, X } from '@phosphor-icons/react'
import { tr, trArr, type Lang } from './i18n'

type Exp = { role: string; company: string; start: string; end: string; summary: string }
type Edu = { degree: string; institution: string; year: string }
type Resume = { name: string; role: string; email: string; phone: string; location: string; summary: string; experience: Exp[]; education: Edu[]; skills: string[] }
type Template = 'classic' | 'modern' | 'minimal'

const emptyResume: Resume = { name: '', role: '', email: '', phone: '', location: '', summary: '', experience: [], education: [], skills: [] }
const LS_KEY = '041-resume'

function loadResume(): { data: Resume; corrupted: boolean } {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return { data: emptyResume, corrupted: false }
    const parsed = JSON.parse(raw) as Partial<Resume>
    return { data: { ...emptyResume, ...parsed, experience: Array.isArray(parsed.experience) ? parsed.experience : [], education: Array.isArray(parsed.education) ? parsed.education : [], skills: Array.isArray(parsed.skills) ? parsed.skills : [] }, corrupted: false }
  } catch {
    return { data: emptyResume, corrupted: true }
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('041-lang') === 'ar' ? 'ar' : 'en'))
  const [initial] = useState(loadResume)
  const [resume, setResume] = useState<Resume>(initial.data)
  const [corrupted] = useState(initial.corrupted)
  const [template, setTemplate] = useState<Template>(() => (localStorage.getItem('041-template') as Template) || 'classic')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [newSkill, setNewSkill] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form')
  const t = useMemo(() => (p: string) => tr(lang, p), [lang])

  useEffect(() => {
    localStorage.setItem('041-lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])
  useEffect(() => { localStorage.setItem(LS_KEY, JSON.stringify(resume)) }, [resume])
  useEffect(() => { localStorage.setItem('041-template', template) }, [template])

  const set = <K extends keyof Resume>(k: K, v: Resume[K]) => setResume((r) => ({ ...r, [k]: v }))
  const isEmpty = !resume.name && !resume.role && resume.experience.length === 0 && resume.education.length === 0 && resume.skills.length === 0

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!resume.name.trim()) errs.name = t('form.errors.name')
    if (!resume.role.trim()) errs.role = t('form.errors.role')
    if (resume.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resume.email)) errs.email = t('form.errors.email')
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const exportPdf = () => {
    if (!validate()) return
    window.print()
  }

  const suggest = () => {
    if (!resume.name.trim() || !resume.role.trim()) { setSuggestions([]); setAiError(true); return }
    setAiError(false)
    setAiLoading(true)
    setSuggestions([])
    window.setTimeout(() => {
      setAiLoading(false)
      setSuggestions(trArr(lang, 'ai.suggestions').map((s) => s.replace('{{role}}', resume.role)))
    }, 800)
  }

  const addSkill = () => {
    const s = newSkill.trim()
    if (!s || resume.skills.includes(s)) return
    setResume((r) => ({ ...r, skills: [...r.skills, s] }))
    setNewSkill('')
  }

  const inputCls = 'w-full rounded-xl border border-[#e3e3e3] px-4 py-3 body-3 bg-white'
  const labelCls = 'title-4 block mb-2'

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1f2a44] overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-[#1f2a44] focus:text-white focus:px-4 focus:py-2">Skip to content</a>
      <header className="no-print sticky top-0 z-40 bg-white border-b border-[#e3e3e3]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4 flex-wrap">
          <span className="title-1 font-semibold flex items-center gap-2"><FileText size={22} /> {t('app.title')}</span>
          <span className="caption-2 text-[#555555] hidden md:inline">{t('app.subtitle')}</span>
          <div className="ms-auto flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="button-sm rounded-lg bg-[#1f2a44] text-white px-3 py-2 active:scale-[0.98] motion-hover">{t('lang')}</button>
            <button onClick={exportPdf} className="button-sm rounded-lg bg-[#1f2a44] text-white px-3 py-2 inline-flex items-center gap-2 active:scale-[0.98] motion-hover"><Download size={16} /> {t('app.export')}</button>
          </div>
        </div>
        <div className="md:hidden flex gap-2 px-4 pb-3">
          <button onClick={() => setMobileTab('form')} className={`button-sm rounded-lg px-3 py-2 flex-1 ${mobileTab === 'form' ? 'bg-[#1f2a44] text-white' : 'border border-[#e3e3e3]'}`}>{t('nav.builder')}</button>
          <button onClick={() => setMobileTab('preview')} className={`button-sm rounded-lg px-3 py-2 flex-1 ${mobileTab === 'preview' ? 'bg-[#1f2a44] text-white' : 'border border-[#e3e3e3]'}`}>{t('nav.preview')}</button>
        </div>
      </header>
      <main id="main" className="max-w-7xl mx-auto px-4 py-8">
        {corrupted && <p role="alert" className="rounded-2xl border border-red-300 bg-white p-4 body-3 mb-4 no-print">{t('app.loadError')}</p>}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <section aria-label={t('nav.builder')} className={`space-y-8 ${mobileTab === 'preview' ? 'hidden lg:block' : ''}`}>
            <div className="rounded-2xl border border-[#e3e3e3] bg-white p-6 md:p-8 no-print">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h2 className="heading-6">{t('templates.title')}</h2>
                <button onClick={() => { if (confirmClear) { setResume(emptyResume); setSuggestions([]); setConfirmClear(false) } else setConfirmClear(true) }} className="button-sm rounded-lg border border-red-300 text-red-700 px-3 py-2 inline-flex items-center gap-2">
                  <Trash size={16} /> {confirmClear ? t('app.clear') + '?' : t('app.clear')}
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label={t('templates.title')}>
                {(['classic', 'modern', 'minimal'] as Template[]).map((tpl) => (
                  <button key={tpl} onClick={() => setTemplate(tpl)} aria-pressed={template === tpl} className={`button-sm rounded-full px-4 py-2 motion-hover ${template === tpl ? 'bg-[#1f2a44] text-white' : 'border border-[#e3e3e3]'}`}>{t(`templates.${tpl}`)}</button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#e3e3e3] bg-white p-6 md:p-8 no-print">
              <h2 className="heading-6">{t('form.title')}</h2>
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <div><label htmlFor="name" className={labelCls}>{t('form.name')}</label>
                  <input id="name" value={resume.name} onChange={(e) => set('name', e.target.value)} className={inputCls} />
                  {errors.name && <p className="caption-2 text-red-700 mt-2">{errors.name}</p>}</div>
                <div><label htmlFor="role" className={labelCls}>{t('form.role')}</label>
                  <input id="role" value={resume.role} onChange={(e) => set('role', e.target.value)} className={inputCls} />
                  {errors.role && <p className="caption-2 text-red-700 mt-2">{errors.role}</p>}</div>
                <div><label htmlFor="email" className={labelCls}>{t('form.email')}</label>
                  <input id="email" type="email" value={resume.email} onChange={(e) => set('email', e.target.value)} className={inputCls} />
                  {errors.email && <p className="caption-2 text-red-700 mt-2">{errors.email}</p>}</div>
                <div><label htmlFor="phone" className={labelCls}>{t('form.phone')}</label>
                  <input id="phone" value={resume.phone} onChange={(e) => set('phone', e.target.value)} className={inputCls} /></div>
                <div className="sm:col-span-2"><label htmlFor="location" className={labelCls}>{t('form.location')}</label>
                  <input id="location" value={resume.location} onChange={(e) => set('location', e.target.value)} className={inputCls} /></div>
                <div className="sm:col-span-2"><label htmlFor="summary" className={labelCls}>{t('form.summary')}</label>
                  <textarea id="summary" rows={4} value={resume.summary} onChange={(e) => set('summary', e.target.value)} className={inputCls} /></div>
              </div>
              <div className="rounded-2xl bg-[#f5f5f5] p-4 mt-6">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <h3 className="title-3 flex items-center gap-2"><Sparkle size={18} /> {t('ai.title')}</h3>
                  <button onClick={suggest} disabled={aiLoading} className="button-sm rounded-lg bg-[#1f2a44] text-white px-3 py-2 disabled:opacity-50">{aiLoading ? t('ai.loading') : t('ai.suggest')}</button>
                </div>
                <p className="caption-2 text-[#555555] mt-2">{t('ai.note')}</p>
                {aiLoading && <div className="mt-4 space-y-2" aria-live="polite"><div className="h-4 rounded bg-[#e3e3e3] w-11/12" /><div className="h-4 rounded bg-[#e3e3e3] w-3/4" /></div>}
                {aiError && <p className="caption-2 text-red-700 mt-4">{t('ai.empty')}</p>}
                {suggestions.length > 0 && (
                  <ul className="mt-4 space-y-4">
                    {suggestions.map((s) => (
                      <li key={s} className="rounded-xl border border-[#e3e3e3] bg-white p-4">
                        <span className="caption-4 bg-[#eef2ff] rounded-full px-3 py-1">{t('ai.demo')}</span>
                        <p className="body-6 mt-2">{s}</p>
                        <button onClick={() => set('summary', s)} className="button-sm text-[#1f2a44] underline mt-2">{t('ai.apply')}</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="rounded-2xl border border-[#e3e3e3] bg-white p-6 md:p-8 no-print">
              <div className="flex items-center justify-between"><h2 className="heading-6">{t('exp.title')}</h2>
                <button onClick={() => setResume((r) => ({ ...r, experience: [...r.experience, { role: '', company: '', start: '', end: '', summary: '' }] }))} className="button-sm rounded-lg bg-[#1f2a44] text-white px-3 py-2 inline-flex items-center gap-2"><Plus size={16} /> {t('exp.add')}</button></div>
              {resume.experience.length === 0 && <p className="body-6 text-[#555555] mt-4">{t('exp.empty')}</p>}
              {resume.experience.map((ex, i) => (
                <fieldset key={i} className="border border-[#e3e3e3] rounded-2xl p-4 mt-4 space-y-4">
                  <legend className="caption-4 px-2">{t('exp.title')} {i + 1}</legend>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className={labelCls}>{t('exp.role')}</label><input value={ex.role} onChange={(e) => setResume((r) => ({ ...r, experience: r.experience.map((x, j) => j === i ? { ...x, role: e.target.value } : x) }))} className={inputCls} /></div>
                    <div><label className={labelCls}>{t('exp.company')}</label><input value={ex.company} onChange={(e) => setResume((r) => ({ ...r, experience: r.experience.map((x, j) => j === i ? { ...x, company: e.target.value } : x) }))} className={inputCls} /></div>
                    <div><label className={labelCls}>{t('exp.start')}</label><input value={ex.start} onChange={(e) => setResume((r) => ({ ...r, experience: r.experience.map((x, j) => j === i ? { ...x, start: e.target.value } : x) }))} className={inputCls} /></div>
                    <div><label className={labelCls}>{t('exp.end')}</label><input value={ex.end} onChange={(e) => setResume((r) => ({ ...r, experience: r.experience.map((x, j) => j === i ? { ...x, end: e.target.value } : x) }))} className={inputCls} /></div>
                  </div>
                  <div><label className={labelCls}>{t('exp.summary')}</label><textarea rows={3} value={ex.summary} onChange={(e) => setResume((r) => ({ ...r, experience: r.experience.map((x, j) => j === i ? { ...x, summary: e.target.value } : x) }))} className={inputCls} /></div>
                  <button onClick={() => setResume((r) => ({ ...r, experience: r.experience.filter((_, j) => j !== i) }))} className="button-sm text-red-700 underline inline-flex items-center gap-2"><X size={14} /> {t('exp.remove')}</button>
                </fieldset>
              ))}
            </div>
            <div className="rounded-2xl border border-[#e3e3e3] bg-white p-6 md:p-8 no-print">
              <div className="flex items-center justify-between"><h2 className="heading-6">{t('edu.title')}</h2>
                <button onClick={() => setResume((r) => ({ ...r, education: [...r.education, { degree: '', institution: '', year: '' }] }))} className="button-sm rounded-lg bg-[#1f2a44] text-white px-3 py-2 inline-flex items-center gap-2"><Plus size={16} /> {t('edu.add')}</button></div>
              {resume.education.length === 0 && <p className="body-6 text-[#555555] mt-4">{t('edu.empty')}</p>}
              {resume.education.map((ed, i) => (
                <fieldset key={i} className="border border-[#e3e3e3] rounded-2xl p-4 mt-4 space-y-4">
                  <legend className="caption-4 px-2">{t('edu.title')} {i + 1}</legend>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div><label className={labelCls}>{t('edu.degree')}</label><input value={ed.degree} onChange={(e) => setResume((r) => ({ ...r, education: r.education.map((x, j) => j === i ? { ...x, degree: e.target.value } : x) }))} className={inputCls} /></div>
                    <div><label className={labelCls}>{t('edu.institution')}</label><input value={ed.institution} onChange={(e) => setResume((r) => ({ ...r, education: r.education.map((x, j) => j === i ? { ...x, institution: e.target.value } : x) }))} className={inputCls} /></div>
                    <div><label className={labelCls}>{t('edu.year')}</label><input value={ed.year} onChange={(e) => setResume((r) => ({ ...r, education: r.education.map((x, j) => j === i ? { ...x, year: e.target.value } : x) }))} className={inputCls} /></div>
                  </div>
                  <button onClick={() => setResume((r) => ({ ...r, education: r.education.filter((_, j) => j !== i) }))} className="button-sm text-red-700 underline inline-flex items-center gap-2"><X size={14} /> {t('edu.remove')}</button>
                </fieldset>
              ))}
            </div>
            <div className="rounded-2xl border border-[#e3e3e3] bg-white p-6 md:p-8 no-print">
              <h2 className="heading-6">{t('skills.title')}</h2>
              {resume.skills.length === 0 && <p className="body-6 text-[#555555] mt-4">{t('skills.empty')}</p>}
              <div className="flex flex-wrap gap-2 mt-4">
                {resume.skills.map((s) => (
                  <span key={s} className="caption-4 rounded-full border border-[#e3e3e3] px-3 py-2 inline-flex items-center gap-2">{s}
                    <button onClick={() => setResume((r) => ({ ...r, skills: r.skills.filter((x) => x !== s) }))} aria-label={`${t('skills.remove')} ${s}`}><X size={14} /></button></span>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                <input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }} placeholder={t('skills.placeholder')} className={inputCls} />
                <button onClick={addSkill} className="button-sm rounded-lg bg-[#1f2a44] text-white px-4 py-2 shrink-0">{t('skills.add')}</button>
              </div>
            </div>
          </section>
          <section aria-label={t('nav.preview')} className={`lg:sticky lg:top-24 ${mobileTab === 'form' ? 'hidden lg:block' : ''}`}>
            <h2 className="heading-6 mb-4 no-print">{t('preview.title')}</h2>
            <div id="resume-preview" className={`rounded-2xl border border-[#e3e3e3] bg-white p-8 md:p-12 min-h-[600px] ${template === 'modern' ? 'border-t-8 border-t-[#1f2a44]' : ''} ${template === 'minimal' ? 'p-8 md:p-10' : ''}`}>
              {isEmpty ? (
                <p className="body-3 text-[#555555] text-center pt-24">{t('app.empty')}</p>
              ) : (
                <div>
                  <header className={template === 'modern' ? 'border-b-2 border-[#1f2a44] pb-6' : template === 'classic' ? 'text-center border-b border-[#e3e3e3] pb-6' : 'pb-6'}>
                    <h1 className={template === 'minimal' ? 'heading-3' : 'heading-2'}>{resume.name || '—'}</h1>
                    <p className="title-2 text-[#555555] mt-2">{resume.role}</p>
                    <p className="caption-2 text-[#555555] mt-2">{[resume.email, resume.phone, resume.location].filter(Boolean).join(' · ')}</p>
                  </header>
                  {resume.summary && <section className="mt-8"><h2 className="title-1">{t('form.summary')}</h2><p className="body-3 text-[#333333] mt-2">{resume.summary}</p></section>}
                  {resume.experience.length > 0 && <section className="mt-8"><h2 className="title-1">{t('exp.title')}</h2>
                    {resume.experience.map((ex, i) => (
                      <article key={i} className="mt-4">
                        <h3 className="title-3">{ex.role} {ex.company && <span className="text-[#555555]">· {ex.company}</span>}</h3>
                        <p className="caption-2 text-[#555555]">{[ex.start, ex.end].filter(Boolean).join(' – ')}</p>
                        {ex.summary && <p className="body-6 text-[#333333] mt-2">{ex.summary}</p>}
                      </article>
                    ))}</section>}
                  {resume.education.length > 0 && <section className="mt-8"><h2 className="title-1">{t('edu.title')}</h2>
                    {resume.education.map((ed, i) => (
                      <article key={i} className="mt-4">
                        <h3 className="title-3">{ed.degree} {ed.institution && <span className="text-[#555555]">· {ed.institution}</span>}</h3>
                        <p className="caption-2 text-[#555555]">{ed.year}</p>
                      </article>
                    ))}</section>}
                  {resume.skills.length > 0 && <section className="mt-8"><h2 className="title-1">{t('skills.title')}</h2>
                    <p className="body-3 mt-2">{resume.skills.join(' · ')}</p></section>}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
