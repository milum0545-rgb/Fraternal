import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/shared/HeroSection";
import TripleIFlowVisual from "@/components/assets/TripleIFlowVisual";
import EngagementPhasesVisual from "@/components/assets/EngagementPhasesVisual";
import HowWeWorkImage from "@/components/assets/OurMethodology.png";
import DonutImage from "@/components/assets/TripleI.png";
import { Target, Users, Settings, ShieldCheck, Search, Lightbulb, Rocket, CheckCircle, ArrowRight, PenTool, Layers, Zap, BarChart, ChevronDown } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
const workingBackwards = [
  { num: "1", title: "Start with outcomes", description: "Align on the outcomes that matter — safety, cost, throughput, experience or compliance." },
  { num: "2", title: "Understand people & process", description: "Map how work really happens, not how it is documented. Identify friction, risk and adoption constraints." },
  { num: "3", title: "Fit systems & data", description: "Assess data quality, integrations, dependencies and technical constraints before design decisions are made." },
  { num: "4", title: "Deliver iteratively", description: "Ship value early. Prove impact. Then scale capability with confidence." },
];

const tripleI = [
  { title: "Ideate", description: "Opportunity scanning, workflow modelling, concept validation and backlog definition." },
  { title: "Incubate", description: "Architecture design, platform mobilisation, prototyping and feasibility testing." },
  { title: "Industrialise", description: "Production-grade build, security hardening, performance tuning and operational readiness." },
];

const engineeringPrinciples = [
  { icon: Target, title: "Process-Centric Solutions", description: "Our solutions are centred on your processes and operations. Our analysts, UX designers and engineers work closely with your team, ensuring practical outcomes led by customer experience and feedback." },
  { icon: Layers, title: "Modular Architecture", description: "We build solutions as small, loosely coupled components. This modular approach improves the reliability of solutions and makes them easier to change, scale, swap, extend and integrate with your existing systems." },
  { icon: Settings, title: "Technology Pragmatism", description: "We select technology that is right for the use case and design for security, reliability, performance and cost-effectiveness. Observing best practices and standards to future-proof your investment is a non-negotiable." },
  { icon: ShieldCheck, title: "Security & Ethics First", description: "We embed principles of data privacy, responsible AI and ethics from the start. We build solutions with a focus on data sovereignty, ensuring your data remains secure and compliant with local regulations." },
];

const phases = [
  {
    num: "1",
    title: "Discovery & Opportunity Scan",
    description: `Whether you are exploring where automation could add value or you already have a specific challenge in mind, this is where we start.

Track A — Opportunity Scan
We assess your operations, define the value levers, identify automation candidates and evaluate feasibility and ROI. You walk away with concrete, prioritised opportunities to evaluate.

Track B — Solution Deep-Dive
You already know the problem. We dive deep to understand solution options, technical feasibility, indicative timing and costs, and where appropriate, develop working proof-of-concept demonstrations to validate the approach.`,
    highlight: "Identify high-value opportunities and validate approaches",
    outcomes: [
      "Top automation opportunities identified and prioritised",
      "Projected impact and ROI analysis",
      "Feasibility assessment for each opportunity",
      "Solution options and proof-of-concept validation (Track B)",
      "Recommended next steps and timeline",
    ],
  },
  {
    num: "2",
    title: "Process & Experience Design",
    description: `We map your workflows, user experience, data flows and business rules. Everything is aligned to measurable outcomes. This phase is iterative — we prototype, test and refine designs with your team before committing to build.

Track A — Workflow Mapping
We document how work flows through your systems and teams, identify bottlenecks and redundancies, and establish clear process baselines.

Track B — Experience & Data Design
We analyze user interactions, touchpoints and data flows to design seamless, effective experiences and ensure data consistency across systems.`,
    highlight: "Align on exactly what needs to be built and why",
    outcomes: [
      "Detailed process maps and workflow diagrams",
      "Experience design documentation",
      "Data flow and integration requirements",
    ],
  },
  {
    num: "3",
    title: "Solution Architecture & Blueprinting",
    description: `We develop the platform, integration, intelligence and automation architecture that will scale with you. Architecture decisions are validated through prototyping and feasibility testing before we commit to full build.

Track A — Platform & Integration Design
We define the system architecture, integration points, and data pipelines to ensure scalable and maintainable solutions.

Track B — Prototyping & Validation
We validate architecture choices through prototypes, technical feasibility tests, and proof-of-concept exercises to mitigate risks before full implementation.`,
    highlight: "Future-proof architecture aligned with your growth plans",
    outcomes: [
      "Technology stack and platform selection",
      "Integration architecture design",
      "Data architecture and pipelines",
      "Automation workflow design",
      "Security and governance framework",
      "Scaling roadmap",
    ],
  },
  {
    num: "4",
    title: "Rapid Implementation",
    description: `We deliver working automation in weeks, not years. We iterate through small, scoped releases that prove value fast. Each release is tested, refined and validated with your team before scaling.

Track A — Incremental Delivery
We implement small, high-value automation increments, ensuring measurable outcomes and quick wins.

Track B — Continuous Feedback & Refinement
Each release is tested with users and stakeholders. Feedback is captured to refine and optimize automation before scaling further.`,
    highlight: "See working solutions and measurable results early",
    outcomes: [
      "Working automation deployments",
      "Iterative releases proving value",
      "User adoption support and training",
      "Performance monitoring and adjustments",
      "Documentation and handover materials",
    ],
  },
  {
    num: "5",
    title: "Continuous Optimisation & Managed Service",
    description: `We maintain, monitor, tune and extend the capability over time. We stay with you.

Track A — Performance Monitoring
We continuously track automation performance, detect issues early, and measure outcomes.

Track B — Capability Extension
We incrementally enhance the automation, add new features, and scale the solution as your business evolves.`,
    highlight: "Long-term partnership ensuring sustained value",
    outcomes: [
      "24/7 monitoring and support",
      "Continuous performance tuning",
      "User adoption and change management",
      "Enhancement roadmap and prioritisation",
      "Scaling and capability expansion",
    ],
  },
];


const engagementPrinciples = [
  { title: "Start Focused", description: "Clear, scoped phase-by-phase work. No ambiguous mega-projects." },
  { title: "Prove Value", description: "Measurable outcomes at each stage. See results before scaling." },
  { title: "Scale Judiciously", description: "Expand only where proven. Modular architecture supports growth without rework." },
  { title: "Iterate and Adapt", description: "Regular demos, feedback loops and tight design-build-test cycles. We move fast without cutting corners." },
  { title: "Measure Success", description: "KPIs and metrics defined upfront. Success is clear and quantified." },
  { title: "Stay Collaborative", description: "You are not handed off to implementation. We stay embedded throughout." },
];

const HowWeEngage = () => {
  const [activeWorkingBackwards, setActiveWorkingBackwards] = useState<number | null>(0);
  const [activeEngineeringPrinciples, setActiveEngineeringPrinciples] = useState<number | null>(0);
  const [activePhase, setActivePhase] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  useEffect(() => {
    // Scroll to the active phase
    if (trackRef.current) {
      const width = trackRef.current.scrollWidth / phases.length;
      trackRef.current.scrollLeft = activePhase * width;
    }
  }, [activePhase]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const currentX = e.touches[0].clientX;
    touchDeltaX.current = currentX - touchStartX.current;
  };

  const onTouchEnd = () => {
    if (touchStartX.current == null) return;
    const threshold = 40; // px
    const delta = touchDeltaX.current;
    touchStartX.current = null;
    touchDeltaX.current = 0;
    if (Math.abs(delta) > threshold) {
      if (delta < 0) {
        setActivePhase((s) => Math.min(s + 1, phases.length - 1));
      } else {
        setActivePhase((s) => Math.max(s - 1, 0));
      }
    }
  };

  return (
    <Layout>
      <HeroSection
        title={<span className="glow-text">How We Engage With You</span>}
        subtitle="A structured yet agile engagement model. Start focused. Prove value. Scale judiciously. No big bang implementations. No massive upfront risk."
      />

      {/* Our Methodology */}
      <section className="page-section">
        <div className="section-container ">
          <h2 className="page-section-title text-center mb-6">Our <span className="glow-text">Methodology</span></h2>
<div className="grid lg:grid-cols-2 gap-12 items-center p-6 rounded-lg border border-border bg-white">

            <div>
              <p className="page-section-text leading-relaxed text-muted-foreground">
                We take a process-led, experience-centric approach that is grounded in your business' operational realities and constraints. Automation is not about digitising broken workflows. It requires a deep understanding of operations, objectives, constraints, people, systems and data. Only then do we apply technology — deliberately and selectively — to remove bottlenecks and elevate outcomes.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src={HowWeWorkImage} 
                alt="How We Work"
                className="w-full max-w-sm rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Working Backwards */}
      <section className="page-section">
        <div className="section-container">
          <h2 className="page-section-title text-center mb-3">Working <span className="glow-text">Backwards</span></h2>
          <p className="page-section-subtitle text-center mb-12">A practical method for engineering automation that sticks</p>

          <div className="space-y-4">
            {workingBackwards.map((item, index) => {
              const isOpen = activeWorkingBackwards === index;

              return (
                <div
                  key={item.num}
                  className={`
                    relative rounded-2xl border overflow-hidden transition-all duration-300
                    ${isOpen ? "border-primary shadow-md bg-primary/5" : "border-border bg-white hover:shadow-sm"}
                  `}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${isOpen ? "bg-primary" : "bg-transparent"}`} />

                  <div className="relative">
                    <button
                      onClick={() => setActiveWorkingBackwards(activeWorkingBackwards === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-5">
                        <div
                          className={`
                            h-12 w-12 rounded-full flex items-center justify-center transition-all duration-300 font-heading font-bold text-lg
                            ${isOpen ? "bg-primary text-white scale-105" : "bg-primary/10 text-primary border border-primary/30"}
                          `}
                        >
                          {item.num}
                        </div>

                        <h3 className="text-xl font-semibold">{item.title}</h3>
                      </div>

                      <ChevronDown
                        size={22}
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : "text-muted-foreground"}`}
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

      {/* Ideate → Incubate → Industrialise */}
  <section className="page-section">
  <div className="section-container max-w-6xl mx-auto">
    <h2 className="section-title text-center mb-3">
      Ideate Incubate Industrialise
    </h2>
    <p className="section-subtitle text-center mb-12">
      Our delivery model de-risks investment and accelerates time-to-value.
    </p>

    <div className="relative flex flex-col md:flex-row items-center justify-center gap-4">
      {/* LEFT - Ideate */}
      <div className="flex-1 text-center md:text-right">
        <h3 className="text-lg font-semibold mb-2">1. Ideate</h3>
        <p className="text-muted-foreground leading-relaxed">
          Perform opportunity scans, model processes and user journeys, develop and evaluate solution concepts, refine features and groom backlogs.
        </p>
      </div>

      {/* CENTER - Circular Diagram */}
      <div className="relative flex justify-center items-center w-[260px] h-[260px]">
        <img
          src={DonutImage} 
          alt="Ideate Incubate Industrialise Diagram"
          className="w-[150%] h-full object-contain"
        />
      </div>

      {/* RIGHT - Incubate & Industrialise */}
      <div className="flex-1 text-center md:text-left space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">2. Incubate</h3>
          <p className="text-muted-foreground leading-relaxed">
            Design solution architectures, mobilise technology platforms, build and refine working prototypes, test VDF (viability, desirability, feasibility) and plan implementation.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">3. Industrialise</h3>
          <p className="text-muted-foreground leading-relaxed">
            Design, build, test and release production-grade solutions including operations, cybersecurity, performance and reliability concerns.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>




      {/* Engineering Phases */}
   <section className="page-section">
  <div className="section-container">
    <h2 className="section-title text-center mb-4">
      Our Engagement <span className="glow-text">Model</span>
    </h2>

    <p className="section-subtitle text-left mb-12">
      Our engagement follows a clear progression through five phases, underpinned by our Ideate → Incubate → Industrialise delivery rhythm. 
      This is not a waterfall process. Within and across phases, we work iteratively — designing, prototyping, testing and refining in tight cycles 
      to prove value early and adapt as we learn.
    </p>

    {/* Horizontal Scrollable Phases */}
    <div className="relative w-full">
      {/* Phase Indicators - At Top */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {phases.map((phase, idx) => (
          <button
            key={idx}
            aria-label={`Go to phase ${idx + 1}`}
            onClick={() => setActivePhase(idx)}
            className={`px-4 py-2 rounded-full transition-all duration-300 text-sm font-medium ${
              activePhase === idx
                ? "bg-primary text-white shadow-md"
                : "bg-primary/10 text-primary hover:bg-primary/20"
            }`}
          >
            Phase {phase.num}
          </button>
        ))}
      </div>

      {/* Scroll Container */}
      <div
        ref={trackRef}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-6 pb-4"
        style={{
          scrollBehavior: "smooth",
          WebkitOverflowScrolling: "touch",
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {phases.map((phase, idx) => (
          <div
            key={phase.num}
            className="flex-shrink-0 w-full snap-center px-0"
            style={{ minWidth: "100%" }}
          >
            {/* Phase Content - Left Detail, Right Outcomes Card */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-fade-in-up">
              
              {/* LEFT SIDE - Phase Details */}
              <div className="space-y-6">
                {/* Phase Badge & Title - Side by Side */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 border-2 border-primary flex-shrink-0">
                    <span className="text-lg font-heading font-bold text-primary">{phase.num}</span>
                  </div>
                  <h3 className="text-xl lg:text-2xl font-heading font-bold text-primary">
                    {phase.title}
                  </h3>
                </div>

                {/* Highlight */}
                <div className="bg-primary/5 border-l-4 border-primary pl-4 py-3">
                  <p className="text-sm lg:text-base font-semibold text-primary">
                    {phase.highlight}
                  </p>
                </div>

                {/* Description with Tracks */}
                <div className="space-y-3 text-sm lg:text-base text-muted-foreground leading-relaxed">
                  {phase.description.split("\n").map((line, idx) => {
                    if (line.startsWith("Track")) {
                      return (
                        <p key={idx} className="font-semibold text-primary mt-4 pt-2">
                          {line}
                        </p>
                      );
                    } else if (line.trim() === "") {
                      return null;
                    } else {
                      return <p key={idx}>{line}</p>;
                    }
                  })}
                </div>
              </div>

              {/* RIGHT SIDE - Outcomes Card */}
              <div className="h-full">
                <div className="rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300 sticky top-20">
                  <h4 className="text-lg lg:text-xl font-heading font-bold text-primary mb-5 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-primary" />
                    Outcomes
                  </h4>
                  <ul className="space-y-3">
                    {phase.outcomes.map((outcome, outIdx) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-3 animate-fade-in-up"
                        style={{ animationDelay: `${outIdx * 0.05}s` }}
                      >
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
                          {outcome}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows - Positioned on Sides */}
      <button
        aria-label="Previous phase"
        onClick={() => setActivePhase((s) => (s - 1 + phases.length) % phases.length)}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-12 h-12 rounded-full bg-primary/10 hover:bg-primary hover:text-white text-primary transition-all duration-300 flex items-center justify-center border border-primary/20 hover:border-primary font-bold text-xl z-10"
      >
        ‹
      </button>

      <button
        aria-label="Next phase"
        onClick={() => setActivePhase((s) => (s + 1) % phases.length)}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-12 h-12 rounded-full bg-primary/10 hover:bg-primary hover:text-white text-primary transition-all duration-300 flex items-center justify-center border border-primary/20 hover:border-primary font-bold text-xl z-10"
      >
        ›
      </button>
    </div>
  </div>
</section>





      {/* Engagement Principles */}
      <section className="page-section">
  <div className="section-container">
    <h2 className="page-section-title text-center mb-8">
      Our Engagement <span className="glow-text">Principles</span>
    </h2>

    <div className="flex flex-wrap justify-center gap-6">
      {engagementPrinciples.map((item, i) => (
        <div
          key={item.title}
          className="flex flex-col items-center gap-2 animate-fade-in-up max-w-xs text-center"
          style={{ animationDelay: `${i * 0.08}s` }}
        >
          {/* Icon */}
          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />

          {/* Text */}
          <h3 className="text-sm font-semibold">{item.title}</h3>
          <p className="text-sm text-muted-foreground">{item.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>




    </Layout>
  );
};

export default HowWeEngage;
