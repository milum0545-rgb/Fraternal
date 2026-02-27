'use client';

import DMImage from '../assets/DM.jpg';
import IntImage from '../assets/Int.jpg';
import POImage from '../assets/PO.jpg';
import AIImage from '../assets/AI.jpg';

const expertiseData = [
  {
    title: "Data Management",
    image: DMImage,
    full: "Making messy operational data usable and intelligent. Extracting insights that drive smarter decisions.",
  },
  {
    title: "Integration",
    image: IntImage,
    full: "Connecting disparate systems so information flows where needed. Real interoperability.",
  },
  {
    title: "Process Orchestration",
    image: POImage,
    full: "Evolving legacy processes and manual workflows into streamlined, automated operations. Future-proofing how work gets done without rip-and-replace risk.",
  },
  {
    title: "AI Engineering",
    image: AIImage,
    full: "Building practical automation and intelligence, not science experiments. Grounded AI that delivers ROI.",
  },
];

const CoreExpertise = () => {
  return (
    <section className="page-section">
      <div className="section-container mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="page-section-title">
            Our Core <span className="glow-text">Expertise</span>
          </h2>
          <p className="page-section-subtitle mt-4">
            Deep capabilities across data, automation, integration and AI.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">

          {expertiseData.map((item, index) => {
            return (
              <div
                key={item.title}
                className="rounded-2xl overflow-hidden border border-border bg-white hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Top - full-width image */}
                <div className="w-full overflow-hidden bg-gray-50">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-60 object-cover rounded-t-2xl"
                  />
                </div>

                {/* Content area */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.full}</p>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default CoreExpertise;
