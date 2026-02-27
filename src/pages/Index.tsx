import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/shared/HeroSection";
import CaseForChange from "@/components/home/CaseForChange";
import StatsSection from "@/components/home/StatsSection";
import CoreExpertise from "@/components/home/CoreExpertise";
import CaseForChangeVisual from "@/components/assets/CaseForChangeVisual";
import StatsVisual from "@/components/assets/StatsVisual";

const Index = () => {
  return (
    <Layout>
      <HeroSection
        title={
          <>
            <span className="glow-text">Is Your Business</span>{' '}
            <span className="glow-text">Future-Ready?</span>
          </>
        }
        subtitle="We are an automation agency that modernises and scales business operations through intelligent use of data, AI and autonomous technologies."
      >
        <Link to="/services" className="btn-primary inline-block">
          Explore Our Services
        </Link>
      </HeroSection>

      <section className="page-section">
        <div className="section-container">
          <CaseForChange />
        </div>
      </section>
      <CoreExpertise />
    </Layout>
  );
};

export default Index;
