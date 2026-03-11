/**
 * Footer — Legacy Solutions
 * Design: Dark navy, gold logo, links and legal info
 */

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "oklch(0.13 0.04 255)" }}>
      {/* Main Footer */}
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[oklch(0.72_0.12_75)] to-[oklch(0.58_0.14_72)] flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M3 21V9L12 3L21 9V21H15V15H9V21H3Z" fill="oklch(0.15 0.02 255)"/>
                </svg>
              </div>
              <div>
                <div
                  className="font-bold text-white text-lg leading-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Legacy Solutions
                </div>
                <div
                  className="text-[oklch(0.72_0.12_75)] text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Crédito Consignado
                </div>
              </div>
            </div>
            <p
              className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Assessoria especializada em Crédito Consignado para Aposentados,
              Pensionistas e Servidores Públicos. Comprometidos com as melhores
              taxas e o melhor atendimento.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/5543920018318"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#25D366] flex items-center justify-center hover:bg-[#1da851] transition-colors"
                title="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a
                href="tel:+554392001-8318"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                title="Telefone"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006.94 6.94l1.52-1.52a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-white font-bold mb-5 text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Navegação
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Crédito Consignado", href: "#credito" },
                { label: "Como Funciona", href: "#processo" },
                { label: "Vantagens", href: "#vantagens" },
                { label: "Sobre Nós", href: "#sobre" },
                { label: "Depoimentos", href: "#depoimentos" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/50 hover:text-[oklch(0.72_0.12_75)] text-sm transition-colors"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-bold mb-5 text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Contato
            </h4>
            <ul className="space-y-3">
              <li>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Endereço</p>
                <p className="text-white/70 text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Rua Drongo, 1221 — Centro<br />
                  Arapongas / PR — CEP 86701-220
                </p>
              </li>
              <li>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Telefone/WhatsApp</p>
                <a href="https://wa.me/5543920018318" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[oklch(0.72_0.12_75)] text-sm transition-colors" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  (43) 92001-8318
                </a>
              </li>
              <li>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Horário</p>
                <p className="text-white/70 text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Seg a Sex, 08h às 18h
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-white/40 text-xs"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            © {new Date().getFullYear()} Legacy Solutions. Todos os direitos reservados. | RJ Agendamento de Contratos LTDA - CNPJ: 42.160.698/0001-52
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-white/40 hover:text-white/70 text-xs transition-colors"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Política de Privacidade
            </a>
            <a
              href="#"
              className="text-white/40 hover:text-white/70 text-xs transition-colors"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
