import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { ServiceData } from "@/data/servicesData";
interface Props { service: ServiceData | null; onClose: () => void; }
export default function ServiceStoryModal({service,onClose}:Props) {
  const previousFocus = useRef<HTMLElement | null>(null);
  return <Dialog open={!!service} onOpenChange={open=>{if(!open)onClose();}}>
    {service && <DialogContent className="w-[calc(100%-2rem)] max-w-2xl max-h-[85dvh] overflow-y-auto rounded-xl p-5 sm:p-8" onOpenAutoFocus={()=>{previousFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;}} onCloseAutoFocus={event=>{event.preventDefault();previousFocus.current?.focus();}}>
      <div className="pr-8">
        <p className="text-xs uppercase tracking-widest text-primary mb-2">{service.category}</p>
        <DialogTitle className="text-2xl font-serif">{service.title}</DialogTitle>
        <DialogDescription className="mt-3">{service.desc}</DialogDescription>
      </div>
      <div className="space-y-5">
        <div><h3 className="text-sm font-semibold text-primary mb-2">When this helps</h3><p className="text-sm leading-relaxed text-foreground/85">{service.situation}</p></div>
        <div><h3 className="text-sm font-semibold text-primary mb-3">Our approach</h3>
          <div className="space-y-4">{service.steps.map(step=><div key={step.label} className="flex gap-3"><span className="text-primary shrink-0">{step.icon}</span><div><h4 className="font-semibold text-sm">{step.label}</h4><p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p></div></div>)}</div>
        </div>
        <div className="p-4 border border-primary/20 rounded-lg bg-primary/5"><h3 className="font-semibold text-sm mb-2">Typical deliverable</h3><p className="text-sm text-muted-foreground">{service.outcome}</p></div>
        <p className="text-xs text-muted-foreground">Scope, availability and fees are agreed before work starts. Results, identification, recovery and legal admissibility are not guaranteed.</p>
        <a href={"/?service="+encodeURIComponent(service.id)+"#contact"} className="flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-lg px-4 py-3 font-semibold">Request consultation <ArrowRight size={16}/></a>
      </div>
    </DialogContent>}
  </Dialog>;
}
