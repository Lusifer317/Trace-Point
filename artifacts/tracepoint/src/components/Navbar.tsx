import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { ArrowRight, ChevronDown, Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const groups = [
 {label:"Cybersecurity",intro:"Security assessments and engineering for organizations.",href:"/cybersecurity",links:[["Web & API VAPT","/cybersecurity#vapt-web"],["Cloud security","/cybersecurity#cloud-security"],["DevSecOps","/cybersecurity#devsecops"],["SOC & detection engineering","/cybersecurity#soc-engineering"],["Managed security & vCISO","/cybersecurity#managed-security"],["Compliance readiness","/cybersecurity#compliance-readiness"]]},
 {label:"Intelligence",intro:"Independent research and business verification.",href:"/services",links:[["BusinessVerify","/services?service=businessverify"],["TracePoint Watch","/services?service=watch"],["Corporate incident analysis","/services?service=insider"],["Technical support for legal teams","/services?service=legal"]]},
 {label:"Investigations",intro:"Digital evidence and cyber fraud assistance.",href:"/#cyber-fraud-help",links:[["Cyber fraud assistance","/services?service=fraud"],["ScamCheck","/services?service=scamcheck"],["Digital forensics","/services?service=forensics"],["Online impersonation","/services?service=impersonation"]]},
 {label:"Company",intro:"Learn about our approach and engagement process.",href:"/#about",links:[["About TracePoint","/#about"],["Our process","/process"],["Illustrative scenarios","/case-studies"],["Industries","/industries"],["Privacy notice","/privacy"]]}
];
export default function Navbar(){
 const {theme,toggleTheme}=useTheme();
 const [location]=useLocation();
 const [open,setOpen]=useState<number|null>(null);
 const [mobile,setMobile]=useState(false);
 const navRef=useRef<HTMLElement>(null);
 const buttons=useRef<(HTMLButtonElement|null)[]>([]);
 const mobileButton=useRef<HTMLButtonElement>(null);
 useEffect(()=>{setOpen(null);setMobile(false)},[location]);
 useEffect(()=>{
  const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!navRef.current?.contains(e.target)){setOpen(null);setMobile(false)}};
  const esc=(e:KeyboardEvent)=>{if(e.key==="Escape"){if(open!==null){buttons.current[open]?.focus();setOpen(null)}if(mobile){setMobile(false);mobileButton.current?.focus()}}};
  document.addEventListener("pointerdown",outside);document.addEventListener("keydown",esc);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",esc)};
 },[open,mobile]);
 const close=()=>{setOpen(null);setMobile(false)};
 return <header ref={navRef} className="tp-header">
  <div className="container mx-auto px-6 md:px-12 tp-nav">
    <a href="/" onClick={close} aria-label="TracePoint Intelligence home" className="tp-wordmark"><span className="tp-brand-mark" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><path d="M3 13V3H13M23 3H33V13M33 23V33H23M13 33H3V23" stroke="currentColor" strokeWidth="2.2"/><path d="M18 7L29 18 18 29 7 18Z" stroke="currentColor" strokeWidth="1.8"/><circle cx="18" cy="18" r="3" fill="currentColor"/></svg></span><span>Trace<span className="tp-wordmark-accent">Point</span><small>INTELLIGENCE</small></span></a>
    <nav className="tp-nav-desktop" aria-label="Main navigation">
      {groups.map((g,i)=><button key={g.label} ref={el=>{buttons.current[i]=el}} type="button" aria-expanded={open===i} aria-controls="tp-desktop-menu" onClick={()=>setOpen(open===i?null:i)} className={open===i?"tp-nav-link active":"tp-nav-link"}>{g.label}<ChevronDown size={14}/></button>)}
      <a className="tp-nav-link" href="/services" onClick={close}>All services</a>
    </nav>
    <div className="tp-nav-actions">
      <button type="button" className="tp-icon-button" onClick={toggleTheme} aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"}>{theme==="dark"?<Sun size={19}/>:<Moon size={19}/>}</button>
      <a href="/#contact" onClick={close} className="tp-button tp-button-primary tp-nav-cta">Contact us <ArrowRight size={16}/></a>
      <button ref={mobileButton} type="button" aria-expanded={mobile} aria-controls="tp-mobile-menu" aria-label={mobile?"Close navigation":"Open navigation"} onClick={()=>{setMobile(!mobile);setOpen(null)}} className="tp-icon-button tp-mobile-toggle">{mobile?<X size={25}/>:<Menu size={25}/>}</button>
    </div>
  </div>
  {open!==null&&<nav id="tp-desktop-menu" className="tp-mega-menu" aria-label={groups[open].label+" links"}><div className="container mx-auto px-6 md:px-12 tp-mega-grid"><div><p className="tp-kicker">Explore TracePoint</p><h2>{groups[open].label}</h2><p>{groups[open].intro}</p><a href={groups[open].href} onClick={close} className="tp-text-link">Explore overview <ArrowRight size={17}/></a></div><div className="tp-mega-links">{groups[open].links.map(([t,h])=><a href={h} key={h} onClick={close}>{t}<ArrowRight size={16}/></a>)}</div></div></nav>}
  {mobile&&<nav id="tp-mobile-menu" className="tp-mobile-menu" aria-label="Mobile navigation">{groups.map(g=><details key={g.label}><summary>{g.label}<ChevronDown size={17}/></summary><div><a href={g.href} onClick={close}>Overview</a>{g.links.map(([t,h])=><a key={h} href={h} onClick={close}>{t}</a>)}</div></details>)}<a href="/services" onClick={close}>All services</a><a href="/#contact" onClick={close} className="tp-button tp-button-primary">Contact us <ArrowRight size={17}/></a></nav>}
 </header>;
}
