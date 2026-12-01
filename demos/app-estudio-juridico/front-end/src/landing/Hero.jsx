import { Button } from "../ui";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-brand-navy dark:bg-brand-charcoal" />
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 25% 25%, #C5A059 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="inline-block mb-6">
          <span className="text-brand-gold text-sm tracking-[0.25em] uppercase font-medium border-b border-brand-gold/40 pb-2">
            Más de 25 Años de Experiencia
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Daniel Roger
          <br />
          <span className="text-brand-gold">Manrique Alvarado</span>
        </h1>

        <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Abogado especialista en Derecho de Familia, Civil, Penal, Notarial y Registral. Comprometido con la defensa de sus derechos y la protección de su patrimonio con ética, discreción y excelencia profesional.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="#contacto" variant="primary" size="md">
            Solicitar Consulta
          </Button>
          <Button href="#areas" variant="secondary" size="md">
            Áreas de Práctica
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
