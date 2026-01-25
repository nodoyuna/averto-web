const Results = () => {
  const results = [
    "Menos tiempo de aprobación",
    "Menos errores operativos",
    "Expediente completo para auditoría",
    "Cartera visible y accionable",
    "Proceso repetible sin depender de 'la persona clave'",
  ];

  return (
    <section className="section-padding bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
            Impacto directo en 30 días
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 gap-4">
            {results.map((result, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white rounded-lg p-5 border border-[#e2e8f0]"
              >
                <div className="w-10 h-10 bg-[#0f4c75]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#0f4c75]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-[#1a1a2e] font-medium text-lg">{result}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
