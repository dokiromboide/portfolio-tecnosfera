import { useEffect, useState } from 'react'
import { Cosmos, Cursor } from './components/Cosmos'
import { Boot } from './components/Boot'
import { Header, Rail, ScrollProgress } from './components/Header'
import { CommandPalette } from './components/CommandPalette'
import { Hero } from './components/Hero'
import { Solutions } from './components/Solutions'
import { Projects, Process, About, Faq } from './components/Sections'
import { QuoteBuilder } from './components/QuoteBuilder'
import { Contact, Footer } from './components/Contact'
import { useReveal, useActiveSection, useProcFill } from './hooks/useTecnosfera'
import { CONTACT } from './config'

const ALL_SECTIONS = ['realidad', 'servicios', 'proyectos', 'proceso', 'nosotros', 'cotizador', 'preguntas', 'contacto']

export default function App() {
  const [booting, setBooting] = useState(true)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [prefill, setPrefill] = useState<{ msg: string; service: string; n: number } | null>(null)
  const [quotePreset, setQuotePreset] = useState<string | null>(null)

  const activeSection = useActiveSection(ALL_SECTIONS)
  useReveal()
  useProcFill()

  // Start hero animation after boot
  const onBootDone = () => {
    setBooting(false)
    document.body.classList.remove('lock')
    const h = document.getElementById('realidad')
    if (h) h.classList.add('go')
  }

  // CMD palette actions
  const navigate = (id: string) => {
    setCmdOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const cmdAction = (action: string) => {
    setCmdOpen(false)
    if (action === 'wa') window.open(`https://wa.me/${CONTACT.whatsapp}`, '_blank')
    else if (action === 'li') window.open(CONTACT.linkedin, '_blank')
    else if (action === 'aud') askAudit()
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  // Auditoría gratis → contacto con el servicio ya elegido
  const askAudit = (e?: React.MouseEvent) => {
    e?.preventDefault()
    setPrefill(p => ({ msg: '', service: 'Auditoría web gratuita', n: (p?.n || 0) + 1 }))
    scrollTo('contacto')
  }

  // Cotizar desde Servicios → cotizador con el servicio preseleccionado
  const onCotizar = (id: string) => {
    setQuotePreset(id + ':' + Date.now())
    scrollTo('cotizador')
  }

  // Cotizador → contacto con el resumen escrito
  const onSendToContact = (msg: string, service: string) => {
    setPrefill(p => ({ msg, service, n: (p?.n || 0) + 1 }))
    scrollTo('contacto')
  }

  // CMD keyboard shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen(o => !o)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* Universo vibrante */}
      <Cosmos />
      <div className="noise" aria-hidden="true"></div>
      <Cursor />

      {/* Boot */}
      {booting && <Boot onDone={onBootDone} />}

      {/* Skip link */}
      <a className="skip" href="#contenido">SALTAR AL CONTENIDO</a>

      {/* Header + progress + rail */}
      <Header activeSection={activeSection} onCmdOpen={() => setCmdOpen(true)} />
      <ScrollProgress />
      <Rail activeSection={activeSection} />

      {/* Command palette */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={navigate}
        onAction={cmdAction}
      />

      {/* Main content */}
      <main id="contenido">
        <Hero onAudit={askAudit} />
        <Solutions onCotizar={onCotizar} onAudit={askAudit} />
        <Projects />
        <Process />
        <About />
        <QuoteBuilder onSendToContact={onSendToContact} preset={quotePreset} />
        <Faq />
        <Contact prefill={prefill} />
      </main>

      <Footer />
    </>
  )
}
