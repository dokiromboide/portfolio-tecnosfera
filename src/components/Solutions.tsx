import { useState } from 'react'
import { SERVICES, formatCOP, type ServiceId } from '../data/content'

/* ============================================================
   Servicios — catálogo con precio "desde" + panel de lectura
   Los datos salen de src/data/content.ts
   ============================================================ */

const CAT_CLASS: Record<string, string> = { WEB: 'cat-web', SISTEMAS: 'cat-con', MARKETING: 'cat-mkt', SOPORTE: 'cat-web' }

export function Solutions({ onCotizar, onAudit }: { onCotizar: (id: ServiceId) => void; onAudit: () => void }) {
  const [open, setOpen] = useState<ServiceId | null>(null)
  const [readId, setReadId] = useState<ServiceId>('web')
  const read = SERVICES.find(s => s.id === readId)!
  const readIdx = SERVICES.indexOf(read) + 1

  const toggle = (id: ServiceId) => {
    setOpen(prev => (prev === id ? null : id))
    setReadId(id)
  }

  return (
    <section id="servicios">
      <div className="wrap">
        <div className="door rv">
          <span>¿No sabes por dónde empezar? <b>La auditoría web es gratis.</b> Te digo qué mejorar, aunque no me contrates.</span>
          <button className="btn btn-a sm" onClick={onAudit}>PEDIR AUDITORÍA →</button>
        </div>
      </div>
      <div className="wrap sol-grid">
        <div className="sol-left">
          <div className="sec-h rv"><span className="sec-n">( 01 )</span><span className="scr">SERVICIOS</span></div>
          <h2 className="h2 rv">Servicios<br/>y precios.</h2>
          <p className="sec-p rv">Precios de referencia en pesos colombianos. El valor final depende del alcance y queda por escrito antes de empezar.</p>
          <div className="sol-read rv" aria-live="polite">
            <span className="sr-n">0{readIdx}</span>
            <span className="sr-name">{read.name}</span>
            <span className="sr-price">DESDE <b>{formatCOP(read.priceFrom)}</b> {read.unit}</span>
            <span className="sr-st"><i className="dot"></i>{read.weeks[0] ? `ENTREGA EN ${read.weeks[0]}–${read.weeks[1]} SEMANAS` : 'PLAN MENSUAL · SIN PERMANENCIA'}</span>
          </div>
        </div>
        <div className="sol-right">
          <div className="sol-phases">
            {SERVICES.map((s, i) => (
              <article
                key={s.id}
                className={`sol-phase ${open === s.id ? 'open' : ''}`}
                onMouseEnter={() => setReadId(s.id)}
              >
                <span className="sol-ph-n">/0{i + 1}</span>
                <div>
                  <button className="sol-ph-head" onClick={() => toggle(s.id)} aria-expanded={open === s.id}>
                    <h3>{s.name}</h3>
                    <span className="sol-ph-price">desde {formatCOP(s.priceFrom)}{s.unit ? ' / mes' : ''}</span>
                    <span className={`sol-ph-cat ${CAT_CLASS[s.tag]}`}>{s.tag}</span>
                    <span className="sol-ph-x" aria-hidden="true">+</span>
                  </button>
                  <div className="sol-ph-body">
                    <div className="sol-ph-bwrap">
                      <div className="sol-ph-bi">
                        <p className="sol-ph-d">{s.pitch}</p>
                        <ul className="sol-ph-inc">
                          {s.includes.map(inc => <li key={inc}>{inc}</li>)}
                        </ul>
                        <button className="btn btn-a sm" onClick={() => onCotizar(s.id)}>COTIZAR ESTE SERVICIO →</button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
