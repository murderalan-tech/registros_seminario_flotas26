# Registro Seminario Flotilla

Landing page y formulario de registro de asistencia para el seminario técnico
de Mobil/Alchisa: "Menos Fallas, Mayor Confiabilidad en tu Flota".

Los registros se envían a una hoja de Google Sheets vía Google Apps Script
(ver [appsscript/README.md](appsscript/README.md) para configurarlo).

## Correr en local

**Requisitos:** Node.js

1. Instalar dependencias:
   `npm install`
2. Configurar `SCRIPT_URL` en [src/components/LandingPage.tsx](src/components/LandingPage.tsx)
   con la URL de la aplicación web de Apps Script (ver [appsscript/README.md](appsscript/README.md)).
3. Correr la app:
   `npm run dev`
