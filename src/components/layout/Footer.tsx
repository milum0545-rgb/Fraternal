import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="section-container">
        <div className="flex flex-col gap-8">
          {/* Logo & Top Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-sm">F</span>
              </div>
              <span className="font-heading font-bold text-lg text-foreground">Fraternal</span>
            </div>

            {/* Links */}
            <div className="flex flex-col md:flex-row md:flex-wrap justify-center gap-3 md:gap-6 text-sm text-center md:text-left">
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/why-partner" className="nav-link">Why Partner</Link>
              <Link to="/how-we-engage" className="nav-link">How We Engage</Link>
              <Link to="/automation-ladder" className="nav-link">Automation Ladder</Link>
              <Link to="/services" className="nav-link">Services</Link>
              <Link to="/get-started" className="nav-link">Contact</Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          © 2026 Fraternal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
