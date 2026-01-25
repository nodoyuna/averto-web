const HowItWorks = () => {
  const steps = [
    {
      number: "1",
      title: "Solicitud digital",
      description: "Webform para persona física o moral + carga de documentos.",
    },
    {
      number: "2",
      title: "Identidad verificada",
      description: "Integración con JAAK para KYC (INE/OCR, liveness, face match) + evidencias.",
    },
    {
      number: "3",
      title: "Aprobación controlada",
      description: "Workflow con checklist, roles, colas y decisión con motivos.",
    },
    {
      number: "4",
      title: "Firma y activación",
      description: "Contrato en PDF, firma electrónica y crédito activo con plan de pagos.",
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
            De solicitud a crédito activo en 4 pasos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-[#f8fafc] rounded-xl p-6 border border-[#e2e8f0]"
            >
              <div className="w-10 h-10 bg-[#0f4c75] rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                {step.number}
              </div>
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">
                {step.title}
              </h3>
              <p className="text-[#374151] text-sm leading-relaxed">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                  <svg className="w-6 h-6 text-[#0f4c75]/30" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
