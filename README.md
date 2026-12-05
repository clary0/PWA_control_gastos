💚 Control de Gastos Personales

Gastos es una Progressive Web App (PWA) diseñada para ayudar a las personas a administrar sus finanzas personales de manera sencilla e intuitiva. Permite registrar ingresos y gastos, consultar movimientos y visualizar un resumen del estado financiero.

La aplicación está desarrollada con React y Vite, e integra Firebase para la autenticación y el almacenamiento de información. Además, incorpora funcionalidades PWA que permiten acceder a la aplicación incluso cuando no hay conexión a Internet.

## ✨ Características principales

- **Registro de movimientos:** permite registrar ingresos y gastos indicando concepto, cantidad y fecha.
- **Resumen financiero:** muestra el total de ingresos, gastos y dinero disponible.
- **Historial de movimientos:** permite consultar los registros realizados.
- **Autenticación:** inicio de sesión mediante Google y autenticación anónima con Firebase.
- **Funcionamiento offline:** permite consultar y trabajar con información disponible sin conexión, mediante almacenamiento local.
- **Sincronización:** utiliza Firebase Firestore para mantener actualizada la información.
- **Instalación como aplicación:** permite instalarse en dispositivos compatibles sin necesidad de pasar por una tienda de aplicaciones.
- **Actualizaciones:** notifica al usuario cuando existe una nueva versión disponible.
- **Captura de fotografías:** permite asociar fotografías a determinados movimientos.
- **Diseño adaptable:** interfaz responsive para dispositivos móviles y computadoras.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso 

| React | Desarrollo de interfaces 
| Vite | Herramienta de desarrollo y compilación 
| JavaScript | Lógica de la aplicación 
| Bootstrap | Diseño y estilos 
| Bootstrap Icons | Iconografía 
| Firebase Authentication | Autenticación de usuarios 
| Firebase Firestore | Almacenamiento y sincronización de datos
| IndexedDB | Almacenamiento local 
| DummyJSON | Consumo de API externa
| Cloudinary | Servicio de almacenamiento de imágenes (integración opcional)

## 📋 Requisitos previos

Para ejecutar el proyecto localmente necesitas:

- Node.js
- npm
- Git
- Un navegador web actualizado.

## 🚀 Instalación y ejecución

**1. Clonar el repositorio**

```bash
git clone https://github.com/clary0/PWA_control_gastos.git
```

**2. Entrar al directorio del proyecto**

```bash
cd PWA_control_gastos
```

**3. Instalar las dependencias**

```bash
npm install
```

**4. Configurar las variables de entorno**

Crear un archivo `.env` en la raíz del proyecto y configurar la dirección de la API:

```env
VITE_API_URL=https://dummyjson.com
```

También es necesario configurar las credenciales de Firebase de acuerdo con la configuración del proyecto.

**5. Ejecutar la aplicación**

```bash
npm run dev
```

Vite iniciará el servidor de desarrollo y mostrará la dirección local para acceder a la aplicación.

## 📦 Compilación del proyecto

Para generar la versión de producción:

```bash
npm run build
```

Los archivos optimizados se generan dentro de la carpeta `dist`.

Para comprobar el resultado de la compilación localmente:

```bash
npm run preview
```

## 🌐 Despliegue

La aplicación se encuentra publicada mediante **Firebase Hosting**.

Puedes acceder a ella desde el siguiente enlace:

🔗 https://pwacontroldegastos.web.app

## 📱 Progressive Web App (PWA)

Gastos incorpora características de una Progressive Web App:

- Manifest para definir la información y apariencia de la aplicación.
- Service Worker para gestionar recursos y funcionamiento offline.
- Instalación desde navegadores compatibles.
- Almacenamiento local mediante IndexedDB.
- Notificaciones de actualización de versiones.

## 👩‍💻 Autora

Proyecto desarrollado como parte de la formación académica de **Desarrollo de Software Multiplataforma** en la Universidad Tecnológica de la Selva.

**GitHub:** [clary0](https://github.com/clary0)



💚 **Gastos – Organiza tus finanzas, controla tus movimientos y administra mejor tu dinero.**
