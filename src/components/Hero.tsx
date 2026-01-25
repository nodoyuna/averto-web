"use client";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#0f4c75]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#3282b8]/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#f8fafc] rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#0f4c75]/10 text-[#0f4c75] px-4 py-2 rounded-full text-sm font-medium mb-8">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Para SOFOM, arrendadoras, factoraje y financieras</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1a1a2e] mb-6 leading-tight">
            El sistema operativo para{" "}
            <span className="text-[#0f4c75]">originación y administración de crédito</span>
          </h1>

          <p className="text-xl md:text-2xl text-[#374151] mb-10 max-w-3xl mx-auto leading-relaxed">
            Digitaliza onboarding, aprobación, firma y gestión de cartera con trazabilidad completa. Implementación en semanas, no meses.
          </p>

          {/* Features pills */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] px-4 py-2 rounded-full">
              <svg className="w-5 h-5 text-[#0f4c75]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-[#374151] text-sm font-medium">Onboarding + KYC</span>
            </div>
            <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] px-4 py-2 rounded-full">
              <svg className="w-5 h-5 text-[#0f4c75]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-[#374151] text-sm font-medium">Workflow de aprobación</span>
            </div>
            <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] px-4 py-2 rounded-full">
              <svg className="w-5 h-5 text-[#0f4c75]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-[#374151] text-sm font-medium">Firma electrónica</span>
            </div>
            <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] px-4 py-2 rounded-full">
              <svg className="w-5 h-5 text-[#0f4c75]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-[#374151] text-sm font-medium">Control de cartera</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <button
              onClick={() => scrollToSection("contacto")}
              className="btn-primary text-lg"
            >
              Agendar demo
            </button>
            <button
              onClick={() => scrollToSection("modulos")}
              className="btn-secondary text-lg"
            >
              Ver módulos
            </button>
          </div>

          <p className="text-[#6b7280] text-sm">
            Sin compromisos. Demo personalizada de 20 minutos.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
