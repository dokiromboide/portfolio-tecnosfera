/* ============================================================
   Hero — "Cuando la realidad no alcanza, construyo lo que sigue"
   + tick marquee + scrollcue
   ============================================================ */

export function Hero({ onAudit }: { onAudit: (e: React.MouseEvent) => void }) {
  return (
    <section className="hero" id="realidad">
      <div className="orbit" aria-hidden="true"></div>
      <div className="wrap">
        <p className="meta rv">TECNOSFERA — DESARROLLO WEB Y AUTOMATIZACIÓN <b>// COLOMBIA</b></p>
        <h1 className="h1">
          <span className="lm"><span>Cuando la</span></span>
          <span className="lm"><span><em>realidad</em> no alcanza,</span></span>
          <span className="lm"><span className="cy">construyo lo que sigue.</span></span>
        </h1>
        <p className="lead rv" style={{ ['--d' as any]: '.15s' }}>
          Páginas web, tiendas online, automatización y SEO local para pymes en Colombia y otros países. Precios claros, entregas cada semana y todo queda a tu nombre.
        </p>
        <div className="cta rv" style={{ ['--d' as any]: '.25s' }}>
          <a className="btn btn-a" href="#contacto" onClick={onAudit}>PIDE TU AUDITORÍA GRATIS <span>→</span></a>
          <a className="btn btn-b" href="#servicios">VER SERVICIOS Y PRECIOS</a>
        </div>
        <div className="hstat rv" style={{ ['--d' as any]: '.35s' }}>
          <span>AUDITORÍA: <b className="ok2t">GRATIS</b></span>
          <span>RESPUESTA: 24–72 H</span>
          <span>100% REMOTO</span>
        </div>
      </div>
      <div className="hero-side" aria-hidden="true">
        <span>01 SERVICIOS</span><span>02 PROYECTOS</span><span>07 CONTACTO</span>
      </div>
      <div className="scrollcue" aria-hidden="true">DESLIZA PARA VER MÁS<i></i></div>
      <div className="tick" aria-hidden="true">
        <div className="tick-in">
          <span>PÁGINAS WEB</span><span><b>✳</b></span><span>TIENDAS ONLINE</span><span><b>✳</b></span><span>AUTOMATIZACIÓN</span><span><b>✳</b></span><span>SEO LOCAL</span><span><b>✳</b></span><span>LA REALIDAD TIENE LÍMITES</span><span><b>✳</b></span>
        </div>
      </div>
    </section>
  )
}
