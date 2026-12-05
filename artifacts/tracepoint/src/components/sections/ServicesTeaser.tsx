import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Building2, ShieldCheck, Wallet, Search, ArrowRight } from "lucide-react";

const highlights = [
  {
    icon: <Building2 size={22} />,
    title: "BusinessVerify",
    desc: "Source-backed company and vendor verification for informed business decisions.",
    href: "/services?service=businessverify",
  },
  {
    icon: <Search size={22} />,
    title: "ScamCheck",
    desc: "Analyst-reviewed risk assessment of suspicious websites, investment platforms and job offers.",
    href: "/services?service=scamcheck",
  },
  {
    icon: <Wallet size={22} />,
    title: "Cyber Fraud Assistance",
    desc: "Evidence organization, incident timelines and guidance for official reporting. No recovery guarantees.",
    href: "/services?service=fraud",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "TracePoint Watch",
    desc: "Discuss scoped brand impersonation, domain exposure and external digital risk monitoring.",
    href: "/services?service=watch",
  },
];

export default function ServicesTeaser() {
  return (
    <section id="services" className="py-20 bg-secondary border-y border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
              Intelligence services for your next decision
            </h2>
            <p className="text-muted-foreground">
              Choose a service to discuss a clear scope, timeline and fee before work begins.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors shrink-0"
          >
            See all services <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <Link
                href={item.href}
                className="block h-full bg-card border border-border rounded-lg p-6 hover:border-foreground/20 transition-colors group"
              >
                <div className="w-10 h-10 rounded bg-background text-muted-foreground group-hover:text-foreground flex items-center justify-center mb-5 transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
