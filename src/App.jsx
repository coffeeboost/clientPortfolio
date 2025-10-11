
import React, { useEffect, useMemo, useState, useCallback, createContext, useContext } from 'react'
import en from './data/en.json'
import yue from './data/yue.json'
import logoUrl from './assets/logo.svg'
import needle from './assets/needle.svg'
import vestibular from './assets/vestibular.svg'
import shoulder from './assets/shoulder.svg'

const I18nContext = createContext({ lang: 'en', t: (p)=>'', setLang: ()=>{} })
const HoverContext = createContext({ hasHover: true })

const badgeMap = { 'needle.svg': needle, 'vestibular.svg': vestibular, 'shoulder.svg': shoulder }

function useHoverCapability(){
  const [hasHover, setHasHover] = useState(true)
  useEffect(()=>{
    const mq = window.matchMedia('(hover: hover)')
    const update = ()=> setHasHover(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return ()=> mq.removeEventListener?.('change', update)
  },[])
  useEffect(()=>{
    document.documentElement.classList.toggle('has-hover', hasHover)
    document.documentElement.classList.toggle('no-hover', !hasHover)
  },[hasHover])
  return { hasHover }
}

function I18nProvider({children}){
  const [lang, setLang] = useState(()=> localStorage.getItem('lang') || (navigator.language?.toLowerCase().includes('zh') ? 'yue' : 'en'))
  const t = useCallback((path)=>{
    const dict = lang==='yue' ? yue : en
    return path.split('.').reduce((acc,k)=>acc && acc[k], dict) || ''
  },[lang])
  useEffect(()=>{ localStorage.setItem('lang', lang) },[lang])
  const val = useMemo(()=>({ lang, t, setLang }), [lang, t])
  return <I18nContext.Provider value={val}>{children}</I18nContext.Provider>
}

function useI18n(){ return useContext(I18nContext) }
function useHover(){ return useContext(HoverContext) }

function Header(){
  const { t, lang, setLang } = useI18n()
  return (
    <header className="container-page grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_auto] items-center">
      <div className="flex items-center gap-3">
        <img src={logoUrl} alt="Logo" className="w-10 h-10"/>
        <div>
          <h1 id="site-name" className="text-lg font-semibold">{t('site.name')}</h1>
          <p id="site-role" className="text-sm text-[color:var(--muted,#a7b1d6)]">{t('site.role')}</p>
        </div>
      </div>
      <nav aria-label="Primary" className="justify-self-start md:justify-self-auto">
        <ul className="flex gap-4">
          <li><a href="#about" className="hover:underline">{t('nav.about')}</a></li>
          <li><a href="#experience" className="hover:underline">{t('nav.experience')}</a></li>
          <li><a href="#certificates" className="hover:underline">{t('nav.certificates')}</a></li>
          <li><a href="#contact" className="hover:underline">{t('nav.contact')}</a></li>
        </ul>
      </nav>
      <div className="flex gap-2" role="group" aria-label="Language">
        <button className={`chip ${lang==='en'?'chip-active':''}`} aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button>
        <button className={`chip ${lang==='yue'?'chip-active':''}`} aria-pressed={lang==='yue'} onClick={()=>setLang('yue')}>粵語</button>
      </div>
    </header>
  )
}

function Hero(){
  const { t } = useI18n()
  return (
    <section id="hero" className="container-page grid md:grid-cols-[1.2fr_0.8fr] gap-6 items-center mt-1">
      <div>
        <h2 className="text-3xl md:text-4xl font-semibold mb-1">{t('site.tagline')}</h2>
        <p className="text-[color:var(--muted,#a7b1d6)]">{t('hero.sub')}</p>
      </div>
      <div aria-hidden="true" className="h-40 md:h-56 rounded-2xl opacity-70 blur-sm" style={{
        background: 'conic-gradient(from 200deg at 50% 50%, #1c2a75, #103f9b, #1658d3, #1c2a75)'
      }} />
    </section>
  )
}

function About(){
  const { t } = useI18n()
  return (
    <section id="about" className="container-page section">
      <h3 className="text-xl mb-3">{t('about.title')}</h3>
      <p className="text-slate-200">{t('about.body')}</p>
    </section>
  )
}

function Experience(){
  const { t } = useI18n()
  const items = t('experience.items') || []
  return (
    <section id="experience" className="container-page section">
      <h3 className="text-xl mb-3">{t('experience.title')}</h3>
      <div className="grid gap-3" aria-live="polite">
        {items.map((it, idx)=> (
          <article key={idx} className="bg-gradient-to-b from-[#12183a] to-[#0c1230] border border-[#27306b] rounded-xl p-4 grid gap-1 relative">
            <div className="flex items-baseline justify-between gap-2">
              <div className="font-semibold">{it.org}</div>
              <div className="text-xs bg-[#122260] border border-[#2a48b3] text-[#bcd0ff] px-2 py-0.5 rounded-full">{it.dates}</div>
            </div>
            <div className="text-[#d9e2ff]">{it.role}</div>
            <p className="text-[#c9d2ff]">{it.desc}</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {(it.highlights||[]).map((h,i)=> <span key={i} className="bg-[#0f1a40] border border-[#26356e] text-[#cfe1ff] px-2 py-1 rounded-md text-sm">{h}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function FlipCard({card}){
  const { t } = useI18n()
  const { hasHover } = useHover()
  const [flipped, setFlipped] = useState(false)

  const badgeSrc = badgeMap[card.badge] || card.badge

  const onCardClick = (e)=>{
    if (!hasHover) return
    if (e.target.closest('button')) return
    setFlipped(v=>!v)
  }

  const onKeyDown = (e)=>{
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(v=>!v) }
  }

  return (
    <div className="card" role="button" tabIndex={0} aria-expanded={flipped} aria-labelledby={`title-${card.title}`} onClick={onCardClick} onKeyDown={onKeyDown}>
      <div className={"card-inner " + (flipped? 'flipped':'') }>
        <div className="card-face card-front">
          <img src={badgeSrc} alt="" className="badge-img"/>
          <div id={`title-${card.title}`} className="font-bold">{card.title}</div>
          <div className="text-[#c7d2ff]">{card.issuer}</div>
          <div className="text-[#a9b7e6]">{card.date}</div>
          <div className="text-[#bcd0ff] opacity-80 text-sm card-hint" aria-hidden="true">{t('ui.flip_hint')}</div>
          <div className="mt-auto flex gap-2">
            <button className="btn read-more" onClick={(e)=>{ e.stopPropagation(); setFlipped(true) }}>{t('ui.read_more')}</button>
          </div>
        </div>
        <div className="card-face card-back">
          <div className="font-bold">{card.title}</div>
          <p>{card.details || card.summary || ''}</p>
          <div className="mt-auto flex gap-2">
            <button className="btn btn-secondary" onClick={(e)=>{ e.stopPropagation(); setFlipped(false) }}>{t('ui.flip_back')}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Certificates(){
  const { t } = useI18n()
  const cards = t('certificates.cards') || []
  return (
    <section id="certificates" className="container-page section">
      <h3 className="text-xl mb-3">{t('certificates.title')}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" aria-live="polite">
        {cards.map((card, idx)=> <FlipCard key={idx} card={card} />)}
      </div>
    </section>
  )
}

function Contact(){
  const { t } = useI18n()
  return (
    <section id="contact" className="container-page section">
      <h3 className="text-xl mb-3">{t('contact.title')}</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <div className="text-sm text-[color:var(--muted,#a7b1d6)]">{t('contact.email_label')}</div>
          <a className="text-slate-100 underline" href={`mailto:${t('contact.email')}`}>{t('contact.email')}</a>
        </div>
        <div>
          <div className="text-sm text-[color:var(--muted,#a7b1d6)]">{t('contact.location_label')}</div>
          <div>{t('contact.location')}</div>
        </div>
      </div>
    </section>
  )
}

function Footer(){
  const { t } = useI18n()
  const year = new Date().getFullYear()
  return (
    <footer className="container-page border-t border-[#27306b] mt-8 pt-4 text-[color:var(--muted,#a7b1d6)]">
      <p>&copy; {year} {t('site.name')}. <span className="opacity-90">All rights reserved.</span></p>
    </footer>
  )
}

export default function App(){
  const hover = useHoverCapability()
  return (
    <HoverContext.Provider value={hover}>
      <I18nProvider>
        <Header/>
        <main id="main">
          <Hero/>
          <About/>
          <Experience/>
          <Certificates/>
          <Contact/>
        </main>
        <Footer/>
      </I18nProvider>
    </HoverContext.Provider>
  )
}
