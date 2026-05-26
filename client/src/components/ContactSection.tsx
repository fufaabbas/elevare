import { Button } from '@/components/ui/button';
import { Mail, MapPin, Linkedin, Instagram, Twitter } from 'lucide-react';
import { useState } from 'react';

/**
 * Contact Section Component
 * Design: Elevação Moderna Orgânica
 * - Contact form and information
 * - Social media links
 * - Call to action
 */

export default function ContactSection({ email }: { email: string }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contato" className="relative py-20 md:py-32 bg-gradient-to-br from-[#4a644e] to-[#6b7c6a] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c86907]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8fbc8f]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          {/* Left - Contact Info */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">Vamos Conversar</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Pronto para Elevar Sua Experiência?
              </h2>
              <p className="text-lg text-[#e8e0d5] leading-relaxed">
                Entre em contato comigo para discutir como o Método Elevare pode transformar seu negócio.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-[#c86907] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-[#e8e0d5] uppercase tracking-wide">Email</p>
                  <a href={`mailto:${email}`} className="text-white hover:text-[#c86907] transition-colors">
                    {email}
                  </a>
                </div>
              </div>



              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#c86907] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-[#e8e0d5] uppercase tracking-wide">Localização</p>
                  <p className="text-white">São Paulo, Brasil</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4">
              <p className="text-sm font-semibold text-[#e8e0d5] uppercase tracking-wide mb-4">Redes Sociais</p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 rounded-lg bg-[#c86907]/20 hover:bg-[#c86907] text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com/fufaabbas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-[#c86907]/20 hover:bg-[#c86907] text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-lg bg-[#c86907]/20 hover:bg-[#c86907] text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-10 border border-white/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Nome</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#c86907] transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#c86907] transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Empresa</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#c86907] transition-colors"
                  placeholder="Sua empresa"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Mensagem</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#c86907] transition-colors resize-none"
                  placeholder="Conte-me sobre seu projeto..."
                ></textarea>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#c86907] hover:bg-[#b85a00] text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg"
              >
                {submitted ? '✓ Mensagem Enviada!' : 'Enviar Mensagem'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
