"use client";

const FinalCTA = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="section-padding gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Si estás operando con Excel, estás perdiendo dinero y control.
          </h2>
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            Agenda una demo y te mostramos el flujo completo con un caso real: solicitud → KYC → aprobación → firma → crédito activo → pago.
          </p>
          <button
            onClick={() => scrollToSection("contacto")}
            className="btn-primary text-lg px-10 py-4"
          >
            Agendar demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
