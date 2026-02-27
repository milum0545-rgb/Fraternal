"use client";

import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/shared/HeroSection";
import { Compass, PenTool, Workflow, BarChart3, BrainCircuit, Settings, ChevronDown } from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Compass,
    title: "Strategy, Architecture & Advisory",
    subtitle: "Define opportunity, plan roadmap, set direction",
    description: "We help you define the opportunity, plan the roadmap, set technology direction and establish governance and guardrails for sustainable automation.",
    phase: "Strategy",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: PenTool,
    title: "Process & Experience Design",
    subtitle: "Map value, redesign workflows, elevate experiences",
    description: "We map where the value is, surface inefficiency and ineffectiveness, redesign workflows and elevate the human-in-the-loop experience.",
    phase: "Strategy",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: Workflow,
    title: "Intelligent Process Automation",
    subtitle: "Workflow orchestration, system integration, data pipelines",
    description: "We build workflow orchestration, system integration, data pipelines and task automation that drives measurable outcomes.",
    phase: "Build",
    color: "bg-purple-100 text-purple-700",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics & Data Science",
    subtitle: "Forecasting, risk modelling, dashboards, operational and business intelligence",
    description: "We deliver smart forecasting, performance reporting, risk modelling and intelligence dashboards across your operations — from supply chain demand planning and sales pipeline analytics to workforce planning, customer churn modelling, marketing attribution and operational telemetry.",
    phase: "Build",
    color: "bg-purple-100 text-purple-700",
  },
  {
    icon: BrainCircuit,
    title: "AI & Agentic Systems",
    subtitle: "Generative AI, copilots, semantic search, autonomous systems",
    description: "We create business copilots, semantic search, autonomous agents, automated document processing and AI-enabled vision and language processing.",
    phase: "Build",
    color: "bg-purple-100 text-purple-700",
  },
  {
    icon: Settings,
    title: "Managed Services & Continuous Optimisation",
    subtitle: "We support what we build",
    description: "Ongoing tuning, monitoring and enhancement to maximise impact and adoption. We stay with you for the long term.",
    phase: "Scale",
    color: "bg-green-100 text-green-700",
  },
];

const Services = () => {
  const [activeService, setActiveService] = useState<number | null>(0);

  return (
    <Layout>
      <HeroSection
        title={<span className="glow-text">End-to-End Automation & Intelligence</span>}
        subtitle="From strategy through implementation to ongoing support. Complete capability across the full operations value chain."
      />

      <section className="page-section relative overflow-hidden">
        {/* optional background shapes */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -z-10 w-[1000px] h-[600px] bg-gradient-to-tr from-primary/10 to-purple-50 rounded-full blur-3xl" />

        <div className="section-container relative z-10">

          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="page-section-title text-4xl font-bold">
              Service <span className="glow-text">Portfolio</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-3xl mx-auto">
              Our services span the full lifecycle, from identifying the right opportunities through to building, scaling and managing automation across every level of the Automation Ladder.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="space-y-4">
            {services.map((item, index) => {
              const Icon = item.icon;
              const isOpen = activeService === index;

              return (
                <div
                  key={index}
                  className={`
                    relative rounded-2xl border overflow-hidden transition-all duration-300
                    ${isOpen ? "border-primary shadow-md bg-primary/5" : "border-border bg-white hover:shadow-sm"}
                  `}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${isOpen ? "bg-primary" : "bg-transparent"}`} />

                  <div className="relative">
                    <button
                      onClick={() => setActiveService(activeService === index ? null : index)}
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

                        <div className="flex-1">
                          <h3 className="text-xl font-semibold">{item.title}</h3>
                          <p className="text-sm text-primary/80">{item.subtitle}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 flex-shrink-0">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.color}`}>
                          {item.phase}
                        </span>
                        <ChevronDown
                          size={22}
                          className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : "text-muted-foreground"}`}
                        />
                      </div>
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

export default Services;
