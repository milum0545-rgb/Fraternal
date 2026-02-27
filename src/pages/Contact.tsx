import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/shared/HeroSection";
import { Mail } from "lucide-react";

const Contact = () => {
  return (
    <Layout>
      <HeroSection
        title={<span className="glow-text">Contact Us</span>}
        subtitle="Reach out anytime — we are just an email away."
      />

      <section className="page-section">
        <div className="section-container max-w-2xl">
          <div className="expertise-card text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">Email</h2>
            <a href="mailto:hello@fraternal.com" className="text-xl text-primary hover:underline font-medium">
              hello@fraternal.com
            </a>
            <p className="text-muted-foreground mt-4">We usually respond within 24 hours.</p>
          </div>

          {/* Contact Form */}
          {/* <div className="expertise-card mt-8">
            <h3 className="text-xl font-heading font-semibold text-foreground mb-6 text-center">Or send us a message</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-md bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-md bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-md bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  placeholder="Tell us about your challenges..."
                />
              </div>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          </div> */}
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
