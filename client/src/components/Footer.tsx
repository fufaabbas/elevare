/**
 * Footer Component
 * Design: Elevação Moderna Orgânica
 * - Professional footer with links and branding
 * - Copyright and legal information
 */

interface FooterProps {
  logoUrl: string;
}

export default function Footer({ logoUrl }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Navegação',
      links: [
        { label: 'Sobre', href: '#sobre' },
        { label: 'Serviços', href: '#servicos' },
        { label: 'Metodologia', href: '#metodologia' },
        { label: 'Portfólio', href: '#portfolio' },
      ],
    },
    {
      title: 'Recursos',
      links: [
        { label: 'Blog', href: '#blog' },
        { label: 'Depoimentos', href: '#depoimentos' },
        { label: 'Contato', href: '#contato' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacidade', href: '#' },
        { label: 'Termos de Uso', href: '#' },
        { label: 'Cookies', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-[#2f2f2f] text-white py-16 md:py-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <img src={logoUrl} alt="Elevare Logo" className="h-10 w-auto mb-4" />
            <p className="text-[#b0a89a] text-sm leading-relaxed">
              Transformando experiências, elevando negócios através de estratégia e inovação.
            </p>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-[#b0a89a] hover:text-[#c86907] transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-[#4a644e] my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-[#b0a89a]">
          <p>&copy; {currentYear} Fufa Abbas. Todos os direitos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#c86907] transition-colors">
              LinkedIn
            </a>
            <a href="https://instagram.com/fufaabbas" target="_blank" rel="noopener noreferrer" className="hover:text-[#c86907] transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-[#c86907] transition-colors">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
