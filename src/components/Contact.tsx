import { useRef, useState } from 'react'
import { CONTACT, EMAILJS } from '../config'
import { Logo } from './Logo'

/* ============================================================
   Contact — info + form + confirmación WhatsApp
   ============================================================ */

const WA = `https://wa.me/${CONTACT.whatsapp}`

export function Contact({ prefillMsg }: { prefillMsg: string | null }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [serv, setServ] = useState('Página Web Autocontenida')
  const [trap, setTrap] = useState('')
  const [errs, setErrs] = useState<Record<string, boolean>>({})
  const [lastPrefill, setLastPrefill] = useState<string | null>(null)
  const [errDetail, setErrDetail] = useState('')
  const okRef = useRef<HTMLDivElement>(null)

  // Prefill desde el cotizador (solo cuando llega un mensaje nuevo)
  if (prefillMsg && prefillMsg !== lastPrefill) {
    setLastPrefill(prefillMsg)
    setMsg(prefillMsg)
  }

  const waText = `Hola Tecnosfera 👋 Soy ${name.trim()}.\nServicio de interés: ${serv}\n\n${msg.trim()}\n\nEmail de retorno: ${email.trim()}`
  const waHref = WA + '?text=' + encodeURIComponent(waText)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    const newErrs: Record<string, boolean> = {}
    if (!name.trim()) newErrs.name = true
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) newErrs.email = true
    if (!msg.trim()) newErrs.msg = true
    setErrs(newErrs)
    if (Object.keys(newErrs).length) return
    // Campo trampa: los bots lo llenan, las personas no lo ven.
    if (trap) { setStatus('sent'); return }

    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        { name: name.trim(), email: email.trim(), message: msg.trim(), service: serv },
        { publicKey: EMAILJS.publicKey },
      )
      setStatus('sent')
    } catch (err) {
      // Detalle técnico para diagnosticar (visible solo con ?debug en la URL)
      const e2 = err as { status?: number; text?: string; message?: string }
      setErrDetail(`${e2?.status ?? ''} ${e2?.text ?? e2?.message ?? String(err)}`.trim())
      console.error('EmailJS', err)
      setStatus('error')
    }
    setTimeout(() => okRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
  }

  return (
    <section id="contacto">
      <div className="wrap con-grid">
        <div className="con-left">
          <div className="sec-h rv"><span className="sec-n">( 09 )</span><span className="scr">CONTACTO</span></div>
          <h2 className="h2 rv">Entremos en la<br/><span className="cy">Tecnosfera.</span></h2>
          <p className="sec-p rv">Cuéntanos tu proyecto y te respondemos en 24–72 h.</p>
          <div style={{ marginTop: '34px' }} className="rv">
            <div className="con-row"><span>CANAL DIRECTO</span><a href={WA} target="_blank" rel="noopener noreferrer">WHATSAPP +57 315 406 8410</a></div>
            <div className="con-row"><span>RED PROFESIONAL</span><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a></div>
            <div className="con-row"><span>TIEMPO DE RESPUESTA</span><b style={{ fontWeight: 500 }}>24 – 72 HORAS</b></div>
            <div className="con-row"><span>BASE DE OPERACIÓN</span><b style={{ fontWeight: 500 }}>CO / 2026</b></div>
          </div>
          <div className="con-btns rv">
            <a className="btn btn-a" href={WA} target="_blank" rel="noopener noreferrer">WHATSAPP DIRECTO</a>
            <a className="btn btn-b" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
          </div>
        </div>

        <form className="con-form rv" id="cForm" style={{ ['--d' as any]: '.15s' }} onSubmit={submit} noValidate>
          <div className={`fld ${errs.name ? 'err' : ''}`}>
            <label htmlFor="fName">IDENTIFÍCATE — NOMBRE</label>
            <input id="fName" type="text" required aria-invalid={!!errs.name} autoComplete="name" placeholder="Tu nombre" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className={`fld ${errs.email ? 'err' : ''}`}>
            <label htmlFor="fMail">CANAL DE RETORNO — EMAIL</label>
            <input id="fMail" type="email" required aria-invalid={!!errs.email} autoComplete="email" placeholder="tucorreo@dominio.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="fld">
            <label htmlFor="fServ">SERVICIO DE INTERÉS</label>
            <select id="fServ" value={serv} onChange={e => setServ(e.target.value)}>
              <option>Auditoría Web Gratuita</option>
              <option>Página Web Autocontenida</option>
              <option>SEO Local y Google Maps</option>
              <option>Tienda Online</option>
              <option>Transformación Digital PYME</option>
              <option>Soporte y Mantenimiento</option>
            </select>
          </div>
          <div className={`fld ${errs.msg ? 'err' : ''}`}>
            <label htmlFor="fMsg">DESCRIBE EL PROBLEMA REAL</label>
            <textarea id="fMsg" required aria-invalid={!!errs.msg} placeholder="Cuéntanos qué está frenando tu negocio…" value={msg} onChange={e => setMsg(e.target.value)}></textarea>
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="fWeb">No llenar</label>
            <input id="fWeb" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)} />
          </div>
          <button className="btn btn-a" id="cSend" type="submit" disabled={status === 'sending' || status === 'sent'}>
            {status === 'sending' ? 'TRANSMITIENDO SEÑAL…' : status === 'sent' ? 'SEÑAL ENVIADA ✓' : 'ENVIAR SEÑAL →'}
          </button>
          <div aria-live="polite">
            {status === 'sent' && (
              <div className="c-ok" id="cOk" ref={okRef}>
                <h3>// SEÑAL RECIBIDA</h3>
                <p>Tu mensaje nos llegó. Te respondemos por el correo que dejaste en 24–72 horas. Si prefieres hablar ya, escríbenos por WhatsApp.</p>
                <a className="btn btn-a sm" href={waHref} target="_blank" rel="noopener noreferrer">CONTINUAR POR WHATSAPP →</a>
              </div>
            )}
            {status === 'error' && (
              <div className="c-ok" id="cOk" ref={okRef}>
                <h3>// LA SEÑAL NO SALIÓ</h3>
                <p>No pudimos enviar el formulario. Tu mensaje no se perdió: envíalo por WhatsApp con un clic o escríbenos a <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
                <a className="btn btn-a sm" href={waHref} target="_blank" rel="noopener noreferrer">ENVIAR POR WHATSAPP →</a>
                {errDetail && typeof location !== 'undefined' && location.search.includes('debug') && (
                  <p><small>DETALLE: {errDetail}</small></p>
                )}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

/* ---- Footer ---- */
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-word" aria-hidden="true">TECN<Logo size={72} className="logo-o" spin />SFERA</div>
        <div className="f-grid">
          <div>© 2026 TECNOSFERA<br />TODOS LOS SISTEMAS OPERATIVOS<br /><span className="mg">LA REALIDAD TIENE LÍMITES</span></div>
          <nav aria-label="Pie">
            <a href="#soluciones">SOLUCIONES</a><a href="#proyectos">PROYECTOS</a><a href="#proceso">PROCESO</a><a href="#cotizador">COTIZADOR</a><a href="#contacto">CONTACTO</a>
          </nav>
          <div className="f-r">
            <a href={WA} target="_blank" rel="noopener noreferrer">WHATSAPP 57 315 406 8410</a><br />
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><br />
            SYSTEM / ONLINE · CO / 2026 · <span id="clk2">--:--:--</span>
          </div>
        </div>
        <div className="f-hint">↑↓ NAVEGAR · ↵ EJECUTAR · ESC CERRAR — PULSA ⌘K PARA ABRIR EL SISTEMA</div>
      </div>
    </footer>
  )
}
