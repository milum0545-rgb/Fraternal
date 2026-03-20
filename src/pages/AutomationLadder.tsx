import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/shared/HeroSection";
import AutomationLadderVisual from "@/components/assets/AutomationLadderVisual";
import NotAllAutomationImage from "@/components/assets/NotAllAutomation.png";
import RuleBasedImage from "@/components/assets/RuleBased.png";
import DecisonSupportImage from "@/components/assets/DecisonSupport.png";
import GenAIImage from "@/components/assets/GenAI.png";
import AIAutonomousImage from "@/components/assets/AIAutonomous.png";
import { Eye, Zap, Layers, Bot, Cog, Brain, MessageSquare, Target, CheckCircle } from "lucide-react";

const levels = [
  {
    num: "01",
    title: "Insight & Intelligence",
    tagline: "Seeing Ahead",
    description: "Real-time operational intelligence and decision support that augments human understanding with contextual, in-the-moment insight.",
    examples: [
      "Operational dashboards and KPI reporting",
      "IoT analytics",
      "Failure forecasting",
      "Digital twins",
      "Risk scoring",
      "Trend analysis",
    ],
    benefits: "Fast insight, rich context, smarter decisions",
    icon: Eye,
  },
  {
    num: "02",
    title: "Injected Automation",
    tagline: "Removing Bottlenecks",
    description: "Targeted automation of specific manual or repetitive tasks to speed up work and eliminate human error.",
    examples: [
      "Automated work order and defect creation",
      "Semantic search across documents and knowledge bases",
      "Digitisation of paperwork",
      "Copilot interaction with business systems",
      "Generative AI for compliance and operational reports",
    ],
    benefits: "Time savings, accuracy, focus on high-value work",
    icon: Zap,
  },
  {
    num: "03",
    title: "Integrated Automation",
    tagline: "Getting Work Done on Autopilot",
    description: "Orchestration of end-to-end workflows and cross-system processes that reduce latency, eliminate rework and ensure consistent execution.",
    examples: [
      "Digital workflows for dispatch and scheduling",
      "Condition-based and predictive maintenance",
      "Inventory and supply chain optimisation",
      "Automated compliance and safety reporting",
      "Automated shift handover and reporting",
    ],
    benefits: "Reliability, compliance, scale, reduced cost, increased throughput",
    icon: Layers,
  },
  {
    num: "04",
    title: "Agentic Automation",
    tagline: "Reimagining Operations",
    description: "AI-first, autonomous systems that perform complex operational tasks with humans in a supervisory role.",
    examples: [
      "Autonomous inspections and quality assurance",
      "Agentic triage and incident response",
      "Vision and sound-based monitoring",
      "AI copilots for frontline staff",
      "Autonomous customer service",
      "AI-driven sales and marketing outreach",
    ],
    benefits: "Competitive advantage, differentiation, next-level resilience, better safety, better customer outcomes",
    icon: Bot,
  },
];

const technologies = [
  {
    icon: Cog,
    title: "Rule-Based Systems",
    description: "For automating repeatable tasks, processing data and integrating applications (e.g. invoice processing, supplier onboarding, customer data synchronisation).",
    image: RuleBasedImage,
  },
  {
    icon: Target,
    title: "Decision Support Systems",
    description: "To provide intelligent, data-driven insights and recommendations (e.g. credit risk scoring, dynamic pricing, preventative maintenance alerts).",
    image: DecisonSupportImage,
  },
  {
    icon: MessageSquare,
    title: "Generative AI",
    description: "Large language models for semantic search, intelligent chatbots and content generation (e.g. customer service chatbots, internal knowledge base assistants, marketing automation).",
    image: GenAIImage,
  },
  {
    icon: Brain,
    title: "AI Autonomous Systems",
    description: "Goal-oriented AI agents for advanced workflows requiring minimal human intervention (e.g. autonomous inventory management, fraud detection, customer sales outreach).",
    image: AIAutonomousImage,
  },
];

const frameworkPoints = [
  "Start where it makes sense for your organisation and operations",
  "Each level builds on the previous one — no wasted investment",
  "Modular approach lets you prove value before scaling",
  "Flexible progression — move at your own pace",
  "Reduces risk by delivering staged, measurable outcomes",
  "Aligns technology investment with business value",
  "Mechanical sympathy — we fit the right technology to a well understood problem, rather than retrofitting a problem to a preconceived technology choice",
];

const AutomationLadder = () => {
  return (
    <Layout>
      <HeroSection
        title={<span className="glow-text">Automation Maturity Framework</span>}
        subtitle="A pragmatic maturity framework for progressive capability building. Modular, staged approach to automation that lets you start small, prove value and scale judiciously."
      />

{/* Not All Automation Is the Same */}
<section className="page-section">
  <div className="section-container">

    {/* TITLE - Full Width */}
    <div className="text-center lg:text-center mb-8">
      <h2 className="page-section-title">
        Not All Automation Is the <span className="glow-text">Same</span>
      </h2>
    </div>

    {/* BELOW TITLE - 60 / 40 */}
    <div className="flex flex-col items-center lg:gap-12">
        {/* IMAGE */}
  <div className="flex justify-center w-full">
    <img 
      src={NotAllAutomationImage} 
      alt="Not All Automation Is the Same"
      className="w-[50%] rounded-lg"
    />
  </div>
  {/* TEXT */}
  <div className="w-full">
    <p className="page-section-subtitle">
      A single solution will not solve every problem. Our strategic framework matches the right level of automation maturity and the right technology to your specific need, ensuring you get the strongest ROI without boiling the ocean. This guided approach and our expertise across the spectrum of automation technologies means your investment is strategic, targeted and highly effective.
    </p>
  </div>


</div>



  </div>
</section>


      {/* Automation Technologies */}
      <section className="page-section">
        <div className="section-container">
          <h2 className="page-section-title text-center mb-4">
            Automation <span className="glow-text">Technologies</span>
          </h2>
          <p className="page-section-subtitle text-center mb-12">
            Within each ladder level, one or more of these technology approaches or capabilities can be applied in isolation or in combination, depending on the problem being solved.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {technologies.map((tech) => (
              <div
                key={tech.title}
                className="rounded-2xl overflow-hidden border border-border bg-white hover:shadow-lg transition-all duration-300"
              >
                {/* Top - full-width image */}
                <div className="w-full overflow-hidden bg-gray-50">
                  <img 
                    src={tech.image} 
                    alt={tech.title}
                    className="w-full h-60 object-cover rounded-t-2xl"
                  />
                </div>

                {/* Content area */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-primary mb-2">{tech.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Framework Works */}
      <section className="page-section">
        <div className="section-container">
          <h2 className="page-section-title text-center mb-8">
            Why This Framework <span className="glow-text">Works</span>
          </h2>
          <div className="space-y-4">
            {frameworkPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-muted-foreground">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AutomationLadder;
