import { Section, SectionHeader, Card, IconBox, CardTitle, CardText, Button } from "../ui";

const ESTUDIOS = [
  {
    title: "Universidad Inca Garcilaso de la Vega",
    periodo: "1990 — 1996",
    descripcion:
      "Egresado con honores, tercio superior y titulado. Formación académica sólida en Ciencias Jurídicas con especial dedicación al ejercicio profesional.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    title: "Colegiatura — CAL",
    periodo: "Desde 1999",
    descripcion:
      "Colegiado y habilitado en el Colegio de Abogados de Lima (CAL). Registro CAL N° 29207. Más de veinticinco años al servicio de sus clientes.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export function Estudios() {
  return (
    <Section id="estudios" bg="bg-theme-surface">
      <SectionHeader
        label="Estudios"
        title="Formación y"
        accent="Colegiatura"
        subtitle="Formación académica y registro profesional que respaldan la calidad de mi ejercicio legal."
      />

      <div className="mt-16 grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {ESTUDIOS.map((item) => (
          <Card key={item.title}>
            <IconBox>{item.icon}</IconBox>
            <CardTitle>{item.title}</CardTitle>
            <p className="text-brand-gold text-xs font-semibold uppercase tracking-wide mb-3">
              {item.periodo}
            </p>
            <CardText>{item.descripcion}</CardText>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-theme-text-secondary text-sm mb-6">
          Verifique mi habilitación profesional en el portal del Colegio de Abogados de Lima
          <span className="block text-theme-text-primary font-semibold mt-1">
            Registro CAL N° 29207
          </span>
        </p>
        <Button
          href="https://servicioscal.org.pe/consulta_habilidad/"
          variant="outline"
          target="_blank"
          size="md"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Verificar Habilitación
        </Button>
      </div>
    </Section>
  );
}