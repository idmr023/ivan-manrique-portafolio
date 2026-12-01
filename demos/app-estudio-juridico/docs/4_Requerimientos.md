<a name="readme-top"></a>

# 4. Requerimientos del Sistema

Este documento detalla los requerimientos funcionales y no funcionales que definen el comportamiento y la calidad de la aplicación **Proyecto Abogado**.

## 4.1. Requerimientos Funcionales (RF)

*Los requerimientos funcionales describen qué debe hacer el sistema.*

-   **RF-01: Autenticación de Usuarios:** El sistema debe permitir a los usuarios registrarse e iniciar sesión utilizando correo electrónico y contraseña.
-   **RF-02: Gestión de Roles:** El sistema debe diferenciar entre roles de "cliente" y "abogado", restringiendo el acceso a ciertas funcionalidades según el rol.
-   **RF-03: Catálogo de Servicios:** El sistema debe mostrar una lista de todos los servicios legales disponibles, obtenidos desde la base de datos.
-   **RF-04: Portal de Cliente:** Los usuarios con rol "cliente" deben tener acceso a un panel personal donde puedan ver una lista de sus casos asociados.
-   **RF-05: Detalle de Caso:** Al seleccionar un caso, el sistema debe mostrar una página con información detallada, incluyendo:
    -   Un historial de eventos (timeline).
    -   Una lista de documentos adjuntos con opción a descarga.
    -   Un panel de acciones para facilitar la comunicación y gestión.
-   **RF-06: Asistente Virtual:** El sistema debe proveer un chatbot capaz de responder preguntas frecuentes basándose en una base de conocimiento predefinida.
-   **RF-07: Formulario de Contacto:** El sistema debe permitir a los visitantes enviar consultas a través de un formulario. El envío debe ser gestionado de forma segura en el backend.

## 4.2. Requerimientos No Funcionales (RNF)

*Los requerimientos no funcionales describen cómo debe ser el sistema y definen sus atributos de calidad.*

-   **RNF-01: Seguridad:**
    -   Toda la comunicación entre el cliente y el servidor debe ser a través de HTTPS.
    -   Las contraseñas de los usuarios deben ser almacenadas de forma segura utilizando los mecanismos de Firebase Authentication.
    -   El acceso a los datos en Firestore debe estar protegido mediante Reglas de Seguridad, asegurando que un usuario solo pueda ver y modificar su propia información.
-   **RNF-02: Rendimiento:**
    -   El tiempo de carga inicial de la página no debe superar los 3 segundos en una conexión de banda ancha promedio.
    -   Las respuestas de la API y las consultas a Firestore deben completarse, en promedio, en menos de 1 segundo.
-   **RNF-03: Usabilidad y Accesibilidad:**
    -   La interfaz debe ser completamente responsiva, adaptándose a dispositivos móviles, tablets y de escritorio.
    -   El diseño debe seguir las guías de accesibilidad web (WCAG) para el contraste de color y la navegación por teclado.
-   **RNF-04: Compatibilidad:**
    -   La aplicación debe ser compatible con las últimas dos versiones de los principales navegadores: Google Chrome, Mozilla Firefox, Safari y Microsoft Edge.
-   **RNF-05: Escalabilidad:**
    -   La arquitectura serverless (Vercel y Firebase) debe ser capaz de manejar picos de tráfico sin degradar el rendimiento de la aplicación.

<p align="right">(<a href="#readme-top">volver a arriba</a>)</p>