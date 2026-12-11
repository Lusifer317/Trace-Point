import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="tp-hero dark">
      <div className="container mx-auto px-6 md:px-12 tp-hero-layout">
        <div className="tp-hero-copy">
          <p className="tp-kicker">Independent cybersecurity &amp; intelligence · India</p>
          <h1>See the risk.<br/> <span>Act with certainty.</span></h1>
          <p className="tp-hero-description">Cybersecurity, digital investigations and corporate intelligence. We help businesses assess their exposure, investigate incidents and make informed security decisions.</p>
          <div className="tp-actions">
            <a href="/cybersecurity" className="tp-button tp-button-primary">Explore cybersecurity <ArrowRight size={19}/></a>
            <a href="/#contact" className="tp-button tp-button-outline">Speak to us <ArrowRight size={19}/></a>
          </div>
        </div>
        <div className="tp-hero-art">
          <img src="/tracepoint-field.svg" width="880" height="760" alt="" aria-hidden="true" fetchPriority="high"/>
          <div className="tp-art-label" aria-hidden="true"><span>TP / FIELD 01</span><span>ASSESS · INVESTIGATE · PROTECT</span></div>
        </div>
      </div>
      <div className="tp-hero-foot">
        <div className="container mx-auto px-6 md:px-12 tp-proof-grid">
          {[["01","Evidence-led","Source-backed findings"],["02","Authorized","Written scope before work"],["03","Confidential","Minimum necessary data"]].map(([n,t,d])=><div key={n}><span className="tp-proof-number">{n}</span><div><strong>{t}</strong><p>{d}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}
