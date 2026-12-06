# Control de Gastos Personales

**Gastos** es una Progressive Web App (PWA) para registrar ingresos y gastos, consultar movimientos y administrar las finanzas personales desde una interfaz moderna y adaptable.

La aplicación permite conservar datos localmente, sincronizarlos con Firebase y utilizarse sin conexión en dispositivos compatibles.

**Aplicación publicada:** https://pwacontroldegastos.web.app

---

## Funcionalidades

- Registro de ingresos y gastos.
- Consulta del historial de movimientos.
- Resumen de ingresos, gastos y saldo disponible.
- Definición y seguimiento de presupuesto mensual.
- Inicio de sesión con Google y modo anónimo.
- Captura y asociación de fotografías.
- Sincronización de datos con Firebase Firestore.
- Funcionamiento offline mediante caché persistente e IndexedDB.
- Instalación como aplicación en dispositivos compatibles.
- Avisos automáticos cuando hay una nueva versión disponible.
- Diseño adaptable para móvil y escritorio.

---

## Tecnologías utilizadas

- React 19
- Vite 8
- React Router
- Firebase Authentication
- Firebase Firestore
- IndexedDB e `idb`
- Cloudinary
- Bootstrap 5
- vite-plugin-pwa y Workbox
- ESLint

---

## Requisitos

- Node.js 20 o superior
- npm
- Git
- Cuenta de Firebase, si se desea utilizar una configuración propia

---

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/clary0/PWA_control_gastos.git
cd PWA_control_gastos
```

2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=https://dummyjson.com
```

4. Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre en el navegador la dirección que muestre Vite, normalmente `http://localhost:5173`.

---

## Configuración de Firebase

La configuración de Firebase se encuentra en `src/config/firebase.js`.

Para conectar el proyecto con otra cuenta de Firebase:

1. Crea una aplicación web desde Firebase Console.
2. Copia las credenciales de configuración.
3. Sustituye los valores actuales en `firebaseConfig`.
4. Activa Google como proveedor de autenticación.
5. Crea una base de datos Firestore.
6. Publica las reglas contenidas en `firestore.rules`.

---

## Configuración de Cloudinary

La carga de imágenes utiliza Cloudinary y se configura en `src/config/cloudinary.js`.

Define el nombre de tu cuenta (`CLOUD_NAME`) y un upload preset (`UPLOAD_PRESET`) habilitado para cargas sin firma.

---

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la compilación de producción en `dist` |
| `npm run preview` | Previsualiza la compilación local |
| `npm run lint` | Ejecuta el análisis de ESLint |

---

## Compilación y despliegue

Genera la versión de producción:

```bash
npm run build
```

Para desplegar en Firebase Hosting:

```bash
firebase deploy --only hosting
```

Las reglas de Firestore se encuentran en `firestore.rules` y pueden desplegarse con:

```bash
firebase deploy --only firestore:rules
```

---

## Estructura del proyecto

```text
src/
├── components/   Componentes reutilizables
├── config/       Configuración de API, Firebase y Cloudinary
├── db/           Acceso a almacenamiento local
├── hooks/        Hooks personalizados
├── layouts/      Distribuciones generales
├── repositories/ Acceso y persistencia de datos
├── services/     Servicios HTTP
├── sesion/       Gestión de autenticación y sesión
├── views/        Pantallas principales
└── styles/       Estilos de la aplicación
```

---

## Progressive Web App

El proyecto incluye:

- Manifest configurado en `vite.config.js`.
- Service Worker generado por `vite-plugin-pwa`.
- Estrategia de navegación para funcionar como SPA sin conexión.
- Caché de recursos estáticos e imágenes externas.
- Iconos y soporte de instalación desde navegadores compatibles.
- Actualización controlada mediante notificación al usuario.

---

## Desarrollo

Antes de entregar cambios, se recomienda ejecutar:

```bash
npm run lint
npm run build
```

---

## Autor

Desarrollado por **Clara**.

- GitHub: https://github.com/clary0
- Proyecto académico de Desarrollo de Software Multiplataforma

---

**Gastos — Organiza tus finanzas y controla tus movimientos.**
