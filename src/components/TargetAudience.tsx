const TargetAudience = () => {
  const audiences = [
    "SOFOM / SOFIPO",
    "Arrendadoras",
    "Factoraje",
    "Crédito por nómina",
    "Financieras con originación digital",
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
            Hecho para equipos que operan crédito de verdad
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="bg-[#f8fafc] border border-[#e2e8f0] rounded-full px-6 py-3 text-[#1a1a2e] font-medium"
            >
              {audience}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
