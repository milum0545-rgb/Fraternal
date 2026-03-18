'use client';

import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/shared/HeroSection";
import whoweare from "@/components/assets/Fraternal.png";
import OurMissionVisual from "@/components/assets/OurMissionVisual";
import ProcessFirstImage from "@/components/assets/ProcessFirst.png";
import MechanicalSymImage from "@/components/assets/Mechanicalsym.png";
import StartSmallImage from "@/components/assets/Startsmall.png";
import ComposableImage from "@/components/assets/Composable.png"
const About = () => {
  return (
    <Layout>
      <HeroSection
        title={<span className="glow-text">The Fraternal Story</span>}
        subtitle="Building practical, grounded automation and intelligence that works on Monday morning."
      />

      {/* Who We Are */}
      <section className="page-section">
        <div className="section-container ">
          <h2 className="page-section-title text-center mb-20">
            Who We <span className="glow-text">Are</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-20">
            {/* LEFT – Image */}
            <div className="relative flex justify-center lg:justify-start">
              <div className="absolute -inset-10 bg-primary/5 rounded-3xl blur-3xl"></div>

              <img
                src={whoweare}
                alt="Fraternal"
                className="relative w-[90%] max-w-md rounded-3xl"
              />
            </div>

            {/* RIGHT – Content */}
            <div>
              <h3 className="text-3xl font-semibold mb-6 leading-snug">
                Built on the Idea of a Digital Twin
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                A smart, capable digital counterpart that takes on operational heavy lifting —
                giving operators, managers and teams the freedom to focus on higher-value decisions.
              </p>

              <p className="text-muted-foreground font-medium leading-relaxed mb-10">
                Helping organisations modernise without rip-and-replace risk — combining advanced intelligence with grounded engineering discipline.
              </p>

              {/* Metrics */}
              <div className="flex items-center gap-12">
                <div>
                  <div className="text-3xl font-bold text-primary">14+</div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Years of Modernisation
                  </p>
                </div>

                <div>
                  <div className="text-3xl font-bold text-primary">200+</div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Global Specialists
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="page-section">
        <div className="section-container">
          <h2 className="page-section-title text-center mb-0">
            Our <span className="glow-text">Mission</span>
          </h2>

          <div className="grid lg:grid-cols-2 items-center gap-12 mt-8">
            {/* LEFT – Content */}
            <div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Equip organisations to make better decisions, optimise operations and accelerate value through intelligent automation and engineering excellence.
              </p>

              <p className="text-muted-foreground font-medium leading-relaxed">
                Our focus is not novelty — it’s durable, scalable systems that
                deliver measurable outcomes and work reliably in the real world.
              </p>
            </div>

            {/* RIGHT – Visual */}
            <div className="relative flex justify-center">
              <div className="absolute -inset-10 rounded-3xl"></div>
              <OurMissionVisual />
            </div>
          </div>
        </div>
      </section>


      {/* Our Approach */}
      <section className="page-section">
  <div className="section-container">
    {/* Title */}
    <h2 className="page-section-title text-center mb-6">
      Our <span className="glow-text">Approach</span>
    </h2>

    {/* Cards grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Process-first */}
      <div className="border border-border rounded-lg p-6 hover:shadow-lg transition-all flex flex-col h-full">
        <div className="flex justify-center mb-4">
          <img
            src={ProcessFirstImage}
            alt="Process-first"
            className="h-48 w-48 rounded-lg"
          />
        </div>
        <div className="h-12 mb-2 flex items-center justify-center text-center">
          <h3 className="text-base text-primary font-semibold">Process-first</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed text-xs mt-auto ">
          We begin with understanding and optimising business processes before introducing technology. Strategy drives tooling — not the other way around.
        </p>
      </div>

      {/* Proof Before Scale */}
      <div className="border border-border rounded-lg p-6 hover:shadow-lg transition-all flex flex-col h-full">
        <div className="flex justify-center mb-4">
          <img
            src={StartSmallImage}
            alt="Proof Before Scale"
            className="h-48 w-48 rounded-lg"
          />
        </div>
        <div className="h-12 mb-2 flex items-center justify-center text-center">
          <h3 className="text-base text-primary font-semibold">Proof Before Scale</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed text-xs ">
          We deliver measurable outcomes early, validate impact, and scale progressively with clarity and confidence.
        </p>
      </div>

      {/* Mechanical sympathy */}
      <div className="border border-border rounded-lg p-6 hover:shadow-lg transition-all flex flex-col h-full">
        <div className="flex justify-center mb-4">
          <img
            src={MechanicalSymImage}
            alt="Mechanical sympathy"
            className="h-48 w-48 rounded-lg"
          />
        </div>
        <div className="h-12 mb-2 flex items-center justify-center text-center">
          <h3 className="text-base text-primary font-semibold">Mechanical sympathy</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed text-xs">
          We design solutions that respect system architecture, constraints and performance realities — engineering discipline over experimentation.
        </p>
      </div>

      {/* Modular Innovation */}
      <div className="border border-border rounded-lg p-6 hover:shadow-lg transition-all flex flex-col h-full">
        <div className="flex justify-center mb-4">
          <img
            src={ComposableImage}
            alt="Modular Innovation"
            className="h-48 w-48 rounded-lg"
          />
        </div>
        <div className="h-12 mb-2 flex items-center justify-center text-center">
          <h3 className="text-base text-primary font-semibold">Modular Innovation</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed text-xs">
          Modular, extensible systems that adapt to change — enabling sustainable innovation without costly rewrites.
        </p>
      </div>
    </div>
  </div>
</section>


    </Layout>
  );
};

export default About;
