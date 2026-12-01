import { Container } from "../ui";

const FOOTER_LINKS = [
  ["#inicio", "Inicio"],
  ["#areas", "Áreas de Práctica"],
  ["#sobre-mi", "Sobre Mí"],
  ["#estudios", "Estudios"],
  ["#contacto", "Contacto"],
  ["#faq", "Preguntas Frecuentes"],
];

export function Footer() {
  return (
    <footer className="bg-brand-navy dark:bg-brand-charcoal text-white py-16">
      <Container>
        <div className="grid sm:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">
              <span className="text-brand-gold">Manrique</span> Abogado
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Abogado Daniel Roger Manrique Alvarado, con más de 25 años de experiencia brindando servicios legales de excelencia con atención personalizada.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-brand-gold">Contacto</h4>
            <div className="space-y-3 text-sm text-white/60">
              <p>+51 989 187 418</p>
              <p>abodaniel@yahoo.com</p>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-brand-gold">Enlaces</h4>
            <div className="space-y-2 text-sm">
              {FOOTER_LINKS.map(([href, label]) => (
                <a key={href} href={href} className="block text-white/50 hover:text-brand-gold transition-colors">
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/30">
          <p>&copy; {new Date().getFullYear()} Daniel Roger Manrique Alvarado. Todos los derechos reservados.</p>
          <p>Creado por{" "}
            <a
              href="https://portafolio-red-seven.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-gold hover:underline"
            >
              IDMR
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
