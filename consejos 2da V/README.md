# Consejos Dinámicos V2 🏛️🤖

> **Plataforma Full-Stack de Gobierno Corporativo Automatizado para PYMEs y Altos Directivos (C-Suite)**  
> Desarrollado con **Node.js / Express + Base de Datos SQLite** en el Backend y **React con TypeScript + Vite** en el Frontend.

---

## 🌟 Novedades de la Versión 2.0 (V2)

1. **Arquitectura Full-Stack desacoplada:**
   - **Backend REST API** en Node.js y Express con persistencia relacional en SQLite.
   - **Frontend React 18 con TypeScript**, tipado estricto y Vite para recarga instantánea.
2. **Modo Híbrido Resiliente:**
   - El cliente web detecta automáticamente la conexión con el servidor SQLite (`🟢 Backend SQLite`). Si el servidor no está corriendo, activa transparentemente el almacenamiento local (`🟡 Modo Autónomo`), garantizando disponibilidad ininterrumpida.
3. **Simulador de Google Meet & Agente Secretario en Vivo:**
   - Simulación de intervenciones en directo, transcripción en tiempo real y redacción automática de Actas Formales alineadas a lineamientos de la **OECD** y el **Código de Mejores Prácticas del CCE**.
4. **Matriz Kanban de Compromisos:**
   - Flujo de acuerdos por columnas (*Por Iniciar, En Proceso, Completado, Vencido/Riesgo*) con cálculo dinámico del índice de cumplimiento.
5. **Certificaciones Criptográficas C-Suite:**
   - Emisión y validación de diplomas de reconocimiento institucional para consejeros que alcanzan el hito de 5 asesorías.

---

## 🚀 Cómo Ejecutar la Aplicación

### 1. Iniciar el Servidor Backend (Express + SQLite)
Abre una terminal en la carpeta del servidor:
```bash
cd "c:\Users\Usuario\Proyectos\consejos 2da V\server"
npm install
npm start
```
*El servidor iniciará en `http://localhost:3001`.*

### 2. Iniciar el Frontend (React + TypeScript con Vite)
Abre otra terminal en la carpeta del cliente:
```bash
cd "c:\Users\Usuario\Proyectos\consejos 2da V\client"
npm install
npm run dev
```
*Abre tu navegador en `http://localhost:5173`.*

---

## 🌐 Despliegue en la Web (Vercel / Netlify)

El proyecto ya está preconfigurado con archivos `vercel.json` y `netlify.toml` para publicarlo gratis en la web:

### Opción A: Desplegar con Vercel (Recomendado)
1. Sube tu proyecto a GitHub (`https://github.com/genneraadvisors-byte/...`).
2. Ve a [vercel.com](https://vercel.com) e inicia sesión con GitHub.
3. Haz clic en **"Add New... > Project"** e importa este repositorio.
4. En la configuración del proyecto:
   - **Framework Preset:** Vite
   - **Root Directory:** `./client` (o déjalo en raíz, el archivo `vercel.json` raíz lo detecta automáticamente).
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Presiona **Deploy**. ¡En 60 segundos tendrás tu enlace público con SSL (ej. `https://consejos-dinamicos-v2.vercel.app`)!

### Opción B: Desplegar con Netlify
1. Ve a [netlify.com](https://netlify.com) y conecta tu repositorio.
2. Configura:
   - **Base directory:** `client`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Presiona **Deploy**. El archivo `client/netlify.toml` gestionará automáticamente el enrutamiento.

---

## 📂 Estructura del Código

```
consejos 2da V/
├── package.json                   # Scripts principales
├── README.md                      # Esta guía de uso
├── server/                        # Backend Node.js / Express
│   ├── package.json
│   ├── server.js                  # Endpoints de la API REST
│   ├── db.js                      # Motor de base de datos relacional
│   └── database.json              # Datos relacionales persistentes
└── client/                        # Frontend React + TypeScript
    ├── package.json
    ├── vite.config.ts             # Configuración Vite con proxy a :3001
    ├── tsconfig.json              # Tipado estricto de TypeScript
    ├── index.html                 # Shell HTML con tipografías Inter & Outfit
    └── src/
        ├── main.tsx               # Entrada React DOM
        ├── App.tsx                # Estado global y enrutamiento de vistas
        ├── index.css              # Sistema de diseño Obsidian & Gold
        ├── types/
        │   └── index.ts           # Interfaces TypeScript (Empresa, Consejero, etc.)
        ├── services/
        │   └── api.ts             # Cliente HTTP con fallback resiliente
        └── components/
            ├── Navbar.tsx         # Barra superior y selector de vistas
            ├── DashboardView.tsx  # KPIs y semáforo de auditoría
            ├── AdvisorsView.tsx   # Directorio C-Suite e hitos
            ├── BoardroomView.tsx  # Simulador Meet y redactor de actas
            ├── KanbanView.tsx     # Matriz de acuerdos y compromisos
            ├── AgentLabView.tsx   # Laboratorio interactivo de los 3 agentes
            └── Modals.tsx         # Modales de agenda, invitación y certificado
```

---

## 📡 Endpoints de la API REST (`server.js`)

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/health` | Estado del backend y base de datos |
| `GET` | `/api/stats` | KPIs ejecutivos y resumen de gobernanza |
| `GET` / `PUT` | `/api/empresa` | Perfil de la PYME y selección de plan (1, 3 o 5 consejeros) |
| `GET` / `POST` | `/api/consejeros` | Directorio de altos directivos (Pro-Bono / Pago) |
| `PUT` / `DELETE` | `/api/consejeros/:id` | Actualización o remoción de directivos |
| `GET` / `POST` | `/api/juntas` | Programación de sesiones de consejo |
| `GET` / `POST` | `/api/compromisos` | Matriz Kanban de acuerdos y fechas límite |
| `PUT` / `DELETE` | `/api/compromisos/:id` | Cambio de estado o eliminación de acuerdos |
| `POST` | `/api/certificados/emitir` | Emisión de certificado criptográfico C-Suite |
| `POST` | `/api/agents/recruiter/invite` | Token dinámico y post de LinkedIn |
| `POST` | `/api/agents/secretary/generate-minute` | Generación de Acta Formal de Consejo |
| `GET` | `/api/agents/auditor/audit-report` | Informe de riesgos y alertas de vencimiento |

---

## 🤖 Tríada de Agentes de IA

1. **Agente Reclutador (LinkedIn Agent):** Genera invitaciones únicas con token criptográfico y redacta comunicados de prensa ejecutivos.
2. **Agente Secretario (Minute & Governance Agent):** Ingesta transcripciones de Google Meet y genera Actas de Consejo con orden del día, síntesis y firmas institucionales.
3. **Agente Auditor (Action Tracker & Risk Auditor):** Monitorea plazos, evalúa compromisos en riesgo a 48h y calcula el índice de cumplimiento institucional.

---

Desarrollado bajo estándares de **Gobierno Corporativo OECD y CCE**.
