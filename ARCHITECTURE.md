# Arquitectura del Proyecto UrbanetPeru

## 1) Estilo arquitectonico

Arquitectura **cliente-servidor** separada en dos capas principales:

- **Frontend**: SPA en React + Vite.
- **Backend**: API REST en Express.

Persistencia en **MongoDB Atlas** usando Mongoose.

## 2) Componentes principales

### Frontend (`frontend/`)

- Router principal: `src/App.tsx`
- Paginas:
  - autenticacion: `src/pages/Login.jsx`, `src/pages/Register.jsx`
  - flujo ciudadano: `CitizenHome`, `ReportPothole`, `MyReports`, `Processing`, `Confirmation`
  - flujo municipal: `MunicipalDashboard`
- Capa de acceso API: `src/utils/api.js`
- Estado de sesion local: `src/utils/storage.js` (localStorage)
- Componentes reutilizables UI: `src/components/*`

### Backend (`backend/`)

- Entrada de servidor: `index.js`
- Conexion de BD: `config/db.js`
- Rutas:
  - auth: `routes/auth.js`
  - reportes: `routes/reports.js`
- Middleware de seguridad:
  - JWT: `middleware/auth.js`
- Modelos de dominio:
  - usuario: `models/User.js`
  - reporte: `models/Report.js`

### Base de datos (MongoDB Atlas)

Colecciones esperadas:

- `users`
- `reports`

## 3) Flujo funcional (alto nivel)

1. Usuario se registra/inicia sesion desde frontend.
2. Backend valida credenciales, genera JWT y devuelve `user + token`.
3. Frontend guarda sesion en `localStorage`.
4. Frontend consume endpoints protegidos enviando `Authorization: Bearer <token>`.
5. Backend valida JWT con middleware y opera sobre MongoDB.

## 4) Vista por capas

- **Presentacion (UI)**: paginas y componentes React.
- **Aplicacion (cliente)**: utilitarios de API y manejo de sesion.
- **Aplicacion (servidor)**: rutas y middleware de negocio.
- **Dominio/Persistencia**: modelos Mongoose y MongoDB Atlas.

## 5) Seguridad y configuracion

- Variables sensibles en `.env` (no versionar secretos reales).
- Control de acceso basado en rol (`vecino`, `municipal`) en frontend y payload JWT.
- CORS configurado con `CLIENT_URL`.

## 6) Puertos y entorno local

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5001`
- URL base frontend hacia backend: `VITE_API_URL=http://localhost:5001/api`

## 7) Diagrama textual

`React (Vite)` -> `fetch /api/*` -> `Express Routes` -> `Auth Middleware (JWT)` -> `Mongoose Models` -> `MongoDB Atlas`

## 8) Siguientes mejoras arquitectonicas recomendadas

- Agregar capa `controllers/services` en backend para separar rutas de logica.
- Centralizar manejo de errores en middleware global de Express.
- Migrar autenticacion y usuario a store global en frontend (Context o estado dedicado).
- Agregar validaciones formales de entrada (por ejemplo Zod/Joi) en API.
