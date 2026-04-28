# Plan de Archivos por Issue (Avance)

Este documento propone que archivos subir por cada issue mostrado en su avance.
La idea es facilitar commits/PRs pequenos, trazables y revisables.

## Criterio de uso

- **Obligatorio**: archivos que normalmente deben cambiar para cerrar el issue.
- **Opcional**: archivos que pueden cambiar segun implementacion puntual.
- Si un archivo no tuvo cambios reales, no lo suban solo por "relleno".

## URB-27 - Implementar pagina principal (EP-03 Frontend)

**Obligatorio**
- `frontend/src/pages/CitizenHome.jsx`
- `frontend/src/App.tsx`

**Opcional**
- `frontend/src/components/Common.jsx`
- `frontend/src/components/ProtectedRoute.jsx`
- `frontend/src/utils/storage.js`

## URB-28 - Implementar estilos CSS del sistema (EP-03 Frontend)

**Obligatorio**
- `frontend/src/index.css`

**Opcional**
- `frontend/src/pages/CitizenHome.jsx`
- `frontend/src/pages/Login.jsx`
- `frontend/src/pages/Register.jsx`
- `frontend/src/components/Common.jsx`
- `frontend/src/components/Municipal/*.jsx` (si ajustaron estilos de dashboard municipal)

## URB-29 - Implementar formulario de reporte de bache (EP-03 Frontend)

**Obligatorio**
- `frontend/src/pages/ReportPothole.jsx`
- `frontend/src/App.tsx`

**Opcional**
- `frontend/src/utils/api.js`
- `frontend/src/components/Common.jsx`

## URB-30 - Implementar validaciones basicas del formulario (EP-03 Frontend)

**Obligatorio**
- `frontend/src/pages/ReportPothole.jsx`

**Opcional**
- `frontend/src/utils/api.js`

## URB-31 - Implementar navegacion entre secciones con baches activo y resto deshabilitado (EP-03 Frontend)

**Obligatorio**
- `frontend/src/pages/CitizenHome.jsx`
- `frontend/src/App.tsx`

**Opcional**
- `frontend/src/components/Common.jsx`
- `frontend/src/components/ProtectedRoute.jsx`

## URB-32 - Configurar entorno backend (EP-04 Backend)

**Obligatorio**
- `backend/package.json`
- `backend/index.js`
- `backend/.env.example`
- `backend/.gitignore`

**Opcional**
- `backend/package-lock.json`

## URB-33 - Configurar conexion inicial con MongoDB (EP-04 Backend)

**Obligatorio**
- `backend/config/db.js`
- `backend/index.js`
- `backend/.env.example`

**Opcional**
- `backend/package.json` (si agregaron/ajustaron `mongoose` o scripts)
- `backend/package-lock.json`

## URB-34 - Implementar endpoint GET (EP-04 Backend)

**Obligatorio**
- `backend/routes/reports.js`

**Opcional**
- `backend/models/Report.js`
- `backend/middleware/auth.js`
- `backend/index.js`

## Recomendacion de commits por issue

- Un commit principal por issue: `feat(urb-xx): ...`
- Si el issue fue grande, dividir en 2 commits maximo (UI + logica, por ejemplo).
- Evitar mezclar backend y frontend en un mismo commit si pertenecen a issues distintos.
