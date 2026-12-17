import { useState } from 'react'
import { PROJECTS, STEPS, ABOUT, FAQ } from '../data/content'
import { CONTACT } from '../config'

/* ============================================================
   Proyectos — tarjetas apiladas (datos en src/data/content.ts)
   ============================================================ */

export function Projects() {
  return (
    <section id="proyectos">
      <div className="wrap">
        <div className="sec-h rv"><span className="sec-n">( 02 )</span><span className="scr">PROYECTOS</span></div>
        <h2 className="h2 rv">Lo que ya construí.</h2>
        <p className="sec-p rv">Proyectos propios y de mi experiencia laboral. Cada uno con la misma estructura: el problema, la solución, la tecnología y el resultado.</p>

        <div className="casos">
          {PROJECTS.map((p, i) => (
            <article key={p.name} className="caso" style={{ ['--i' as any]: i }}>
              <div className="caso-top">
                <span className="ok2t">CASO 0{i + 1}</span>
                <span className="caso-tag">{p.tag}</span>
              </div>
              <h3>{p.name}</h3>
              <div className="cblk"><span>EL PROBLEMA</span><p>{p.problem}</p></div>
              <div className="cblk"><span>LA SOLUCIÓN</span><p>{p.solution}</p></div>
              <div className="cblk"><span>TECNOLOGÍA</span><div className="chips">{p.tech.map(t => <span key={t} className="chip">{t}</span>)}</div></div>
              <div className="cblk"><span>RESULTADO</span><p className="hl">{p.result}</p></div>
              {p.link && (
                <a className="btn btn-b sm caso-link" href={p.link.href} target="_blank" rel="noopener noreferrer">{p.link.label} ↗</a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- Cómo trabajo ---- */
export function Process() {
  return (
    <section id="proceso">
      <div className="wrap proc-grid">
        <div className="proc-left">
          <div className="sec-h rv"><span className="sec-n">( 03 )</span><span className="scr">CÓMO TRABAJO</span></div>
          <h2 className="h2 rv">De la idea<br/>al sistema.</h2>
          <p className="sec-p rv">Cuatro pasos, sin sorpresas. Entiendo el problema antes de decidir qué construir, y elijo la tecnología según el proyecto, no al revés.</p>
        </div>
        <div className="proc-right">
          <i id="procFill" aria-hidden="true"></i>
          <ol className="phases">
            {STEPS.map(p => (
              <li key={p.n} className="ph rv"><span className="ph-n">{p.n}</span><div><h3>{p.t}</h3><p>{p.d}</p></div></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---- Sobre mí ---- */
export function About() {
  return (
    <section id="nosotros">
      <div className="wrap">
        <div className="nos-grid">
          <div className="nos-left">
            <div className="sec-h rv"><span className="sec-n">( 04 )</span><span className="scr">QUIÉN ESTÁ DETRÁS</span></div>
            <h2 className="h2 rv">Hola, soy<br/><span className="cy">Jesús.</span></h2>
            <div className="who rv">
              <span className="who-av" aria-hidden="true">{ABOUT.initials}</span>
              <div>
                <strong>{ABOUT.name}</strong>
                <span>{ABOUT.role}</span>
              </div>
            </div>
            {ABOUT.paragraphs.map(t => <p key={t.slice(0, 20)} className="sec-p rv" style={{ marginTop: '16px' }}>{t}</p>)}
            <div className="con-btns rv">
              <a className="btn btn-a" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
              <a className="btn btn-b" href={CONTACT.github} target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
            </div>
          </div>
          <div className="nos-right">
            {ABOUT.facts.map((f, i) => (
              <div key={f.k} className="prin rv" style={{ ['--d' as any]: `${i * 0.06}s` }}>
                <b>{f.k}</b>
                <p className="prin-v">{f.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---- Preguntas frecuentes ---- */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="preguntas">
      <div className="wrap faq-grid">
        <div>
          <div className="sec-h rv"><span className="sec-n">( 06 )</span><span className="scr">PREGUNTAS</span></div>
          <h2 className="h2 rv">Antes de<br/>escribirme.</h2>
          <p className="sec-p rv">Lo que casi todos preguntan. Si tu duda no está aquí, escríbeme por WhatsApp.</p>
        </div>
        <div className="faq">
          {FAQ.map((f, i) => (
            <div key={f.q} className={`faq-i ${open === i ? 'open' : ''}`}>
              <h3>
                <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`faq-a${i}`} id={`faq-q${i}`}>
                  <span>{f.q}</span><i aria-hidden="true">+</i>
                </button>
              </h3>
              <div className="faq-a" id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} hidden={open !== i}>
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
