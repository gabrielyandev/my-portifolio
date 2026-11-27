import { Github, Linkedin, MessageCircle, Code2 } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

const quickLinks = [
  { name: "Início", href: "#inicio" },
  { name: "Serviços", href: "#servicos" },
  { name: "Projetos", href: "#projetos" },
  { name: "GitHub", href: "#github" },
  { name: "Sobre", href: "#sobre" },
  { name: "Experiência", href: "#resumo" },
  { name: "Contato", href: "#contato" }
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a href="#inicio" className="brand-link" style={{ marginBottom: "0.6rem" }}>
              <span className="brand-mark" aria-hidden="true">
                <Code2 size={15} />
              </span>
              <span>
                gabrielyan<span className="text-accent">.dev</span>
              </span>
            </a>

            <p className="card-body" style={{ maxWidth: "28rem", fontSize: "0.88rem" }}>
              Desenvolvimento de sistemas web sob medida, dashboards, PWAs e landing pages de alta conversão.
            </p>

            <nav aria-label="Links do rodapé" className="footer-nav">
              {quickLinks.map((link) => (
                <a key={link.name} href={link.href} className="inline-link" style={{ fontSize: "0.82rem" }}>
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub de Gabriel Yan"
            >
              <Github size={17} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn de Gabriel Yan"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={personalInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="WhatsApp de Gabriel Yan"
            >
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; {year} Gabriel Yan &middot; Todos os direitos reservados.</div>
          <div>Next.js 15 &middot; React 19 &middot; TypeScript</div>
        </div>
      </div>
    </footer>
  );
}
