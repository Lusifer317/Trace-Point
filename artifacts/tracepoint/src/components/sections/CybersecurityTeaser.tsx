import { ArrowRight } from "lucide-react";
const rows=[["Application & API VAPT","/cybersecurity#vapt-web"],["AWS & cloud security","/cybersecurity#cloud-security"],["DevSecOps & secure code review","/cybersecurity#devsecops"],["SOC, SIEM & detection engineering","/cybersecurity#soc-engineering"],["Managed cybersecurity & vCISO","/cybersecurity#managed-security"]];
export default function CybersecurityTeaser() {
  return <section id="corporate-cybersecurity" className="tp-feature dark">
    <div className="container mx-auto px-6 md:px-12 tp-feature-grid">
      <div><p className="tp-kicker">For businesses &amp; technology teams</p><h2>Security that goes beyond the assessment.</h2><p className="tp-feature-copy">Find the vulnerabilities. Prioritize the fixes. Build the controls to keep your business moving. Engage us for a defined project or ongoing security engineering support.</p><a href="/?service=managed-security#contact" className="tp-button tp-button-primary">Discuss a security contract <ArrowRight size={18}/></a></div>
      <div className="tp-feature-list">{rows.map(([t,h],i)=><a href={h} key={h}><span className="tp-feature-num">0{i+1}</span><span>{t}</span><ArrowRight size={19}/></a>)}<a className="tp-feature-all" href="/cybersecurity">View all cybersecurity services <ArrowRight size={19}/></a></div>
    </div>
  </section>;
}
