# Guía de Configuración: Apps Script para Registro y Envíos de Correo

Esta carpeta contiene el archivo [Code.gs](file:///c:/Users/alan.olivares_alchis/.gemini/antigravity/scratch/Registro_seminario_flotilla/appsscript/Code.gs) con toda la lógica para registrar a los asistentes en Google Sheets y enviar los 3 correos automáticos:
1. Confirmación de registro inmediato.
2. Recordatorio previo el 17 de septiembre del 2026 (1 semana antes).
3. Recordatorio del día del evento el 24 de septiembre del 2026.

Sigue estos pasos detallados para configurarlo en tu Google Sheet actual.

---

### Paso 1: Configurar las Columnas de la Hoja de Cálculo
Abre tu Google Sheet en el navegador:
`https://docs.google.com/spreadsheets/d/1bleuKsm6KRaEbLQgl9gCL7hzpvGVDFsktI8DjJTPWKk/edit?usp=sharing`

Asegúrate de que la primera fila (Cabecera) contenga exactamente las siguientes columnas en orden:
* **Columna A (A1)**: `Timestamp`
* **Columna B (B1)**: `Nombre`
* **Columna C (C1)**: `Empresa`
* **Columna D (D1)**: `Puesto`
* **Columna E (E1)**: `Correo`
* **Columna F (F1)**: `Teléfono`
* **Columna G (G1)**: `Confirmación`
* **Columna H (H1)**: `Recordatorio 1 Sem`
* **Columna I (I1)**: `Recordatorio 1 Día`
* **Columna J (J1)**: `Recordatorio Día Evento`

---

### Paso 2: Copiar el Código en Apps Script
1. En la parte superior de tu hoja de cálculo, haz clic en **Extensiones** > **Apps Script**.
2. Elimina cualquier código existente en el archivo `Código.gs` (o `Code.gs`).
3. Abre el archivo [Code.gs](file:///c:/Users/alan.olivares_alchis/.gemini/antigravity/scratch/Registro_seminario_flotilla/appsscript/Code.gs) de tu espacio de trabajo local, copia todo el contenido y pégalo en la consola de Apps Script.
4. Presiona el icono de **Guardar** (el disquete) o `Ctrl + S`.

---

### Paso 3: Configurar el Activador (Trigger) para los Recordatorios Diarios
Para que las funciones que envían los correos recordatorios (1 semana antes, 1 día antes y el día del evento) se ejecuten solas en esas fechas, debes programar un activador de tiempo diario:

1. En la barra lateral izquierda de la consola de Apps Script, haz clic en el icono del reloj (**Activadores** / **Triggers**).
2. Haz clic en el botón azul **+ Añadir activador** (esquina inferior derecha).
3. Configura el formulario de la siguiente manera:
   * **Seleccionar qué función ejecutar**: `enviarRecordatoriosDiarios`
   * **Seleccionar qué despliegue ejecutar**: `Principal` (o `Head`)
   * **Seleccionar origen del evento**: `Según tiempo` (Time-driven)
   * **Seleccionar el tipo de activador basado en el tiempo**: `Temporizador por días` (Day timer)
   * **Seleccionar hora del día**: `De 8 a 9 a. m.` (o la hora de tu preferencia en la mañana)
4. Haz clic en **Guardar**.
5. Si Google te solicita permisos adicionales, haz clic en **Configuración Avanzada** y dale autorización para que ejecute y envíe los correos en tu nombre.

Con esto, cada mañana a las 8:00 AM, el script revisará si falta 1 semana, 1 día o si es el día del evento, y en caso afirmativo, despachará los correos correspondientes a todas las filas del Google Sheet que no tengan la marca `"Sent"`.

---

### Paso 4: Desplegar como Aplicación Web (Actualizar Web App)
1. En la consola de Apps Script, haz clic en el botón azul **Implementar** (Deploy) > **Nueva implementación** (New deployment).
2. Haz clic en el icono de engrane y selecciona **Aplicación Web** (Web App) si no está seleccionada.
3. Configura las opciones:
   * **Descripción**: `Versión con confirmación y recordatorios`
   * **Ejecutar como**: `Yo (tu_cuenta@correo.com)`
   * **Quién tiene acceso**: `Cualquiera` (Anyone)
4. Haz clic en **Implementar**.
5. Copia la **URL de la aplicación web** generada (termina en `/exec`).
6. Pega esa URL en `src/components/LandingPage.tsx`, reemplazando el valor de la constante `SCRIPT_URL` (busca `PEGA_AQUI_LA_URL_DE_LA_APLICACION_WEB_DE_APPS_SCRIPT`).

---

### Cómo Probar de Forma Segura
* **Probar confirmación inmediata**: Ve a la Landing Page en local, llena el formulario y regístrate. Deberías ver la fila creada en Google Sheets y recibir en tu bandeja de entrada el correo titulado `¡Registro Confirmado! - Seminario de Flotillas Mobil Delvac™`.
* **Probar recordatorios manualmente**:
  1. En la consola de Apps Script, selecciona la función `enviarRecordatoriosDiarios` en el menú desplegable de funciones (junto al botón Ejecutar).
  2. Cambia temporalmente el valor de `FECHA_EVENTO` en `Code.gs` para que la fecha de hoy coincida con "1 semana antes", "1 día antes" o el propio día del evento, guarda, y presiona **Ejecutar**.
  3. Esto enviará de inmediato el correo correspondiente a todas las filas del Google Sheet que no tengan `"Sent"` en la columna de ese recordatorio.
  4. Recuerda regresar `FECHA_EVENTO` a `new Date(2026, 8, 24)` (24 de septiembre) y guardar, para que los recordatorios reales se disparen en las fechas correctas.
