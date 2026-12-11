import { ArrowRight, ShieldCheck, CheckCircle2, Building2, Code2, Cloud, Lock } from "lucide-react";

const offerings = [
  {
    "id": "vapt-web",
    "title": "Web Application VAPT",
    "model": "Project",
    "desc": "Manual and tool-assisted vulnerability assessment and penetration testing for authorized web applications.",
    "approach": "OWASP Top 10 and WSTG-aligned review of authentication, authorization, session handling, business logic and input validation.",
    "outcome": "Prioritized findings with evidence, business impact, remediation guidance and an agreed retest."
  },
  {
    "id": "vapt-api",
    "title": "API Security Testing",
    "model": "Project",
    "desc": "Security testing of REST, GraphQL and other agreed APIs.",
    "approach": "OWASP API Security Top 10-aligned checks for access control, authentication, data exposure, resource consumption and business logic.",
    "outcome": "API-specific findings, affected endpoints, remediation guidance and agreed retest."
  },
  {
    "id": "vapt-infrastructure",
    "title": "Mobile & Network VAPT",
    "model": "Project",
    "desc": "Scoped assessment of mobile applications, network services and authorized infrastructure.",
    "approach": "Agree platform, assets, test accounts, rules of engagement and availability constraints; review mobile storage, communications, configuration and exposed services as applicable.",
    "outcome": "Evidence-led risk report and prioritized remediation plan."
  },
  {
    "id": "cloud-security",
    "title": "AWS & Cloud Security Assessment",
    "model": "Project / Retainer",
    "desc": "Cloud configuration, identity, workload and data protection assessments.",
    "approach": "Review authorized cloud configurations, IAM, network exposure, logging, encryption and infrastructure-as-code against relevant benchmarks.",
    "outcome": "Cloud risk register, prioritized hardening roadmap and remediation recommendations."
  },
  {
    "id": "devsecops",
    "title": "DevSecOps & Secure Code Review",
    "model": "Project / Retainer",
    "desc": "Integrate security checks into software development and CI/CD.",
    "approach": "Review authorized source code, dependencies, secrets handling, IaC and CI/CD controls; scope SAST, SCA, DAST and container checks.",
    "outcome": "Actionable findings and a phased secure delivery implementation plan."
  },
  {
    "id": "soc-engineering",
    "title": "SIEM, SOC & Detection Engineering",
    "model": "Implementation / Retainer",
    "desc": "Build or improve security monitoring, alert triage and detection coverage.",
    "approach": "Scope log sources, SIEM deployment or tuning, MITRE ATT&CK-aligned detections, dashboards and response playbooks; agree monitoring hours and escalation paths.",
    "outcome": "Monitoring architecture, detection rules, reporting and an agreed operating model. 24/7 coverage is not included unless separately contracted."
  },
  {
    "id": "compliance-readiness",
    "title": "Security Audits & Compliance Readiness",
    "model": "Project / Retainer",
    "desc": "Technical control assessments and evidence preparation for security and privacy programs.",
    "approach": "Scope ISO 27001, SOC 2, HIPAA, DPDP or CIS-aligned gap assessments as applicable; distinguish readiness support from formal audit or legal advice.",
    "outcome": "Control gap register, evidence checklist and remediation roadmap. Certification and statutory audit sign-off are excluded unless separately arranged with eligible providers."
  },
  {
    "id": "managed-security",
    "title": "Managed Cybersecurity & Virtual CISO",
    "model": "Monthly retainer",
    "desc": "Fractional security leadership and ongoing engineering support for growing businesses.",
    "approach": "Agree service hours, responsibilities, risk governance, vulnerability management, security roadmap, incident escalation and reporting.",
    "outcome": "Monthly risk and security progress report, prioritized improvement backlog and agreed service levels."
  },
  {
    "id": "incident-readiness",
    "title": "Incident Response & Ransomware Readiness",
    "model": "Project / Retainer",
    "desc": "Prepare for security incidents and scope technical response assistance.",
    "approach": "Review incident playbooks, evidence handling, backup and recovery readiness, tabletop exercises and authorized incident analysis.",
    "outcome": "Response readiness plan or scoped incident findings, containment and recovery recommendations. Emergency availability is agreed in advance."
  },
  {
    "id": "ai-security",
    "title": "AI & LLM Application Security",
    "model": "Project",
    "desc": "Risk assessments for AI-enabled products and internal AI workflows.",
    "approach": "Review authorized AI applications for prompt injection, sensitive data exposure, insecure integrations, access controls and excessive agency using relevant OWASP guidance.",
    "outcome": "AI risk findings, practical mitigations and validation recommendations."
  }
];

export default function CybersecurityPage() {
  return (
    <div className="pt-20">
      <section className="tp-cyber-hero dark bg-background border-b border-border py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">TracePoint Intelligence · Corporate Cybersecurity</p>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-6">VAPT &amp; Enterprise Cybersecurity Services</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-3xl">Protect your applications, cloud infrastructure and business operations with authorized security assessments, practical remediation and ongoing security engineering. Built for Indian startups, SMEs and enterprise teams.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="/?service=vapt-web#contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground rounded font-semibold hover:bg-primary/90 transition-colors">Request a VAPT quotation <ArrowRight size={18}/></a>
              <a href="/?service=managed-security#contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-border rounded font-semibold hover:border-primary/60 transition-colors">Discuss a cybersecurity contract</a>
            </div>
            <div className="grid sm:grid-cols-3 gap-5 mt-12 pt-8 border-t border-border">
              {["Written authorization & scope","Evidence-led risk reporting","Remediation-focused delivery"].map(t=><div key={t} className="flex gap-2 items-center text-sm text-muted-foreground"><ShieldCheck size={20} className="text-primary shrink-0"/>{t}</div>)}
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-secondary" id="cybersecurity-offerings">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Corporate cybersecurity solutions</h2>
          <p className="text-muted-foreground mb-10 max-w-3xl">Choose a defined assessment, implementation project or recurring security engagement. Every engagement is scoped and quoted individually.</p>
          <div className="tp-offering-grid grid md:grid-cols-2 xl:grid-cols-3 gap-0">
            {offerings.map(s=><article key={s.id} id={s.id} className="tp-offering bg-card border border-border p-6 md:p-8 flex flex-col gap-4">
              <span className="text-xs font-medium text-primary uppercase tracking-wider">{s.model}</span>
              <h3 className="text-xl font-serif font-bold">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <div><h4 className="text-sm font-semibold mb-1">Scope</h4><p className="text-sm text-muted-foreground leading-relaxed">{s.approach}</p></div>
              <div className="flex-1"><h4 className="text-sm font-semibold mb-1">Deliverable</h4><p className="text-sm text-muted-foreground leading-relaxed">{s.outcome}</p></div>
              <a href={"/?service="+s.id+"#contact"} className="inline-flex items-center gap-2 text-primary font-semibold text-sm pt-2 hover:underline">Request a proposal <ArrowRight size={16}/></a>
            </article>)}
          </div>
        </div>
      </section>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl font-serif font-bold mb-8">Flexible corporate engagement models</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[{icon:Code2,title:"Fixed-scope security projects",desc:"One-time VAPT, configuration audits, code review or security implementations. Defined assets, timeline, report and agreed retesting."},{icon:Cloud,title:"Ongoing security engineering",desc:"Monthly support for cloud posture, vulnerability management, SIEM tuning, detection engineering and DevSecOps. Coverage and hours agreed in the contract."},{icon:Building2,title:"Fractional security leadership",desc:"Virtual CISO support, security roadmaps, risk management, compliance preparation and leadership reporting for growing organizations."}].map(({icon:Icon,title,desc})=><article key={title} className="border border-border rounded-lg p-6"><Icon className="text-primary mb-4" size={24}/><h3 className="font-semibold text-lg mb-2">{title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{desc}</p></article>)}
          </div>
        </div>
      </section>
      <section className="py-16 bg-secondary border-y border-border">
        <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-10">
          <div><h2 className="text-3xl font-serif font-bold mb-5">What your VAPT engagement includes</h2><ul className="space-y-3">{["Written authorization, scope and rules of engagement","Manual validation of relevant findings and risk prioritization","Executive summary and technical evidence","Practical remediation recommendations","Retest scope and acceptance criteria agreed upfront"].map(x=><li key={x} className="flex items-start gap-3 text-muted-foreground"><CheckCircle2 size={19} className="shrink-0 text-primary mt-0.5"/>{x}</li>)}</ul></div>
          <div className="bg-card border border-border rounded-lg p-6"><Lock size={26} className="text-primary mb-4"/><h3 className="text-xl font-semibold mb-3">Authorization &amp; regulated engagements</h3><p className="text-sm text-muted-foreground leading-relaxed mb-4">Testing is performed only on systems covered by written permission. Production safety constraints, data handling and escalation contacts are agreed before work begins.</p><p className="text-sm text-muted-foreground leading-relaxed">TracePoint does not claim CERT-In empanelment, accreditation or authority to issue statutory audit certificates. If a tender or regulated engagement requires an empanelled auditor or other accreditation, eligibility and any qualified partner arrangement must be confirmed before accepting the work.</p></div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-background text-center">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl"><h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Let's discuss your security requirements</h2><p className="text-muted-foreground mb-8">Tell us about your application, infrastructure or security objectives. We will discuss scope, delivery model and a tailored quotation before you commit.</p><a href="/?service=managed-security#contact" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-4 rounded font-semibold hover:bg-primary/90">Request a corporate consultation <ArrowRight size={18}/></a></div>
      </section>
    </div>
  );
}
