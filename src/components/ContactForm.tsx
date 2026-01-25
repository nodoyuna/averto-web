"use client";

import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    tipoInstitucion: "",
    volumenMensual: "",
    queDigitalizar: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would integrate with your form handling service
    console.log(formData);
    alert("Gracias por tu interés. Te contactaremos pronto.");
  };

  return (
    <section id="contacto" className="section-padding bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
            Contacto
          </h2>
          <p className="text-lg text-[#374151]">
            Agenda una demo de 20 minutos. Te mostramos el flujo completo y te decimos qué se implementa en 8 semanas.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-[#1a1a2e] mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  id="nombre"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] focus:outline-none focus:ring-2 focus:ring-[#0f4c75] focus:border-transparent"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="empresa" className="block text-sm font-medium text-[#1a1a2e] mb-2">
                  Empresa
                </label>
                <input
                  type="text"
                  id="empresa"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] focus:outline-none focus:ring-2 focus:ring-[#0f4c75] focus:border-transparent"
                  value={formData.empresa}
                  onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#1a1a2e] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] focus:outline-none focus:ring-2 focus:ring-[#0f4c75] focus:border-transparent"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-[#1a1a2e] mb-2">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  id="telefono"
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] focus:outline-none focus:ring-2 focus:ring-[#0f4c75] focus:border-transparent"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label htmlFor="tipoInstitucion" className="block text-sm font-medium text-[#1a1a2e] mb-2">
                Tipo de institución
              </label>
              <select
                id="tipoInstitucion"
                required
                className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] focus:outline-none focus:ring-2 focus:ring-[#0f4c75] focus:border-transparent bg-white"
                value={formData.tipoInstitucion}
                onChange={(e) => setFormData({ ...formData, tipoInstitucion: e.target.value })}
              >
                <option value="">Selecciona una opción</option>
                <option value="sofom">SOFOM</option>
                <option value="sofipo">SOFIPO</option>
                <option value="arrendadora">Arrendadora</option>
                <option value="factoraje">Factoraje</option>
                <option value="otra">Otra</option>
              </select>
            </div>

            <div>
              <label htmlFor="volumenMensual" className="block text-sm font-medium text-[#1a1a2e] mb-2">
                Volumen mensual (aprox)
              </label>
              <select
                id="volumenMensual"
                className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] focus:outline-none focus:ring-2 focus:ring-[#0f4c75] focus:border-transparent bg-white"
                value={formData.volumenMensual}
                onChange={(e) => setFormData({ ...formData, volumenMensual: e.target.value })}
              >
                <option value="">Selecciona una opción</option>
                <option value="1-50">1-50 créditos/mes</option>
                <option value="51-200">51-200 créditos/mes</option>
                <option value="201-500">201-500 créditos/mes</option>
                <option value="500+">500+ créditos/mes</option>
              </select>
            </div>

            <div>
              <label htmlFor="queDigitalizar" className="block text-sm font-medium text-[#1a1a2e] mb-2">
                ¿Qué quieres digitalizar primero?
              </label>
              <select
                id="queDigitalizar"
                className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] focus:outline-none focus:ring-2 focus:ring-[#0f4c75] focus:border-transparent bg-white"
                value={formData.queDigitalizar}
                onChange={(e) => setFormData({ ...formData, queDigitalizar: e.target.value })}
              >
                <option value="">Selecciona una opción</option>
                <option value="originacion">Originación</option>
                <option value="firma">Firma electrónica</option>
                <option value="pagos">Pagos</option>
                <option value="cartera">Cartera</option>
                <option value="todo">Todo el flujo</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0f4c75] text-white py-4 rounded-lg font-semibold hover:bg-[#1b6a9c] transition-colors text-lg"
            >
              Quiero demo
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
