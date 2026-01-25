"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const scrollToSection = (id: string) => {
    if (isHomePage) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = `/#${id}`;
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { label: "Producto", href: "/producto" },
    { label: "Casos de uso", href: "/casos-de-uso" },
    { label: "Precios", href: "/precios" },
    { label: "Seguridad", href: "/seguridad" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#e2e8f0] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo-averto.svg"
              alt="Averto"
              width={140}
              height={35}
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#374151] hover:text-[#0f4c75] transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-[#374151] hover:text-[#0f4c75] transition-colors text-sm font-medium"
            >
              Contacto
            </button>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("contacto")}
              className="bg-[#0f4c75] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#1b6a9c] transition-colors"
            >
              Agendar demo
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#0f4c75] p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#e2e8f0]">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#374151] hover:text-[#0f4c75] transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => scrollToSection("contacto")}
                className="text-[#374151] hover:text-[#0f4c75] transition-colors text-left font-medium"
              >
                Contacto
              </button>
              <button
                onClick={() => scrollToSection("contacto")}
                className="bg-[#0f4c75] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#1b6a9c] transition-colors w-full mt-2"
              >
                Agendar demo
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
