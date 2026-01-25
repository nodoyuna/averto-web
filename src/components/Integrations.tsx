const Integrations = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
            Integración con tus proveedores sin reinventar la rueda
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#0f4c75]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#0f4c75]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">Identidad y firma</h3>
            <p className="text-[#374151]">JAAK (KYC + e-signature)</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-[#0f4c75]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#0f4c75]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">Notificaciones</h3>
            <p className="text-[#374151]">Email / WhatsApp / SMS</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-[#0f4c75]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#0f4c75]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">Pagos</h3>
            <p className="text-[#374151]">Conciliación por archivo y conexión bancaria</p>
          </div>
        </div>

        <p className="text-center text-[#6b7280] text-sm">
          No vendemos &quot;ciencia&quot;. Vendemos operación en producción.
        </p>
      </div>
    </section>
  );
};

export default Integrations;
