import StatsVisual from "../assets/StatsVisual";

const CaseForChange = () => {
  return (
   <section className="page-section">
  <div className="section-containers mx-auto">

    {/* TITLE */}
    <div className="text-center mb-10">
      <h2 className="page-section-title">
        The Case for <span className="glow-text">Change</span>
      </h2>
    </div>

    {/* TEXT */}
    <div>
      <p className="page-section-subtitle leading-relaxed">
        Manual work, disconnected systems, idle data and inefficient processes are a tax on businesses. 
        They drain productivity, cause delays, produce errors and limit growth. 
        Modern technology creates a platform for smarter, more automated enterprises.
      </p>
    </div>

    {/* IMAGE */}
    <div className="flex justify-center">
      <StatsVisual />
    </div>

  </div>
</section>

  );
};

export default CaseForChange;
