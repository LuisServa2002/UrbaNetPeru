# UrbanetPeru - Inventario de Archivos

Este documento resume los archivos actuales del proyecto y su funcion principal.

## Nota

- Se listan los archivos del proyecto, excluyendo carpetas generadas como `node_modules`, `dist` y `.vite`.
- `backend/.env` se incluye solo como referencia funcional; contiene configuracion sensible local y no deberia compartirse.

## Raiz del proyecto

- `README.md`: README heredado del template original; hoy no describe correctamente la arquitectura real `frontend` + `backend`.
- `PROJECT_FILES.md`: inventario general del proyecto y explicacion breve de cada archivo.

## Backend

- `backend/.env`: variables locales de ejecucion del backend, incluyendo puerto, MongoDB Atlas, JWT y URL del cliente.
- `backend/.env.example`: plantilla segura para recrear las variables de entorno del backend.
- `backend/.gitignore`: define archivos y carpetas del backend que no deben versionarse.
- `backend/index.js`: punto de entrada de Express; carga variables de entorno, conecta MongoDB, configura CORS y monta rutas.
- `backend/package.json`: dependencias, metadatos y scripts del backend.
- `backend/package-lock.json`: bloqueo exacto de versiones instaladas para el backend.

### Configuracion

- `backend/config/db.js`: conexion a MongoDB Atlas mediante Mongoose.

### Middleware

- `backend/middleware/auth.js`: valida el JWT recibido en el header `Authorization`.

### Modelos

- `backend/models/User.js`: esquema Mongoose para usuarios ciudadanos o municipales.
- `backend/models/Report.js`: esquema Mongoose para reportes urbanos con estado, prioridad, ubicacion e imagenes.

### Rutas

- `backend/routes/auth.js`: endpoints de registro e inicio de sesion.
- `backend/routes/reports.js`: endpoints para crear, listar, actualizar y eliminar reportes.

## Frontend

- `frontend/.env.example`: plantilla de variables del frontend; ahora incluye `VITE_API_URL` para apuntar al backend.
- `frontend/.gitignore`: define archivos y carpetas del frontend que no deben versionarse.
- `frontend/index.html`: contenedor HTML base usado por Vite.
- `frontend/metadata.json`: metadatos generales del proyecto frontend.
- `frontend/package.json`: scripts y dependencias del frontend React/Vite.
- `frontend/package-lock.json`: bloqueo exacto de versiones instaladas para el frontend.
- `frontend/README.md`: README propio del frontend, heredado del template base.
- `frontend/tsconfig.json`: configuracion de TypeScript para el frontend.
- `frontend/vite.config.ts`: configuracion de Vite para desarrollo y build.

### Entrada y enrutamiento

- `frontend/src/main.tsx`: arranque de React y renderizado del componente principal.
- `frontend/src/App.tsx`: define las rutas de autenticacion, flujo ciudadano y flujo municipal.
- `frontend/src/index.css`: estilos globales del frontend.

### Utilidades

- `frontend/src/utils/api.js`: capa centralizada para llamadas al backend; contiene auth y operaciones de reportes.
- `frontend/src/utils/storage.js`: acceso a `localStorage` para usuario autenticado y reportes locales.

### Componentes compartidos

- `frontend/src/components/Common.jsx`: componentes UI reutilizables como `Badge`, `Header`, tarjetas y mapa mock.
- `frontend/src/components/ProtectedRoute.jsx`: protege rutas segun autenticacion y rol.

### Componentes municipales

- `frontend/src/components/Municipal/FiltersPanel.jsx`: filtros de visualizacion para reportes municipales.
- `frontend/src/components/Municipal/MonthSelector.jsx`: selector de mes para analisis o dashboards.
- `frontend/src/components/Municipal/MunicipalDashboardView.jsx`: composicion principal visual del dashboard municipal.
- `frontend/src/components/Municipal/MunicipalMap.jsx`: mapa o vista geografica para incidencias municipales.
- `frontend/src/components/Municipal/MunicipalReports.jsx`: contenedor de reportes en la vista municipal.
- `frontend/src/components/Municipal/MunicipalStats.jsx`: resumen de metricas y KPIs municipales.
- `frontend/src/components/Municipal/ReportModal.jsx`: modal de detalle para inspeccionar un reporte.
- `frontend/src/components/Municipal/ReportsTable.jsx`: tabla de reportes para gestion administrativa.

### Datos

- `frontend/src/data/mockReports.js`: dataset mock usado para poblar vistas cuando no se consume backend real o para prototipado.

### Paginas

- `frontend/src/pages/Login.jsx`: pantalla de inicio de sesion para usuarios vecinos y municipales.
- `frontend/src/pages/Register.jsx`: pantalla de registro ciudadano.
- `frontend/src/pages/CitizenHome.jsx`: inicio del flujo ciudadano tras autenticarse.
- `frontend/src/pages/ReportPothole.jsx`: formulario para reportar incidencias con foto, categoria y ubicacion.
- `frontend/src/pages/Processing.jsx`: pantalla intermedia posterior al envio de un reporte.
- `frontend/src/pages/Confirmation.jsx`: confirmacion final luego de registrar una incidencia.
- `frontend/src/pages/MyReports.jsx`: historial o listado de reportes del ciudadano autenticado.
- `frontend/src/pages/MunicipalDashboard.jsx`: entrada principal del panel municipal.

## Observaciones rapidas

- El frontend estaba usando URLs hardcodeadas al puerto `5000`; ahora quedo centralizado para usar `VITE_API_URL` y por defecto `http://localhost:5001/api`.
- La conexion con MongoDB Atlas funciona correctamente desde el backend.
