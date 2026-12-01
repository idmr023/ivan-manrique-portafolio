<a name="readme-top"></a>

# 1. Arquitectura del Sistema

Este documento detalla la arquitectura general, el stack tecnológico y la estrategia de despliegue para el **Proyecto Abogado**. La arquitectura ha sido diseñada para ser moderna, escalable y mantenible, siguiendo un patrón de desarrollo desacoplado.

## 1.1. Patrón Arquitectónico: Monorepo Desacoplado

El proyecto está estructurado como un **monorepo**, conteniendo dos sub-proyectos principales en un solo repositorio de Git:

-   **/front-end/**: Una Aplicación de Página Única (SPA) construida con React, responsable de toda la interfaz y experiencia de usuario.
-   **/back-end/**: Un servidor de Node.js que expone una API RESTful con Express.js y contiene la lógica de negocio y las funciones serverless.

Esta separación permite el desarrollo, prueba y despliegue independiente de cada parte, al tiempo que facilita la gestión del código en un único lugar.

## 1.2. Stack Tecnológico

| Capa | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Frontend** | React (con Vite) | Construcción de la interfaz de usuario interactiva. |
| | Tailwind CSS | Estilización rápida y consistente de la UI. |
| | React Router | Gestión de rutas del lado del cliente. |
| | Firebase SDK | Conexión directa y segura a los servicios de Firebase. |
| **Backend** | Node.js / Express.js | Creación de la API REST para funcionalidades específicas (ej. Chatbot). |
| | Firebase Admin SDK | Acceso con privilegios de administrador a los servicios de Firebase. |
| **Base de Datos** | Cloud Firestore | Base de datos NoSQL, escalable y en tiempo real para todos los datos de la aplicación. |
| **Autenticación** | Firebase Authentication | Gestión completa y segura del registro e inicio de sesión de usuarios. |
| **Almacenamiento** | Firebase Storage | Almacenamiento de archivos subidos por los usuarios (ej. documentos de casos). |
| **Serverless** | Firebase Cloud Functions | Ejecución de lógica de backend en respuesta a eventos (ej. envío de correos). |
| **IA** | LangChain / OpenAI | Orquestación y ejecución de la lógica del asistente virtual. |

## 1.3. Diagrama de Arquitectura Conceptual

![Diagrama de Arquitectura](https://i.imgur.com/example.png)  <!-- Reemplaza con una URL a un diagrama si lo creas -->

El flujo de la aplicación se puede resumir de la siguiente manera:
1.  El **Usuario** interactúa con la aplicación de **React** desplegada en Vercel.
2.  Para la autenticación y la mayoría de las operaciones de datos (CRUD), el frontend se comunica directamente con los servicios de **Firebase (Auth, Firestore, Storage)**.
3.  Para funcionalidades específicas que requieren lógica segura o pesada (como el chatbot), el frontend realiza llamadas a la **API de Express.js**.
4.  Ciertas acciones en Firestore (como la creación de un documento en la colección `mail`) disparan una **Cloud Function** que ejecuta una tarea de backend, como enviar un correo.

## 1.4. Estrategia de Despliegue

-   **Frontend:** La aplicación de React (`front-end`) está desplegada en **Vercel**. Vercel está configurado para usar `front-end` como el "Root Directory", manejando la construcción y el despliegue automático en cada `push` a la rama `main`.
-   **Backend (Funciones):** La lógica serverless (`functions`) se despliega en **Firebase Cloud Functions** mediante el CLI de Firebase (`firebase deploy`).
-   **Base de Datos y Configuración:** Firestore y otros servicios de Firebase se gestionan directamente desde la Consola de Firebase. Las reglas de seguridad se despliegan para proteger los datos.

<p align="right">(<a href="#readme-top">volver a arriba</a>)</p>