import { Section, SectionHeader, Accordion } from "../ui";

const FAQ_DATA = [
  { q: "¿En qué áreas del derecho brinda servicios?", a: "Brindo asesoría y representación en derecho de familia, civil, penal, notarial y registral." },
  { q: "¿Dónde brinda la asesoría?", a: "No tengo oficina fija. Brindo atención personalizada acercándome a su domicilio o coordinando una reunión en un café o restaurante, donde usted se sienta cómodo y con privacidad." },
  { q: "¿Cuáles son los horarios de atención?", a: "De lunes a viernes de 9:00 AM a 6:00 PM. Se requiere cita previa." },
  { q: "¿Ofrece consultas virtuales?", a: "Sí, se pueden agendar consultas vía videollamada o teléfono." },
  { q: "¿Cuál es el costo de una consulta?", a: "El costo varía según el tipo de caso. Consúlteme para coordinar." },
  { q: "¿Qué documentos necesito para una consulta?", a: "Depende del caso, pero generalmente se solicita una identificación y documentos relacionados con el conflicto legal." },
  { q: "¿Cómo agendar una cita?", a: "Puede llamar al +51 989 187 418, escribirme por WhatsApp o al correo abodaniel@yahoo.com." },
  { q: "¿Está colegiado?", a: "Sí. Estoy colegiado y habilitado en el Colegio de Abogados de Lima desde 1999. Registro CAL N° 29207. Puede verificar mi habilitación en el portal del CAL." },
  { q: "¿Cuánto dura una consulta?", a: "Una consulta suele durar entre 30 y 60 minutos, dependiendo del caso." },
  { q: "¿Brinda asesoría a empresas?", a: "No, brindo asesoría exclusivamente a personas naturales, con un enfoque personalizado en cada caso." },
];

export function FAQ() {
  return (
    <Section id="faq" bg="bg-theme-surface">
      <SectionHeader label="FAQ" title="Preguntas" accent="Frecuentes" />
      <div className="mt-14 max-w-3xl mx-auto">
        <Accordion items={FAQ_DATA} />
      </div>
    </Section>
  );
}
