import React from "react";
import { motion } from "framer-motion";

export default function CaseStudies() {
  const cases = [
    { cat: "Cyber Fraud", title: "Suspicious investment platform", desc: "A customer wants to assess a trading platform before depositing funds. Public domain records, regulatory information and visible scam indicators are reviewed.", outcome: "Risk indicators, source references and practical next steps." },
    { cat: "Corporate Intelligence", title: "New vendor verification", desc: "A business needs an independent review of a prospective vendor using accessible corporate records, business websites and documented public information.", outcome: "A source-backed vendor risk report with verification gaps." },
    { cat: "Email Security", title: "Suspected invoice impersonation", desc: "A finance team receives a suspicious payment instruction. Authorized email headers, sender domains and available logs are examined.", outcome: "An evidence summary and recommended containment actions." },
    { cat: "Digital Risk", title: "Brand impersonation", desc: "A business discovers a website that appears to copy its brand. Public infrastructure and content indicators are reviewed and documented.", outcome: "An evidence package to support platform or registrar reporting." },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Illustrative Scenarios</h2>
            <p className="text-muted-foreground">
              These hypothetical examples demonstrate the types of work we can scope. They are not completed client engagements or promises of results.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-lg overflow-hidden"
            >
              <div className="p-8">
                <div className="text-xs font-mono font-semibold text-primary uppercase tracking-wider mb-3">
                  {c.cat}
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-4">
                  {c.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {c.desc}
                </p>
                <div className="p-4 bg-secondary rounded flex items-start gap-3 border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <p className="text-sm font-medium text-foreground">
                    <span className="text-muted-foreground font-normal">Typical deliverable: </span>
                    {c.outcome}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
