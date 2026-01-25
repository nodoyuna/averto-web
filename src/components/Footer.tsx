import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-[#f8fafc] border-t border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo and tagline */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block">
              <Image
                src="/logo-averto.svg"
                alt="Averto"
                width={120}
                height={30}
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-[#6b7280] text-sm mt-3 max-w-md">
              Sistema operativo para originación y administración de crédito. Digitaliza onboarding, aprobación, firma y gestión de cartera.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <span className="text-[#9ca3af] text-xs">Con la tecnología de</span>
              <a
                href="https://jaak.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0f4c75] hover:underline text-xs font-medium transition-colors"
              >
                JAAK
              </a>
            </div>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-[#1a1a2e] font-semibold mb-4">Producto</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/producto" className="text-[#6b7280] hover:text-[#0f4c75] text-sm transition-colors">
                  Módulos
                </Link>
              </li>
              <li>
                <Link href="/casos-de-uso" className="text-[#6b7280] hover:text-[#0f4c75] text-sm transition-colors">
                  Casos de uso
                </Link>
              </li>
              <li>
                <Link href="/precios" className="text-[#6b7280] hover:text-[#0f4c75] text-sm transition-colors">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="/seguridad" className="text-[#6b7280] hover:text-[#0f4c75] text-sm transition-colors">
                  Seguridad
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-[#1a1a2e] font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/sobre-averto" className="text-[#6b7280] hover:text-[#0f4c75] text-sm transition-colors">
                  Sobre Averto
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-[#6b7280] hover:text-[#0f4c75] text-sm transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hola@averto.solutions"
                  className="text-[#6b7280] hover:text-[#0f4c75] text-sm transition-colors"
                >
                  hola@averto.solutions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#e2e8f0] pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-[#9ca3af] text-xs">
                © {new Date().getFullYear()} Averto. Todos los derechos reservados.
              </p>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/privacidad" className="text-[#9ca3af] hover:text-[#6b7280] text-xs transition-colors">
                Aviso de privacidad
              </Link>
              <Link href="/terminos" className="text-[#9ca3af] hover:text-[#6b7280] text-xs transition-colors">
                Términos de servicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
