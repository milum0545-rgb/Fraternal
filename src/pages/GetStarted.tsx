import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/shared/HeroSection";
import GetStartedVisual from "@/components/assets/GetStartedVisual";
import { Mail, CheckCircle } from "lucide-react";

const GetStarted = () => {
  return (
    <Layout>
      <HeroSection
        title={<span className="glow-text">Ready to Future-Proof Your Operations?</span>}
        subtitle="No moonshots. No vendor lock-in. Just pragmatic automation that works."
      />

      {/* What you bring / What we do */}
      <section className="page-section">
        <div className="section-container ">
          {/* <GetStartedVisual /> */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="stat-card">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-3">You bring</h3>
              <p className="text-muted-foreground text-sm">3-5 operational challenges costing you time, money or sleep</p>
            </div>
            <div className="stat-card">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-3">We will assess</h3>
              <p className="text-muted-foreground text-sm font-medium">Desirability • Feasibility • Viability</p>
            </div>
            <div className="stat-card">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-3">You walk away with</h3>
              <p className="text-muted-foreground text-sm">Prioritised roadmap + projected ROI + actionable next steps</p>
            </div>
          </div>

          {/* How It Works */}
          <div className="text-center mb-12">
            <h2 className="page-section-title mb-6">How It <span className="glow-text">Works</span></h2>
            <p className="text-lg page-section-text leading-relaxed max-w-3xl mx-auto">
              It starts with a 30 minute conversation. No preparation required, no commitment, no sales pitch. We listen to your challenges, ask the right questions and give you an honest view of where automation could make a material difference. If there is a fit, we scope a focused discovery engagement. If there is not, we will tell you that too.
            </p>
          </div>

          {/* Contact */}
          <div className="text-center">
            <p className="text-lg page-section-text mb-6">
              Ready to start? Reach out at{" "}
              <a href="mailto:hello@fraternal.com" className="text-primary hover:underline font-medium">
                hello@fraternal.com
              </a>
            </p>
            <Link to="/contact" className="btn-primary inline-block">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GetStarted;
