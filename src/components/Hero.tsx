"use client";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center gradient-bg overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#3282b8]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#bbe1fa]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Averto es el sistema operativo para originación y administración de crédito.
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Digitaliza onboarding, aprobación, firma y gestión de cartera con trazabilidad completa. Implementación en semanas, no meses.
          </p>

          {/* Bullets */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 text-white/90">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#bbe1fa]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Onboarding + KYC + expediente auditable</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#bbe1fa]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Workflow de aprobación y políticas de riesgo</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#bbe1fa]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Contratos con e-signature y control de cartera</span>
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
          <p className="text-white/50 text-sm">
            Hecho para SOFOM, arrendadoras, factoraje y financieras con operación real.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
