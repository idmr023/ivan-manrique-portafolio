import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { Section, SectionHeader, Input, Button } from "../ui";

const FIELDS = [
  { name: "nombre", label: "Nombre completo", type: "text", placeholder: "Su nombre", required: true, col: 6 },
  { name: "email", label: "Correo electrónico", type: "email", placeholder: "correo@ejemplo.com", required: true, col: 6 },
  { name: "telefono", label: "Teléfono", type: "tel", placeholder: "+51 999 999 999", col: 12 },
  { name: "mensaje", label: "Mensaje", placeholder: "Describa su caso o consulta...", required: true, multiline: true, col: 12 },
];

export function ContactForm() {
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", mensaje: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "Campo requerido";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Correo inválido";
    if (!form.mensaje.trim()) e.mensaje = "Campo requerido";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");

    try {
      await addDoc(collection(db, "mail"), {
        to: process.env.REACT_APP_CONTACT_EMAIL || "abodaniel@yahoo.com",
        message: {
          subject: `Consulta de ${form.nombre}${form.telefono ? " - " + form.telefono : ""}`,
          text: `Nombre: ${form.nombre}\nEmail: ${form.email}${form.telefono ? "\nTeléfono: " + form.telefono : ""}\n\nMensaje:\n${form.mensaje}`,
        },
        createdAt: serverTimestamp(),
      });
      setStatus("success");
      setForm({ nombre: "", email: "", telefono: "", mensaje: "" });
    } catch (err) {
      console.error("Error al enviar:", err);
      setStatus("error");
    }
  };

  return (
    <Section id="contacto">
      <SectionHeader
        label="Contacto"
        title="Solicite una"
        accent="Consulta"
        subtitle="Complete el formulario o escríbame por WhatsApp y me pondré en contacto a la brevedad."
      />

      <div className="mt-10 text-center">
        <Button
          href="https://wa.me/51989187418?text=Buenos%20d%C3%ADas%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20servicios"
          variant="primary"
          size="md"
          target="_blank"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.46-4.437-9.887-9.885-9.889-5.499 0-9.886 4.436-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.474-.957zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.03c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414z" />
          </svg>
          Contactar por WhatsApp
        </Button>
      </div>

      <p className="mt-6 text-center text-theme-text-secondary text-sm">o complete el formulario</p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-3xl mx-auto bg-theme-surface border border-theme-border rounded-sm p-8 sm:p-10">
        <div className="grid sm:grid-cols-12 gap-6">
          {FIELDS.filter((f) => f.col === 6).map((field) => (
            <div key={field.name} className="sm:col-span-6">
              <Input {...field} value={form[field.name]} onChange={handleChange} error={errors[field.name]} />
            </div>
          ))}
          {FIELDS.filter((f) => f.col === 12).map((field) => (
            <div key={field.name} className="sm:col-span-12">
              <Input {...field} value={form[field.name]} onChange={handleChange} error={errors[field.name]} />
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Button type="submit" variant="solid" size="full" disabled={status === "loading"}>
            {status === "loading" ? "Enviando..." : "Enviar Mensaje"}
          </Button>
        </div>

        {status === "success" && (
          <p className="mt-4 text-center text-theme-success text-sm font-medium">
            Su mensaje ha sido enviado con éxito. Gracias por contactarme.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-center text-theme-error text-sm font-medium">
            Hubo un error al enviar. Intente nuevamente.
          </p>
        )}
      </form>
    </Section>
  );
}
