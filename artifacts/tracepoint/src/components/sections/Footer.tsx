import React from "react";
import { Shield, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="tp-footer dark bg-background border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="text-2xl font-serif font-bold tracking-wider text-foreground">
              Trace<span className="text-primary">Point</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Independent cybersecurity, digital investigations and corporate intelligence for individuals and organizations in India.
            </p>
            <div className="flex items-center gap-3 pt-2 text-muted-foreground">
              <Shield size={18} className="text-primary" />
              <span className="text-sm font-medium">Evidence-led and scope-based</span>
            </div>
          </div>

          {/* Services Col */}
          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-foreground tracking-wide uppercase text-sm">Services</h4>
            <ul className="space-y-2">
              <li><a href="/services" className="text-muted-foreground hover:text-primary text-sm transition-colors">Corporate Intelligence</a></li>
              <li><a href="/cybersecurity" className="text-muted-foreground hover:text-primary text-sm transition-colors">VAPT &amp; Corporate Cybersecurity</a></li>
              <li><a href="/services" className="text-muted-foreground hover:text-primary text-sm transition-colors">Due Diligence</a></li>
              <li><a href="/services" className="text-muted-foreground hover:text-primary text-sm transition-colors">Cyber Forensics</a></li>
              <li><a href="/services" className="text-muted-foreground hover:text-primary text-sm transition-colors">Authorized verification</a></li>
              <li><a href="/services" className="text-muted-foreground hover:text-primary text-sm transition-colors">Business verification</a></li>
            </ul>
          </div>

          {/* Industries Col */}
          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-foreground tracking-wide uppercase text-sm">Industries</h4>
            <ul className="space-y-2">
              <li><a href="/industries" className="text-muted-foreground hover:text-primary text-sm transition-colors">Legal Firms</a></li>
              <li><a href="/industries" className="text-muted-foreground hover:text-primary text-sm transition-colors">Financial Services</a></li>
              <li><a href="/industries" className="text-muted-foreground hover:text-primary text-sm transition-colors">Insurance</a></li>
              <li><a href="/industries" className="text-muted-foreground hover:text-primary text-sm transition-colors">Technology</a></li>
              <li><a href="/industries" className="text-muted-foreground hover:text-primary text-sm transition-colors">Healthcare</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-foreground tracking-wide uppercase text-sm">Contact Center</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>Hyderabad, Telangana, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="/#contact" className="hover:text-primary">Request a consultation</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} TracePoint Intelligence. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/50 italic text-center md:text-left">
            "Engagements subject to authorization, scope and applicable law."
          </p>
          <div className="flex flex-wrap gap-4"><a href="/process" className="text-xs text-muted-foreground hover:text-primary">Our process</a><a href="/privacy" className="text-xs text-muted-foreground hover:text-primary">Privacy notice</a></div>
        </div>
      </div>
    </footer>
  );
}
