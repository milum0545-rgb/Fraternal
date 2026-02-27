import heroBg from "@/assets/hero-bg.jpg";

interface HeroSectionProps {
  title: React.ReactNode;
  subtitle?: string;
  children?: React.ReactNode;
}

const HeroSection = ({ title, subtitle, children }: HeroSectionProps) => {
  return (
    <section className="page-hero">
      <div className="page-hero-bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="section-title text-4xl md:text-5xl lg:text-6xl animate-fade-in-up">{title}</h1>
        {subtitle && (
          <p className="section-subtitle text-lg md:text-xl mt-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {subtitle}
          </p>
        )}
        {children && (
          <div className="mt-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
