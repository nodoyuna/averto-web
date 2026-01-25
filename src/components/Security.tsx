const Security = () => {
  const features = [
    "Separación por organización (multi-tenant)",
    "Control de accesos por rol (RBAC)",
    "Historial inmutable de acciones (audit log)",
    "Evidencias de identidad y firma trazables",
    "Backups y exportación de datos",
  ];

  return (
    <section className="section-padding bg-[#1a1a2e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Diseñado para auditoría, no solo para &quot;verse bonito&quot;.
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white/5 rounded-lg p-4 border border-white/10"
              >
                <svg className="w-5 h-5 text-[#3282b8] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-white/90">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;
