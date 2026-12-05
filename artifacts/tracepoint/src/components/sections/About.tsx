import React from "react";
import { motion } from "framer-motion";
export default function About() {
  const principles = [
    { role: "Lawful scope", background: "We assess authorization and feasibility before accepting an engagement. We do not access private accounts, records or devices without appropriate permission." },
    { role: "Evidence-led analysis", background: "We distinguish verified observations, analytical conclusions and unresolved questions. Findings are documented with source references and limitations." },
    { role: "Confidential handling", background: "We request only information needed for an agreed purpose and agree a suitable evidence-handling process before collecting sensitive material." },
  ];
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16">
        <div className="space-y-6">
          <p className="text-sm font-medium text-primary uppercase tracking-widest">About TracePoint</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Technology-led intelligence. Clear, actionable findings.</h2>
          <div className="w-16 h-0.5 bg-primary" />
          <p className="text-muted-foreground leading-relaxed">TracePoint Intelligence is a newly established, founder-led initiative based in Hyderabad, focused on cybersecurity, digital evidence analysis and corporate risk research.</p>
          <p className="text-muted-foreground leading-relaxed">Our aim is to make professional intelligence services accessible to Indian businesses, individuals and legal professionals through defined engagements, transparent reporting and realistic expectations.</p>
          <a href="/#contact" className="inline-flex text-primary font-semibold hover:underline">Discuss your requirements →</a>
        </div>
        <div className="space-y-6">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Our working principles</h3>
          {principles.map((item,i) => (
            <motion.div key={item.role} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.08}} className="border-l-2 border-primary/50 pl-6 py-2">
              <h4 className="font-semibold text-foreground mb-2">{item.role}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.background}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
