<a name="readme-top"></a>

# 3. Documentación de la API REST

La API del backend está construida con Node.js y Express.js y sirve para gestionar la lógica de negocio que no se puede o no se debe ejecutar en el cliente. La URL base para todas las rutas es `/api`.

## Autenticación (`/api/auth`)

Gestiona el registro e inicio de sesión. La lógica principal se apoya en Firebase Authentication, pero estos endpoints manejan la creación de documentos adicionales en Firestore.

### `POST /auth/signup`
Registra un nuevo usuario en Firebase Auth y crea su perfil en Firestore.

-   **Body (JSON):**
    ```json
    {
      "name": "Nombre Completo",
      "dni": "12345678",
      "email": "correo@ejemplo.com",
      "password": "una_contraseña_segura"
    }
    ```
-   **Respuesta Exitosa (201):** `{"message": "Usuario registrado con éxito"}`
-   **Respuesta de Error (409):** `{"message": "El DNI o el correo ya están registrados."}`

### `POST /auth/login`
Autentica a un usuario contra Firebase Auth y devuelve su perfil de Firestore.

-   **Body (JSON):**
    ```json
    {
      "email": "correo@ejemplo.com",
      "password": "la_contraseña"
    }
    ```
-   **Respuesta Exitosa (200):**
    ```json
    {
      "status": "Exito",
      "user": { "usr_dni": 12345678, "usr_nom": "Nombre Completo", ... }
    }
    ```
-   **Respuesta de Error (401):** `{"status": "Falla", "message": "Correo o contraseña incorrectos."}`

---

## Casos (`/api/casos`)

Gestiona la obtención de datos de los casos legales.

### `GET /casos/list/:dni`
Devuelve una lista de todos los casos asociados a un DNI de cliente, enriquecida con el nombre del abogado.

-   **Parámetros de URL:**
    -   `dni`: El DNI del cliente.
-   **Respuesta Exitosa (200):**
    ```json
    [
      {
        "id": "C20250001",
        "caso_titulo": "Divorcio de mutuo acuerdo",
        "caso_estado": "Activo",
        "nombre_abogado": "Roberto Perez"
      }
    ]
    ```

### `GET /casos/:caso_id`
Devuelve el detalle completo de un caso específico, incluyendo sub-colecciones.

-   **Parámetros de URL:**
    -   `caso_id`: El ID del caso (ej. "C20250001").
-   **Respuesta Exitosa (200):**
    ```json
    {
      "id": "C20250001",
      "caso_titulo": "Divorcio de mutuo acuerdo",
      "timeline": [ { "evento_descripcion": "...", ... } ],
      "documentos": [ { "nombre_archivo": "...", ... } ],
      "mensajes": [ { "contenido_mensaje": "...", ... } ]
    }
    ```
-   **Respuesta de Error (404):** `{"message": "Caso no encontrado"}`

---

## Chat (`/api/chat`)

### `POST /chat`
Recibe una pregunta y la procesa con el asistente de IA (LangChain).

-   **Body (JSON):**
    ```json
    {
      "pregunta": "¿Cuál es su horario de atención?"
    }
    ```
-   **Respuesta Exitosa (200):**
    ```json
    {
      "respuesta": "Nuestro horario de atención es de Lunes a Viernes..."
    }
    ```

<p align="right">(<a href="#readme-top">volver a arriba</a>)</p>