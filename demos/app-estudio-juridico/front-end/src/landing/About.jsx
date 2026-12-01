import { Section, StatCard } from "../ui";

const STATS = [
  { value: "25+", label: "Años de Experiencia" },
  { value: "2,500+", label: "Casos Atendidos" },
  { value: "98%", label: "Clientes Satisfechos" },
  { value: "5", label: "Áreas de Práctica" },
];

export function About() {
  return (
    <Section id="sobre-mi">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-brand-gold text-sm tracking-[0.2em] uppercase font-medium">
            Sobre Mí
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-theme-text-primary mt-4 mb-6 leading-tight">
            Compromiso con la{" "}
            <span className="text-brand-gold">Justicia</span>
          </h2>
          <div className="w-20 h-0.5 bg-brand-gold mb-8" />
          <p className="text-theme-text-secondary leading-relaxed mb-6">
            Con más de veinticinco años de trayectoria en el ejercicio del derecho, he dedicado mi carrera a brindar representación legal de la más alta calidad. Mi enfoque se centra en entender las necesidades únicas de cada cliente para ofrecer soluciones jurídicas personalizadas y efectivas.
          </p>
          <p className="text-theme-text-secondary leading-relaxed mb-6">
            Como abogado colegiado y especialista en Derecho de Familia, he acompañado a cientos de familias en los momentos más delicados de sus vidas, siempre con el compromiso de proteger sus intereses con integridad y profesionalismo.
          </p>
          <p className="text-theme-text-secondary leading-relaxed">
            No tengo oficina fija: brindo atención personalizada acercándome a su domicilio o coordinando una reunión en un café o restaurante, donde usted se sienta cómodo para conversar su caso con privacidad y recibir un análisis exhaustivo de su situación legal.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {STATS.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </Section>
  );
}
