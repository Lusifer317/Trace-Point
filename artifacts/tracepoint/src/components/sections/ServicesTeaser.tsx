import { ArrowRight } from "lucide-react";
const divisions = [
  {n:"01",name:"Enterprise cybersecurity",description:"Assess applications, APIs and cloud infrastructure. Build and maintain security controls with scoped technical expertise.",links:[["Web & API VAPT","/cybersecurity#vapt-web"],["Cloud security","/cybersecurity#cloud-security"],["Managed security","/cybersecurity#managed-security"]],href:"/cybersecurity"},
  {n:"02",name:"Digital investigations",description:"Organize digital evidence, understand suspicious activity and prepare clear findings for official reporting or legal review.",links:[["Cyber fraud assistance","/services?service=fraud"],["Digital evidence & forensics","/services?service=forensics"],["ScamCheck","/services?service=scamcheck"]],href:"/#cyber-fraud-help"},
  {n:"03",name:"Corporate intelligence",description:"Make better business decisions with independent verification, public-source research and defined external digital risk monitoring.",links:[["BusinessVerify","/services?service=businessverify"],["TracePoint Watch","/services?service=watch"],["Legal team support","/services?service=legal"]],href:"/services"}
];
export default function ServicesTeaser() {
  return <section id="services" className="tp-section bg-background">
    <div className="container mx-auto px-6 md:px-12">
      <div className="tp-editorial-head"><div><p className="tp-kicker">Our capabilities</p><h2>One partner.<br/>Three disciplines.</h2></div><p>From preventing security incidents to understanding what happened, TracePoint brings technical analysis and evidence-led research together.</p></div>
      <div className="tp-division-grid">{divisions.map(d=><article className="tp-division" key={d.n}><span className="tp-division-index">{d.n} /</span><h3>{d.name}</h3><p>{d.description}</p><div className="tp-division-links">{d.links.map(([name,href])=><a key={href} href={href}>{name}<ArrowRight size={15}/></a>)}</div><a href={d.href} className="tp-text-link">Explore {d.n==="01"?"cybersecurity":d.n==="02"?"investigations":"intelligence"} <ArrowRight size={17}/></a></article>)}</div>
      <div className="tp-section-end"><a href="/services" className="tp-text-link">View the complete service catalogue <ArrowRight size={17}/></a></div>
    </div>
  </section>;
}
