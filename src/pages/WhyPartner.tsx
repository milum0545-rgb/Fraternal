'use client';

import { useState } from "react";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/shared/HeroSection";
import TradeOffVisual from "@/components/assets/TradeOffVisual";
import { XCircle, AlertTriangle, CheckCircle, Zap, Target, Users, Database, Settings, ShieldOff, Wrench, ChevronDown } from "lucide-react";

const buyItems = [
  "Configuration limits",
  "Integration gaps",
  "Vendor lock-in",
];

const buildItems = [
  "18-month runways before value",
  "Skill gaps across data, integration and AI",
  "High opportunity cost",
  "Ongoing maintenance burden",
];

const partnerItems = [
  "Speed to value",
  "Right-sized investment",
  "Deep technical expertise",
  "Smart, pragmatic architecture",
  "Focus on core priorities",
];

const differentiators = [
  { icon: Zap, title: "Start small, scale smart", description: "Modular solutions, derisked investment, no vendor lock-in." },
  { icon: Target, title: "Process-first, always", description: "Operations anchor everything. We fit technology to your workflows, not the reverse." },
  { icon: Users, title: "Cross-functional agility", description: "Right skills from day one. Process designers, architects, engineers and analysts." },
  { icon: Database, title: "Deep data and integration expertise", description: "Real interoperability. We turn messy operational data into intelligent decisions." },
  { icon: Settings, title: "Technology pragmatists", description: "Cloud-native when it makes sense. Open source when it is the right tool. Off-the-shelf when sufficient." },
  { icon: ShieldOff, title: "No moonshot hype", description: "Grounded outcomes over buzzwords. Automation that works on Monday morning." },
  { icon: Wrench, title: "We support what we build", description: "Long-term partnership and managed services. Continuous improvement." },
];

const WhyPartner = () => {

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <Layout>
      <HeroSection
        title={<span className="glow-text">Buy, Build, or Partner?</span>}
        subtitle="Let us be honest about each option and why partnership with specialists often delivers better outcomes than either alternative."
      />

      {/* The Real Trade-offs */}
      <section className="page-section">
        <div className="section-container">
          <h2 className="page-section-title text-center mb-6">
            The Real <span className="glow-text">Trade-offs</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Buy */}
            <div className="expertise-card animate-fade-in-up">
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-5">
                <XCircle className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Why Not Buy Off-the-Shelf?</h3>
              <ul className="space-y-2 mb-6">
                {buyItems.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>{item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground border-t border-border pt-4">
                <span className="font-semibold text-foreground">Verdict:</span> Generic tools introduce long-term constraints that limit flexibility and adaptability.
              </p>
            </div>

            {/* Build */}
            <div className="expertise-card animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-5">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Why Not Build In-House?</h3>
              <ul className="space-y-2 mb-6">
                {buildItems.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>{item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground border-t border-border pt-4">
                <span className="font-semibold text-foreground">Verdict:</span> Internal builds are slow, expensive and distract teams from core priorities.
              </p>
            </div>

            {/* Partner */}
            <div className="expertise-card border-primary/30 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                <CheckCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Why Partner with Specialists?</h3>
              <ul className="space-y-2 mb-6">
                {partnerItems.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>{item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground border-t border-border pt-4">
                <span className="font-semibold text-foreground">Verdict:</span> Specialists deliver impact faster — without long-term lock-in or wasted effort.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="section-container">
          <h2 className="page-section-title text-center mb-4">
            How We <span className="glow-text">Work Differently</span>
          </h2>
          <p className="page-section-subtitle text-center mb-12">
            A practical, modernisation-first approach designed for speed, clarity and long-term flexibility.
          </p>

          <div className="space-y-4">
            {differentiators.map((item, index) => {
              const Icon = item.icon;
              const isOpen = openIndex === index;

              return (
                <div
                  key={item.title}
                  className={`
                    relative rounded-2xl border overflow-hidden transition-all duration-300
                    ${isOpen ? "border-primary shadow-md bg-primary/5" : "border-border bg-white hover:shadow-sm"}
                  `}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${isOpen ? "bg-primary" : "bg-transparent"}`} />

                  <div className="relative">
                    <button
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-5 flex-1">
                        <div
                          className={`
                            h-12 w-12 rounded-xl flex items-center justify-center transition-all duration-300 flex-shrink-0
                            ${isOpen ? "bg-primary text-white scale-105" : "bg-muted text-muted-foreground"}
                          `}
                        >
                          <Icon size={22} />
                        </div>

                        <h3 className="text-xl font-semibold">{item.title}</h3>
                      </div>

                      <ChevronDown
                        size={22}
                        className={`transition-transform duration-300 flex-shrink-0 ${isOpen ? "rotate-180 text-primary" : "text-muted-foreground"}`}
                      />
                    </button>

                    <div
                      className={`
                        grid transition-all duration-500 ease-in-out
                        ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
                      `}
                    >
                      <div className="overflow-hidden">
                        <div className="px-8 pb-6">
                          <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>






    </Layout>
  );
};

export default WhyPartner;
