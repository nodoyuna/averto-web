import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Aviso de privacidad de Averto. Conoce cómo tratamos tus datos personales.",
};

export default function PrivacidadPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding bg-white border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">
                Aviso de privacidad
              </h1>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto prose prose-lg">
              <p className="text-[#374151] leading-relaxed mb-6">
                Última actualización: Enero 2025
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Responsable del tratamiento</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Averto es responsable del tratamiento de los datos personales que recopila a través de sus servicios y plataforma.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Datos que recopilamos</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Averto recopila y procesa información necesaria para proveer servicios de originación y gestión operativa de crédito:
              </p>
              <ul className="list-disc pl-6 text-[#374151] mb-6 space-y-2">
                <li>Datos de identificación (nombre, email, teléfono)</li>
                <li>Información de la empresa o institución</li>
                <li>Datos necesarios para la verificación de identidad</li>
                <li>Información de uso de la plataforma</li>
              </ul>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Finalidades del tratamiento</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Los datos personales son tratados para:
              </p>
              <ul className="list-disc pl-6 text-[#374151] mb-6 space-y-2">
                <li>Proveer los servicios contratados</li>
                <li>Verificación de identidad mediante proveedores como JAAK</li>
                <li>Comunicación sobre el servicio</li>
                <li>Cumplimiento de obligaciones legales</li>
              </ul>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Transferencia de datos</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Los datos sensibles asociados a identidad pueden ser procesados mediante proveedores como JAAK, bajo acuerdos de confidencialidad y tratamiento de datos. No vendemos información a terceros.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Derechos ARCO</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Puedes ejercer tus derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO) enviando un correo a <a href="mailto:privacidad@averto.solutions" className="text-[#0f4c75] hover:underline">privacidad@averto.solutions</a>.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Eliminación de datos</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Puedes solicitar la eliminación o exportación de tus datos en cualquier momento contactándonos por los medios indicados.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Contacto</h2>
              <p className="text-[#374151] leading-relaxed">
                Para cualquier consulta relacionada con privacidad, contacta a: <a href="mailto:privacidad@averto.solutions" className="text-[#0f4c75] hover:underline">privacidad@averto.solutions</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
