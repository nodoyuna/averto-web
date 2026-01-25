"use client";

import { useState } from "react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "¿Cuánto tardan en implementar?",
      answer: "Depende del alcance, pero el MVP típico se configura en semanas.",
    },
    {
      question: "¿Incluye KYC y firma?",
      answer: "Sí, vía integración con JAAK. Se guarda evidencia y trazabilidad.",
    },
    {
      question: "¿Puedo usar mis propios proveedores?",
      answer: "Sí. Averto es modular. Puedes sustituir integraciones.",
    },
    {
      question: "¿Es multi-empresa?",
      answer: "Sí. Cada institución opera aislada con su configuración y datos.",
    },
    {
      question: "¿Cómo manejan auditoría?",
      answer: "Todo queda registrado: decisiones, cambios, documentos, accesos y resultados.",
    },
    {
      question: "¿Qué pasa si quiero integrar pagos en tiempo real?",
      answer: "Se puede. El MVP inicia con conciliación por archivo y después se integra banca.",
    },
  ];

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-[#e2e8f0] rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-[#f8fafc] transition-colors"
              >
                <span className="font-semibold text-[#1a1a2e]">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-[#0f4c75] transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-[#374151]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
