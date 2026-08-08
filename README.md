# LinkUp App

Aplicación web de LinkUp para la gestión de portales cautivos WiFi. Tiene dos superficies: el **panel de administración**, donde se gestionan compañías, localidades, access points, portales, páginas de enlaces, conexiones, reportes y usuarios; y el **portal cautivo público**, que es el formulario que ve el usuario final al conectarse a la red y el que registra su conexión.

Consume la API REST de LinkUp. Este repositorio contiene únicamente el frontend.

## Stack

| Componente | Versión |
|------------|---------|
| Vue | 3.2 |
| TypeScript | 4.6 |
| Vite | 3.0 |
| Pinia | 2.0 |
| Vue Router | 4.1 |
| Tailwind CSS | 3.1 |
| axios | 0.27 |
| Chart.js / vue-chartjs | 3.8 / 4.1 |
| CKEditor 5 | 35.1 |
| Vuelidate | 2.0 |

Aplicación de página única (SPA) con `<script setup>`, enrutado en modo history y estado global en Pinia.

## Estructura

```
src/
├── assets/       Hojas de estilo, tipografias y utilidades de la plantilla
├── components/   Componentes reutilizables: formularios, iconos, graficos, loaders
├── config/       Instancia de axios y constantes de aplicacion
├── constants/    Catalogos estaticos: roles, plataformas, tipos de campo, fuentes
├── helpers/      Utilidades de autenticacion, imagenes y roles
├── hooks/        Composables
├── router/       Definicion de rutas por modulo y guard de navegacion
├── services/     Capa de acceso a la API
├── stores/       Estado global con Pinia
├── types/        Tipos de TypeScript
├── utils/        Funciones auxiliares
├── validations/  Reglas de validacion de cada formulario
└── views/        Vistas: admin/ (panel), auth/ (login), public/ (portal cautivo)
```

Los archivos estáticos servidos tal cual (logos e ilustraciones) están en `public/images/`.

## Requisitos previos

- [Node.js 16](https://nodejs.org/) y npm
- Una instancia de la API de LinkUp accesible
- El host desde el que esa API sirve los archivos estáticos que suben los usuarios

## Configuración

El archivo `.env` no está versionado. Antes de la primera ejecución hay que crearlo a partir de la plantilla incluida:

```bash
cp .env.example .env
```

Después completar los valores. Estas son todas las claves:

| Clave | Requerido | Descripción |
|-------|-----------|-------------|
| `VITE_APP_URL_API` | Sí | URL base de la API, sin barra final. El cliente HTTP le concatena `/v1` para formar la URL de cada endpoint. Ejemplo: `https://api.midominio.com` |
| `VITE_APP_URL` | Sí | URL base desde la que se sirven los archivos subidos por la aplicación —logos de compañía, imágenes de fondo de portal y fotos de perfil—, sin barra final. Corresponde a la carpeta pública de archivos estáticos que expone la API. Ejemplo: `https://archivos.midominio.com/media` |

> Vite resuelve las variables `VITE_*` en tiempo de build y las incrusta en el bundle generado. Cambiar cualquiera de estos valores exige volver a compilar; no se leen en tiempo de ejecución.

## Ejecución

```bash
npm install
npm run dev
```

El servidor de desarrollo queda disponible en `http://localhost:5173`.

## Build

```bash
npm run build
```

El script ejecuta primero el chequeo de tipos con `vue-tsc --noEmit` y después el empaquetado con Vite. El resultado queda en `dist/`.

Para servir localmente el contenido ya compilado:

```bash
npm run preview
```

> Los nombres de los archivos generados llevan un sufijo numérico aleatorio como mecanismo de cache-busting (`vite.config.ts`, apoyado en `src/utils/functions.ts`). Dos compilaciones del mismo código producen nombres de archivo distintos, lo cual es esperado.
