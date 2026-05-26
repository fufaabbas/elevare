import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Header Component
 * Design: Elevação Moderna Orgânica
 * - Clean, professional navigation with Elevare branding
 * - Responsive mobile menu
 * - Smooth scroll navigation
 * - Logo via CDN (evita ícone quebrado com /logo-elevare.svg local)
 */

const logoUrl = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/Logo-Elevare_aef16607.png';

interface HeaderProps {
  logoUrl?: string;
}

export default function Header(_props: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Servicos', href: '#servicos' },
    { label: 'Metodologia', href: '#metodologia' },
    { label: 'Metodo Elevare', href: '#elevare-method' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Ebooks', href: '#ebooks' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Diagnostico', href: 'https://diagnosticoelevare.netlify.app', external: true },
    { label: 'Contato', href: '#contato' },
    { label: 'Admin', href: '/admin/leads', admin: true },
  ];

  const handleNavClick = (href: string, external?: boolean, admin?: boolean) => {
    setIsMenuOpen(false);
    if (external) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (admin) {
      window.location.href = href;
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#e0d9d0] shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo via CDN */}
          <a href="#" className="flex items-center gap-2">
            <img
              src={logoUrl}
              alt="Elevare Logo"
              className="h-14 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href, (item as any).external, (item as any).admin)}
                className={`text-sm font-medium transition-colors duration-300 relative group ${
                  (item as any).external || (item as any).admin
                    ? 'text-[#c86907] font-semibold'
                    : 'text-[#2f2f2f] hover:text-[#4a644e]'
                }`}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#c86907] group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              onClick={() => handleNavClick('#contato')}
              className="bg-[#4a644e] hover:bg-[#6b7c6a] text-white font-medium px-6 py-2 rounded-lg transition-all duration-300 hover:shadow-lg"
            >
              Marque uma Reunião Comigo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-[#f5f3f0] rounded-lg transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-[#4a644e]" />
            ) : (
              <Menu className="w-6 h-6 text-[#4a644e]" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-[#e0d9d0]">
            <div className="flex flex-col gap-2 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href, (item as any).external, (item as any).admin)}
                  className={`text-left px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    (item as any).external || (item as any).admin
                      ? 'text-[#c86907] font-semibold hover:bg-[#fff8f0]'
                      : 'text-[#2f2f2f] hover:bg-[#f5f3f0] hover:text-[#4a644e]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button
                onClick={() => handleNavClick('#contato')}
                className="mx-4 mt-2 w-auto bg-[#4a644e] hover:bg-[#6b7c6a] text-white font-medium px-6 py-2 rounded-lg transition-all duration-300"
              >
                Marque uma Reunião Comigo
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
