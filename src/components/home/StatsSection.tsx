const stats = [
  {
    value: "20%",
    label: "Cost of Inefficiency",
    description: "Inefficient business processes drain an average of 20% of revenue annually.",
  },
  {
    value: "15-30%",
    label: "Productivity Premium",
    description: "Productivity improvement seen by businesses that successfully automate key processes.",
  },
  {
    value: "$70bn",
    label: "Automation Market",
    description: "Projected size of the global business automation market over the coming decade.",
  },
];

const StatsSection = () => {
  return (
    <section className="page-section">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="stat-card animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="text-4xl md:text-5xl font-heading font-bold glow-text mb-3">
                {stat.value}
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{stat.label}</h3>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
