<a name="readme-top"></a>

# 2. Esquema de la Base de Datos (Cloud Firestore)

Este documento describe la estructura de datos NoSQL utilizada en Cloud Firestore, que sirve como la base de datos principal para el Proyecto Abogado.

## 2.1. Modelo Lógico de Colecciones

Firestore organiza los datos en colecciones de documentos. Los documentos contienen campos y pueden anidar otras colecciones (sub-colecciones).

-   `usuarios`: Almacena la información extendida de todos los usuarios (clientes y abogados).
-   `servicios`: Catálogo de los servicios legales ofrecidos por el bufete.
-   `casos`: Contiene la información principal de cada caso legal. Este es el núcleo del portal de cliente.
    -   `eventos` (sub-colección): Historial de eventos (timeline) para un caso específico.
    -   `documentos` (sub-colección): Referencias a archivos subidos para un caso.
    -   `mensajes` (sub-colección): Historial de la conversación para un caso.
-   `mail`: Colección utilizada como "cola". Crear un documento aquí dispara una Cloud Function para enviar un correo.
-   `contadores`: Utilidad para generar IDs secuenciales (ej. para los casos).

## 2.2. Diccionario de Datos

### Colección: `usuarios`
*El ID del documento es el `uid` proporcionado por Firebase Authentication.*

| Campo | Tipo de Dato | Descripción |
| :--- | :--- | :--- |
| `usr_nom` | String | Nombre y apellido del usuario. |
| `usr_dni` | Number | Documento Nacional de Identidad del usuario. |
| `usr_email`| String | Correo electrónico (debe coincidir con el de Auth). |
| `rol` | String | Define el rol del usuario ("cliente" o "abogado"). |
| `usr_img` | String | URL a la imagen de perfil del usuario. |

### Colección: `casos`
*El ID del documento es un ID personalizado generado (ej. `C20250001`).*

| Campo | Tipo de Dato | Descripción |
| :--- | :--- | :--- |
| `cliente_dni` | Number | DNI del usuario cliente al que pertenece el caso. |
| `abogado_dni` | Number | DNI del usuario abogado asignado al caso (puede ser `null`). |
| `caso_titulo`| String | Título descriptivo del caso. |
| `caso_estado`| String | Estado actual del caso ("Activo", "En revisión", "Cerrado"). |
| `fecha_creacion`| Timestamp | Fecha y hora en que se creó el documento del caso. |

### Sub-colección: `casos/{casoId}/eventos`
*El ID del documento es autogenerado por Firestore.*

| Campo | Tipo de Dato | Descripción |
| :--- | :--- | :--- |
| `evento_descripcion`| String | Texto que describe el hito o evento. |
| `fecha_evento` | Timestamp | Fecha y hora en que ocurrió el evento. |
| `creado_por_dni` | Number | DNI del usuario que generó el evento (opcional). |

<p align="right">(<a href="#readme-top">volver a arriba</a>)</p>