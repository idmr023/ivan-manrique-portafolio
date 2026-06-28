const nodemailer = require("nodemailer");

exports.enviarContacto = async (req, res) => {
  try {
    const { nombre, email, telefono, mensaje } = req.body;

    if (!nombre || !email || !mensaje) {
      return res.status(400).json({ error: "Nombre, email y mensaje son requeridos" });
    }

    const transporter = nodemailer.createTransport({
      service: process.env.SMTP_SERVICE || "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"Contacto Web" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || "abodaniel@yahoo.com",
      subject: `Consulta de ${nombre}${telefono ? " - " + telefono : ""}`,
      text: `Nombre: ${nombre}\nEmail: ${email}${telefono ? "\nTeléfono: " + telefono : ""}\n\nMensaje:\n${mensaje}`,
      replyTo: email,
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Mensaje enviado con éxito" });
  } catch (err) {
    console.error("Error enviando email:", err);
    res.status(500).json({ error: "Error al enviar el mensaje" });
  }
};
