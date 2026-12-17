import { useState } from 'react'
import { SERVICES, formatCOP } from '../data/content'

/* ============================================================
   QuoteBuilder — cotizador de 6 pasos
   Fiel al monolito: necesidad, complejidad, features, presupuesto, tiempo, estimación
   ============================================================ */

const STEPS = ['¿QUÉ NECESITAS?', '¿QUÉ TAN COMPLEJO ES?', '¿QUÉ CARACTERÍSTICAS?', '¿CUÁL ES TU PRESUPUESTO?', '¿CUÁNDO LO NECESITAS?', 'ESTIMACIÓN / CONTACTO']

const NEEDS = [
  ...SERVICES.map(sv => ({ v: sv.id as string, c: sv.code, l: sv.name.toUpperCase(), s: sv.pitch })),
  { v: 'nose', c: '???', l: 'AÚN NO LO SÉ', s: 'Tengo un problema, pero no sé qué solución necesito.' },
]

const COMPLEX = [
  { v: 'baja', l: 'BAJA', s: 'Se puede explicar en una frase.', m: 1 },
  { v: 'media', l: 'MEDIA', s: 'Hay varias piezas que conectar.', m: 2 },
  { v: 'alta', l: 'ALTA', s: 'Hay procesos, roles y datos en juego.', m: 3 },
]

const FEATURES = ['PANEL PARA EDITAR CONTENIDO', 'PAGOS EN LÍNEA', 'BLOG O NOTICIAS', 'INICIO DE SESIÓN DE USUARIOS', 'INTEGRACIÓN CON CRM O WHATSAPP', 'BASE DE DATOS', 'VERSIÓN EN INGLÉS', 'REPORTES O DASHBOARD']
const BUDGETS = ['AÚN NO LO SÉ', 'MENOS DE $1.000.000', '$1.000.000 – $3.000.000', '$3.000.000 – $8.000.000', 'MÁS DE $8.000.000']
const TIMES = ['URGENTE — MENOS DE 1 MES', 'PRONTO — 1 A 3 MESES', 'FLEXIBLE — ESTE AÑO', 'SIN FECHA DEFINIDA']

interface QzData { need: string | null; complex: string | null; features: Record<string, boolean>; budget: string | null; timeline: string | null }

const needLabel = (v: string | null) => { const n = NEEDS.find(x => x.v === v); return n ? n.l : '—' }

const round50k = (n: number) => Math.round(n / 50000) * 50000

function estimate(d: QzData) {
  const sv = SERVICES.find(x => x.id === d.need)
  const RANGE: Record<string, [number, number]> = { baja: [1, 1.3], media: [1.5, 2.2], alta: [2.5, 3.5] }
  const [mLo, mHi] = RANGE[d.complex || 'baja']
  const nf = Object.keys(d.features).length
  const extra = 1 + nf * 0.12
  if (!sv) return null
  const lo = round50k(sv.priceFrom * mLo * extra)
  const hi = round50k(sv.priceFrom * mHi * extra)
  const monthly = sv.unit !== ''
  // el tiempo crece más despacio que el precio
  const w0 = monthly ? 0 : Math.max(1, Math.round(sv.weeks[0] * (1 + (mLo - 1) * 0.5)))
  const w1 = monthly ? 0 : Math.max(w0 + 1, Math.round(sv.weeks[1] * (1 + (mHi - 1) * 0.5) * (1 + nf * 0.05)))
  const tier = mHi < 1.5 ? 'BASE' : mHi < 3 ? 'AVANZADO' : 'COMPLEJO'
  return { lo, hi, monthly, w0, w1, tier }
}


export function QuoteBuilder({ onSendToContact, preset }: { onSendToContact: (msg: string, service: string) => void; preset: string | null }) {
  const [step, setStep] = useState(0)
  const [d, setD] = useState<QzData>({ need: null, complex: null, features: {}, budget: null, timeline: null })

  // Si llega un servicio desde la sección Servicios, se preselecciona
  const [lastPreset, setLastPreset] = useState<string | null>(null)
  if (preset && preset !== lastPreset) {
    setLastPreset(preset)
    setD({ need: preset.split(':')[0], complex: null, features: {}, budget: null, timeline: null })
    setStep(1)
  }

  const canNext = step === 0 ? !!d.need : step === 1 ? !!d.complex : true

  const select = (k: string, v: string) => {
    if (k === 'need') setD(p => ({ ...p, need: v }))
    else if (k === 'complex') setD(p => ({ ...p, complex: v }))
    else if (k === 'feature') setD(p => { const f = { ...p.features }; if (f[v]) delete f[v]; else f[v] = true; return { ...p, features: f } })
    else if (k === 'budget') setD(p => ({ ...p, budget: v }))
    else if (k === 'timeline') setD(p => ({ ...p, timeline: v }))
  }

  const next = () => {
    if (step === 5) { setStep(0); setD({ need: null, complex: null, features: {}, budget: null, timeline: null }); return }
    if (!canNext) return
    setStep(s => s + 1)
  }

  const back = () => { if (step > 0) setStep(s => s - 1) }

  const sendToContact = () => {
    const feats = Object.keys(d.features)
    const est = estimate(d)
    const price = est ? `${formatCOP(est.lo)} – ${formatCOP(est.hi)}${est.monthly ? ' / mes' : ''}` : 'Por definir en la auditoría'
    const msg = `Hola, usé el cotizador del sitio:\n• Necesidad: ${needLabel(d.need)}\n• Complejidad: ${(d.complex || '—')}\n• Características: ${feats.length ? feats.join(', ').toLowerCase() : '—'}\n• Presupuesto: ${d.budget || '—'}\n• Tiempo: ${d.timeline || '—'}\n• Estimación: ${price}`
    const sv = SERVICES.find(x => x.id === d.need)
    onSendToContact(msg, sv ? sv.name : 'Auditoría web gratuita')
  }

  return (
    <section id="cotizador">
      <div className="wrap">
        <div className="sec-h rv"><span className="sec-n">( 06 )</span><span className="scr">COTIZADOR</span><span className="sec-m">06 PASOS · PRECIO ORIENTATIVO EN COP</span></div>
        <h2 className="h2 rv">¿Qué necesitas<br/><em>construir?</em></h2>
        <p className="sec-p rv">Responde 6 preguntas y recibe un rango de precio y tiempo en pesos colombianos. Es orientativo: el valor final queda por escrito después del diagnóstico.</p>
        <div className="qz">
          <aside className="qz-rail" aria-label="Progreso del cotizador">
            <ol id="qzRail">
              {STEPS.map((s, i) => (
                <li key={i} className={i < step ? 'done' : i === step ? 'cur' : ''}>
                  <i>0{i + 1}</i>{s}
                </li>
              ))}
            </ol>
            <div className="qz-bar"><i id="qzBarI" style={{ width: ((step + 1) / 6 * 100) + '%' }}></i></div>
          </aside>
          <div className="qz-main">
            <div id="qzBody" aria-live="polite">
              {step === 0 && (
                <>
                  <p className="qz-title">// 01 — ¿QUÉ NECESITAS?</p>
                  <p className="qz-sub">Elige lo que más se parece a lo que buscas.</p>
                  <div className="qz-opts">
                    {NEEDS.map(n => (
                      <button key={n.v} className={`qz-opt ${d.need === n.v ? 'sel' : ''}`} onClick={() => select('need', n.v)}>
                        <b>{n.c}</b><strong>{n.l}</strong><small>{n.s}</small>
                      </button>
                    ))}
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <p className="qz-title">// 02 — ¿QUÉ TAN COMPLEJO ES?</p>
                  <p className="qz-sub">No necesitas certeza absoluta: una intuición honesta basta.</p>
                  <div className="qz-opts">
                    {COMPLEX.map(c => (
                      <button key={c.v} className={`qz-opt ${d.complex === c.v ? 'sel' : ''}`} onClick={() => select('complex', c.v)}>
                        <b>COMPLEJIDAD {c.l}</b><small>{c.s}</small>
                        <span className="mtr">{[1, 2, 3].map(k => <i key={k} className={k <= c.m ? 'f' : ''}></i>)}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <p className="qz-title">// 03 — ¿QUÉ CARACTERÍSTICAS NECESITAS?</p>
                  <p className="qz-sub">Marca todas las que apliquen. Cada una suma alcance.</p>
                  <div className="qz-chips">
                    {FEATURES.map(f => (
                      <button key={f} className={`chip ${d.features[f] ? 'sel' : ''}`} onClick={() => select('feature', f)}>{f}</button>
                    ))}
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <p className="qz-title">// 04 — ¿CUÁL ES TU PRESUPUESTO?</p>
                  <p className="qz-sub">Un rango aproximado. "Aún no lo sé" también es una respuesta válida.</p>
                  <div className="qz-opts">
                    {BUDGETS.map(bd => (
                      <button key={bd} className={`qz-opt ${d.budget === bd ? 'sel' : ''}`} onClick={() => select('budget', bd)}><strong>{bd}</strong></button>
                    ))}
                  </div>
                </>
              )}
              {step === 4 && (
                <>
                  <p className="qz-title">// 05 — ¿CUÁNDO LO NECESITAS?</p>
                  <p className="qz-sub">El tiempo disponible cambia el orden de las decisiones.</p>
                  <div className="qz-opts">
                    {TIMES.map(t => (
                      <button key={t} className={`qz-opt ${d.timeline === t ? 'sel' : ''}`} onClick={() => select('timeline', t)}><strong>{t}</strong></button>
                    ))}
                  </div>
                </>
              )}
              {step === 5 && (() => {
                const est = estimate(d)
                const feats = Object.keys(d.features)
                return (
                  <>
                    <p className="qz-title">// 06 — TU ESTIMACIÓN</p>
                    {est ? (
                      <>
                        <p className="qz-sub">Rango orientativo según lo que marcaste. El precio final se define en el diagnóstico, sin compromiso.</p>
                        <div className="qz-tier">
                          <div><b>PRECIO ESTIMADO</b><strong>{formatCOP(est.lo)} – {formatCOP(est.hi)}{est.monthly ? ' / MES' : ''}</strong></div>
                          <div><b>{est.monthly ? 'MODALIDAD' : 'TIEMPO APROXIMADO'}</b><strong>{est.monthly ? 'MENSUAL' : `${est.w0}–${est.w1} SEMANAS`}</strong></div>
                          <div><b>NIVEL</b><strong>{est.tier}</strong></div>
                        </div>
                      </>
                    ) : (
                      <p className="qz-sub">Cuando aún no sabes qué solución necesitas, lo mejor es empezar por la <b className="cy">auditoría gratis</b>: reviso tu caso y te digo qué haría y cuánto costaría.</p>
                    )}
                    <div className="qz-sum">
                      <div><span>NECESIDAD</span><b>{needLabel(d.need)}</b></div>
                      <div><span>COMPLEJIDAD</span><b>{d.complex ? d.complex.toUpperCase() : '—'}</b></div>
                      <div><span>CARACTERÍSTICAS</span><b>{feats.length ? feats.length + ' EXTRA' : '—'}</b></div>
                      <div><span>PRESUPUESTO</span><b>{d.budget || '—'}</b></div>
                      <div><span>TIEMPO</span><b>{d.timeline || '—'}</b></div>
                    </div>
                    <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                      <button className="btn-acc" id="qzSend" onClick={sendToContact}>Enviar a contacto →</button>
                    </div>
                    <p className="qz-disc">// PRECIOS DE REFERENCIA EN PESOS COLOMBIANOS. NO INCLUYEN HOSTING, DOMINIO NI PASARELA DE PAGO.</p>
                  </>
                )
              })()}
            </div>
            <div className="qz-nav">
              <button className="qz-back" id="qzBack" onClick={back} style={{ visibility: step === 0 ? 'hidden' : 'visible' }}>← RETROCEDER</button>
              <span className="hint" id="qzHint">PASO 0{step + 1} / 06 — {STEPS[step]}</span>
              <button className="qz-next" id="qzNext" onClick={next} disabled={!canNext && step < 5}>{step === 5 ? 'REINICIAR ⟲' : 'AVANZAR →'}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
