import { Section, SectionHeader, Card, IconBox, CardTitle, CardText } from "../ui";

const AREAS = [
  {
    title: "Derecho de Familia",
    description:
      "Divorcios, tenencia, régimen de visitas, pensión de alimentos, adopciones y violencia familiar.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />
      </svg>
    ),
  },
  {
    title: "Derecho Civil",
    description:
      "Contratos, obligaciones, responsabilidad civil, desalojos, propiedad, sucesiones y testamentos.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Derecho Penal",
    description:
      "Defensa en procesos penales, delitos económicos, delitos contra la vida y la integridad, y recursos de apelación.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    title: "Derecho Notarial",
    description:
      "Asuntos ante notario: protocolación, legalización de documentos y firmas, certificaciones, poderes y manejo de instrumentos públicos.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Derecho Registral",
    description:
      "Inscripción de actos en Registros Públicos (SUNARP), saneamiento de títulos, predios, vehículos y tramites registrales.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

export function PracticeAreas() {
  return (
    <Section id="areas" bg="bg-theme-surface">
      <SectionHeader
        label="Áreas de Práctica"
        title="Especialización que"
        accent="Marca la Diferencia"
        subtitle="Ofrezco asesoría y representación legal en múltiples ramas del derecho, con un enfoque personalizado para cada caso."
      />

      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {AREAS.map((area) => (
          <Card key={area.title}>
            <IconBox>{area.icon}</IconBox>
            <CardTitle>{area.title}</CardTitle>
            <CardText>{area.description}</CardText>
          </Card>
        ))}
      </div>
    </Section>
  );
}
