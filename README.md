# 🚀 Angular JSONPlaceholder Client

Aplicación desarrollada en **Angular 12** que consume la API de **JSONPlaceholder** para visualizar publicaciones utilizando una arquitectura modular, escalable y orientada a buenas prácticas.

---

## ⚙️ Requisitos del sistema

Antes de ejecutar el proyecto, asegúrate de tener instalado lo siguiente:

- 📦 **Node.js:** `v14.x` o `v16.x` *(Preferiblemente `v14.21.3`)*
- 📦 **npm:** `v6+`
- 🅰️ **Angular CLI:** `v12.x`

---

## 🔍 Verificar versiones instaladas

Ejecuta los siguientes comandos en la terminal:

```bash
node -v
npm -v
ng version
```

---

## 🚀 Instalación del proyecto

### 1️⃣ Clonar el repositorio

```bash
git clone <URL_DEL_REPO>
cd angular-jsonplaceholder-client
```

### 2️⃣ Instalar dependencias

```bash
npm install
```

---

## ▶️ Ejecutar el proyecto

```bash
ng serve
```

Luego abre en tu navegador:

```bash
http://localhost:4200
```

---

## 🧠 Arquitectura del proyecto

El proyecto sigue una arquitectura modular orientada a escalabilidad y mantenibilidad.

### 🧩 Core Module

Contiene:

- Interceptores HTTP
- Configuración global
- Servicios singleton

### 🔁 Shared Module

Incluye:

- Pipes reutilizables
- Componentes compartidos
- Utilidades comunes

### 📦 Feature Module (Posts)

Módulo lazy loaded encargado de:

- Gestión de publicaciones
- Consumo de API
- Routing independiente

### 🌐 Services

Encapsulan la comunicación con la API REST utilizando `HttpClient`.

---

## ⚙️ Características principales

- 🔐 HTTP Interceptors *(Auth + Headers)*
- ⚡ Lazy Loading
- 🧪 Pipe personalizado *(Day Pipe)*
- 📡 Consumo de API REST
- 🧱 Arquitectura modular tipo producción
- 🧭 Routing modular
- 📂 Separación de responsabilidades

---

## 🛠️ Tecnologías utilizadas

- 🅰️ Angular 12
- ⚡ TypeScript
- 🔄 RxJS
- 🌐 HttpClient
- 🎨 SCSS

---

## 📁 Estructura del proyecto

```bash
src/
├── app/
│   ├── core/
│   ├── shared/
│   ├── posts/
│   ├── app-routing.module.ts
│   └── app.module.ts
├── assets/
├── environments/
```

---

## 📡 API utilizada

El proyecto consume la API pública:

- 🌐 https://jsonplaceholder.typicode.com/

---

## 👨‍💻 Buenas prácticas implementadas

- Arquitectura modular
- Lazy loading por funcionalidades
- Separación de capas
- Reutilización de componentes
- Centralización de servicios
- Manejo de interceptores HTTP
- Escalabilidad orientada a proyectos enterprise

---

## 📄 Licencia

Este proyecto es únicamente con fines educativos y de demostración técnica.
