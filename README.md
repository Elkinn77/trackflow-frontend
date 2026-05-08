# TrackFlow 📦 — Sistema de Logística y Rastreo

> Frontend React profesional para gestión y rastreo de paquetes en tiempo real.  
> Stack: React 18 + Vite + React Router + Axios + React Leaflet + Tailwind CSS

---

## 📁 Estructura del proyecto

```
trackflow/
├── public/
├── src/
│   ├── assets/               # Imágenes, íconos estáticos
│   ├── components/
│   │   ├── Navbar.jsx        # Barra de navegación
│   │   ├── Footer.jsx        # Pie de página
│   │   ├── PaqueteForm.jsx   # Formulario de registro
│   │   ├── PaquetesTable.jsx # Tabla con filtros y acciones
│   │   ├── MapaRepartidores.jsx  # Mapa admin con todos los repartidores
│   │   ├── FormularioRastreo.jsx # Input de búsqueda por guía
│   │   ├── EstadoPaquete.jsx     # Card + timeline de estado
│   │   └── MapaRastreo.jsx       # Mapa de ubicación de paquete
│   ├── data/
│   │   └── mockData.js       # Todos los datos de prueba
│   ├── hooks/
│   │   └── usePaquetes.js    # Hook personalizado (CRUD + stats)
│   ├── pages/
│   │   ├── AdminDashboard.jsx  # Panel de administración
│   │   └── PaginaRastreo.jsx   # Página pública de rastreo
│   ├── services/
│   │   └── paquetesService.js  # Capa de servicios (Axios)
│   ├── App.jsx               # React Router + layout global
│   ├── main.jsx              # Entry point
│   └── index.css             # Estilos globales + Tailwind
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Instalación y ejecución

### 1. Clonar o descomprimir el proyecto
```bash
cd trackflow
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar en desarrollo
```bash
npm run dev
```
Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### 4. Build para producción
```bash
npm run build
```

### 5. Preview del build
```bash
npm run preview
```

---

## 🗺️ Rutas de la aplicación

| Ruta | Descripción |
|------|-------------|
| `/admin` | Panel de administración completo |
| `/rastreo` | Página pública de rastreo por guía |

---

## 🎯 Funcionalidades implementadas

### Panel Admin (`/admin`)
- ✅ **Estadísticas** — Total, pendientes, en ruta, entregados
- ✅ **PaqueteForm** — Registro con validaciones + limpiar formulario
- ✅ **PaquetesTable** — Filtros por estado, búsqueda, cambio de estado
- ✅ **MapaRepartidores** — Mapa interactivo con marcadores + popups

### Rastreo Público (`/rastreo`)
- ✅ **FormularioRastreo** — Input de guía con sugerencias rápidas
- ✅ **EstadoPaquete** — Card + timeline con colores según estado
- ✅ **MapaRastreo** — Mapa con ubicación del paquete + popup

---

## 🧪 Datos de prueba (guías disponibles)

```
TRK-001-2024  → Estado: En ruta
TRK-002-2024  → Estado: Pendiente
TRK-003-2024  → Estado: Entregado
TRK-004-2024  → Estado: En ruta
TRK-005-2024  → Estado: Pendiente
```

---

## 📤 Subir a GitHub

```bash
# 1. Inicializar repositorio
git init
git add .
git commit -m "feat: TrackFlow logistics frontend"

# 2. Crear repo en GitHub (github.com/new)
# 3. Conectar y subir
git remote add origin https://github.com/TU_USUARIO/trackflow.git
git branch -M main
git push -u origin main
```

---

## ☁️ Desplegar en Vercel

### Opción A — Desde la interfaz web
1. Ve a [vercel.com](https://vercel.com) y crea una cuenta
2. Clic en **"New Project"**
3. Importa tu repositorio de GitHub
4. Vercel detecta Vite automáticamente
5. Clic en **"Deploy"** — ¡listo en ~1 minuto!

### Opción B — Desde la terminal
```bash
# Instalar CLI de Vercel
npm i -g vercel

# Desplegar
vercel

# Seguir las instrucciones del CLI
# Para producción:
vercel --prod
```

---

## 🔧 Variables de entorno (opcional)

Crea `.env.local` para conectar a un backend real:
```env
VITE_API_URL=https://tu-backend.com/api
```

---

## 🎨 Diseño

- **Tema**: Dark industrial con acentos naranja y azul
- **Fuentes**: Syne (títulos) · DM Sans (cuerpo) · JetBrains Mono (códigos)
- **Responsive**: Mobile-first, funciona en celular, tablet y desktop
- **Animaciones**: Fade-in, slide-up, pulse para indicadores en vivo

---

## 📦 Dependencias principales

| Paquete | Versión | Uso |
|---------|---------|-----|
| react | 18.x | UI framework |
| react-router-dom | 6.x | Navegación SPA |
| axios | 1.x | Peticiones HTTP |
| react-leaflet | 4.x | Mapas interactivos |
| leaflet | 1.9.x | Motor de mapas |
| tailwindcss | 3.x | Estilos utility-first |
| vite | 5.x | Build tool |

---

Desarrollado con ❤️ para el curso de Ingeniería Web · TrackFlow v1.0
