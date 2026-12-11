import { lazy, Suspense, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { MotionConfig } from "framer-motion";
import Layout from "./components/Layout";
import Home from "./pages/Home";
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const CybersecurityPage = lazy(() => import("./pages/CybersecurityPage"));
const CaseStudiesPage = lazy(() => import("./pages/CaseStudiesPage"));
const IndustriesPage = lazy(() => import("./pages/IndustriesPage"));
const ProcessPage = lazy(() => import("./pages/ProcessPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const NotFound = lazy(() => import("./pages/not-found"));
const titles: Record<string,string> = {"/":"Cybersecurity, Investigations & Corporate Intelligence India","/services":"Investigation & Intelligence Services","/cybersecurity":"VAPT & Corporate Cybersecurity Services India","/case-studies":"Illustrative Investigation Scenarios","/industries":"Industries","/process":"Investigation Process","/privacy":"Enquiry Privacy Notice"};
function RouteEffects() {
  const [location] = useLocation();
  useEffect(() => {
    document.title = (titles[location] ?? "Page not found") + " | TracePoint Intelligence";
    let frame = 0;
    let observer: MutationObserver | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const hash = window.location.hash;
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    else {
      const scrollToTarget = () => {
        const target = document.getElementById(hash.slice(1));
        if (!target) return false;
        target.scrollIntoView({ behavior: "instant" });
        return true;
      };
      frame = requestAnimationFrame(() => {
        if (!scrollToTarget()) {
          observer = new MutationObserver(() => { if (scrollToTarget()) observer?.disconnect(); });
          observer.observe(document.body, {childList:true,subtree:true});
          timeout = setTimeout(() => observer?.disconnect(), 3000);
        }
      });
    }
    return () => { cancelAnimationFrame(frame); observer?.disconnect(); if(timeout) clearTimeout(timeout); };
  },[location]);
  return null;
}
export default function App() {
  return <MotionConfig reducedMotion="user"><Layout><RouteEffects />
    <Suspense fallback={<div role="status" className="min-h-[45vh] grid place-items-center pt-24 text-muted-foreground">Loading page…</div>}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/cybersecurity" component={CybersecurityPage} />
        <Route path="/case-studies" component={CaseStudiesPage} />
        <Route path="/industries" component={IndustriesPage} />
        <Route path="/process" component={ProcessPage} />
        <Route path="/privacy" component={PrivacyPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  </Layout></MotionConfig>;
}
