/*
  Google Apps Script: Sistema de Registro y Envío de Correos Automáticos
  Seminario de Flotillas: "Menos Fallas, Mayor Confiabilidad en tu Flota"

  Configurado para:
  - Fecha del Evento: Jueves 24 de Septiembre del 2026
  - Lugar: D'Mariel, Blvd. Independencia 559, Col. Zaragoza, Cd. Juárez, Chih.
  - Google Maps: https://www.google.com/maps/search/?api=1&query=D%27Mariel%2C+Blvd.+Independencia+559%2C+Col.+Zaragoza%2C+Cd.+Ju%C3%A1rez%2C+Chih.
*/

// Configuración de la fecha del evento: Jueves 24 de Septiembre del 2026 (Mes 8 es Septiembre en JavaScript)
var FECHA_EVENTO = new Date(2026, 8, 24);

// --- MANEJADOR DE REGISTROS (POST API) ---
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  try {
    var params = e.parameter;
    
    // Intenta leer el payload JSON si los parámetros tradicionales vienen vacíos
    if (!params || Object.keys(params).length === 0) {
      if (e.postData && e.postData.contents) {
        params = JSON.parse(e.postData.contents);
      }
    }
    
    var timestamp = new Date();
    var fullName = params.fullName || "";
    var company = params.company || "";
    var jobTitle = params.jobTitle || "";
    var email = params.email || "";
    var phone = params.phone || "";
    
    // Registrar fila en Sheets
    // Columnas: 1:Fecha, 2:Nombre, 3:Empresa, 4:Puesto, 5:Correo, 6:Teléfono, 7:Confirmación, 8:Recordatorio 1 Sem, 9:Recordatorio 1 Dia, 10:Recordatorio Dia Evento
    var rowData = [timestamp, fullName, company, jobTitle, email, phone, "Pending", "No", "No", "No"];
    sheet.appendRow(rowData);
    var rowNum = sheet.getLastRow();
    
    // Enviar correo de confirmación inmediata
    var emailStatus = "Sent";
    try {
      enviarCorreoConfirmacion(email, fullName);
    } catch (mailError) {
      emailStatus = "Error: " + mailError.toString();
    }
    
    // Registrar estatus en la columna 7
    sheet.getRange(rowNum, 7).setValue(emailStatus);
    
    return ContentService.createTextOutput(JSON.stringify({ status: "success", row: rowNum }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// --- ENVÍO DE CONFIRMACIÓN INMEDIATA ---
function enviarCorreoConfirmacion(email, name) {
  var subject = "¡Registro Confirmado! - Seminario de Flotillas Mobil Delvac™";
  var htmlBody = getConfirmationHtml(name);
  
  MailApp.sendEmail({
    to: email,
    subject: subject,
    htmlBody: htmlBody,
    name: "Alchisa - Mobil Delvac"
  });
}

// --- ENVÍO DE RECORDATORIOS AUTOMÁTICOS ---
// Ejecutar esta función diariamente mediante un activador de Apps Script (Trigger diario)
function enviarRecordatoriosDiarios() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var rows = sheet.getDataRange().getValues();
  
  // Si no hay datos (solo la fila de títulos o vacía), salir
  if (rows.length <= 1) return;
  
  var hoy = new Date();
  var hoyStr = formatearFechaCero(hoy);
  
  // Calcular fechas clave de recordatorio
  var unaSemanaAntesStr = formatearFechaCero(calcularDiasAntes(FECHA_EVENTO, 7));
  var unDiaAntesStr = formatearFechaCero(calcularDiasAntes(FECHA_EVENTO, 1));
  var diaDelEventoStr = formatearFechaCero(FECHA_EVENTO);
  
  var asunto = "";
  var introParrillada = "";
  var textoRecordatorio = "";
  var recordatorioTipo = ""; // 'semana', 'dia', 'hoy'
  
  // Configuración de los mensajes con enfoque parrillero y adaptado a flotillas
  if (hoyStr === unaSemanaAntesStr) {
    asunto = "🔥 ¡Falta 1 semana! Clase Parrillera & Seminario Técnico Mobil™";
    introParrillada = "¡El fuego se enciende en una semana! Prepara tu apetito y tus dudas técnicas.";
    textoRecordatorio = "Te recordamos que falta exactamente una semana para nuestra exclusiva <strong>Clase Parrillera</strong> impartida por los expertos de <strong>\"Parrillando con la Raza\"</strong>, la cual se llevará a cabo inmediatamente después de nuestro seminario de confiabilidad en flotillas. ¡Un evento de alto impacto técnico y gastronómico que no te puedes perder!";
    recordatorioTipo = "semana";
  } else if (hoyStr === unDiaAntesStr) {
    asunto = "🥩 Mañana: ¡Afila los cuchillos! Clase Parrillera & Capacitación Mobil™";
    introParrillada = "¡Mañana es el día! El carbón y las mejores soluciones de flotilla están listos.";
    textoRecordatorio = "¡Todo listo para mañana! Recuerda que el evento arranca a las 18:30 hrs. Tras finalizar la capacitación técnica sobre confiabilidad en flotillas, pasaremos directo al asador para nuestra <strong>Clase Parrillera</strong> con <strong>\"Parrillando con la Raza\"</strong>. ¡Asegúrate de llegar a tiempo!";
    recordatorioTipo = "dia";
  } else if (hoyStr === diaDelEventoStr) {
    asunto = "📍 ¡Es hoy! Fuego, Networking y Capacitación Mobil™";
    introParrillada = "¡Llegó el día de prender el asador y optimizar tu flota!";
    textoRecordatorio = "¡Nos vemos hoy por la tarde! Recuerda que te espera una experiencia gastronómica única: nuestra <strong>Clase Parrillera</strong> donde aprenderás los mejores secretos del asado con <strong>\"Parrillando con la Raza\"</strong>, junto con las mejores prácticas técnicas de Mobil™.";
    recordatorioTipo = "hoy";
  } else {
    // Si no es ninguna de las fechas objetivo, terminar la ejecución
    return;
  }
  
  // Recorrer la lista de registrados (comenzando en la fila 2 para omitir títulos)
  for (var i = 1; i < rows.length; i++) {
    var nombre = rows[i][1];      // Columna B: Nombre
    var correo = rows[i][4];      // Columna E: Correo
    var statusSemana = rows[i][7]; // Columna H: Recordatorio 1 Sem
    var statusDia = rows[i][8];    // Columna I: Recordatorio 1 Dia
    var statusHoy = rows[i][9];    // Columna J: Recordatorio Dia Evento
    
    if (correo) {
      var rowNum = i + 1;
      
      // Control de duplicados usando las marcas de columna H, I y J
      if (recordatorioTipo === "semana" && statusSemana === "Sent") continue;
      if (recordatorioTipo === "dia" && statusDia === "Sent") continue;
      if (recordatorioTipo === "hoy" && statusHoy === "Sent") continue;
      
      var cuerpoHTML = getReminderHtmlTemplate(nombre, introParrillada, textoRecordatorio);
      
      try {
        MailApp.sendEmail({
          to: correo,
          subject: asunto,
          htmlBody: cuerpoHTML,
          name: "Alchisa - Mobil Delvac"
        });
        
        // Registrar envío para prevenir duplicados
        if (recordatorioTipo === "semana") sheet.getRange(rowNum, 8).setValue("Sent");
        if (recordatorioTipo === "dia") sheet.getRange(rowNum, 9).setValue("Sent");
        if (recordatorioTipo === "hoy") sheet.getRange(rowNum, 10).setValue("Sent");
        
        Logger.log("Enviado recordatorio (" + recordatorioTipo + ") a: " + correo);
      } catch (err) {
        Logger.log("Error enviando a: " + correo + " - " + err.toString());
      }
    }
  }
}

// --- PLANTILLAS HTML DE CORREOS ---

function getConfirmationHtml(name) {
  return `
  <div style="background-color: #f6f9fc; padding: 40px 10px; font-family: Arial, sans-serif; text-align: center;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border-top: 6px solid #D8A146; text-align: left;">
      
      <!-- Encabezado Temático Negro y Oro -->
      <div style="background-color: #000000; color: #D8A146; padding: 20px; text-align: center; border-radius: 6px 6px 0 0; font-family: 'Arial Black', sans-serif;">
        <span style="font-size: 20px; letter-spacing: 1px;">🔥 REGISTRO CONFIRMADO 🔥</span>
      </div>
      
      <div style="padding: 30px 30px;">
        <h2 style="color: #000000; text-align: left; margin-top: 0; font-size: 22px;">¡Hola ${name}!</h2>
        
        <p style="font-size: 15px; color: #333333; line-height: 1.6; text-align: justify; margin-bottom: 24px;">
          Tu lugar para el Seminario de Flotillas ha sido reservado. Prepárate para elevar la confiabilidad y la eficiencia operativa de tu flota con los ingenieros y expertos de Mobil™.
        </p>
        
        <!-- Detalles del Evento -->
        <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 5px solid #D8A146;">
          <h4 style="margin-top: 0; color: #000000; font-size: 16px; font-weight: bold; margin-bottom: 12px;">📍 Agenda del Evento:</h4>
          <p style="margin: 6px 0; font-size: 14px; color: #333333;"><strong>📅 Fecha:</strong> Jueves 24 de Septiembre 2026</p>
          <p style="margin: 6px 0; font-size: 14px; color: #333333;"><strong>⏰ Recepción y Registro:</strong> 18:30 hrs.</p>
          <p style="margin: 6px 0; font-size: 14px; color: #333333;"><strong>⚙️ Capacitación Técnica:</strong> Menos Fallas, Mayor Confiabilidad en tu Flota</p>
          <p style="margin: 6px 0; font-size: 14px; color: #D8A146; font-weight: bold;"><strong>🥩 After Event Especial:</strong> Clase Parrillera con "Parrillando con la Raza"</p>
          <p style="margin: 6px 0; font-size: 14px; color: #333333;"><strong>🏫 Lugar:</strong> D'Mariel (Blvd. Independencia 559, Col. Zaragoza, Cd. Juárez, Chih.)</p>
        </div>
        
        <!-- Botón de Acción -->
        <div style="text-align: center; margin: 25px 0;">
          <a href="https://www.google.com/maps/search/?api=1&query=D%27Mariel%2C+Blvd.+Independencia+559%2C+Col.+Zaragoza%2C+Cd.+Ju%C3%A1rez%2C+Chih." target="_blank" style="background-color: #D8A146; color: #000000; padding: 14px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 14px; box-shadow: 2px 2px 5px rgba(0,0,0,0.15); text-transform: uppercase; letter-spacing: 0.5px; display: inline-block;">
            🥩 CÓMO LLEGAR AL EVENTO (GOOGLE MAPS)
          </a>
        </div>
        
        <p style="font-size: 14px; color: #555555; text-align: center; font-style: italic; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 20px;">
          ¡Te sugerimos guardar este correo o agendar la fecha en tu calendario!
        </p>
      </div>
      
      <div style="background-color: #000000; padding: 20px 30px; text-align: center; color: #888888; font-size: 11px;">
        © 2026 Alchisa Distribuidor Autorizado Mobil. Todos los derechos reservados.
      </div>
    </div>
  </div>
  `;
}

function getReminderHtmlTemplate(name, intro, bodyText) {
  return `
  <div style="background-color: #f6f9fc; padding: 40px 10px; font-family: Arial, sans-serif; text-align: center;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border-top: 6px solid #D8A146; text-align: left;">
      
      <!-- Encabezado Temático Negro y Oro -->
      <div style="background-color: #000000; color: #D8A146; padding: 20px; text-align: center; border-radius: 6px 6px 0 0; font-family: 'Arial Black', sans-serif;">
        <span style="font-size: 20px; letter-spacing: 1px;">🔥 CLASE PARRILLERA & NETWORKING 🔥</span>
      </div>
      
      <div style="padding: 30px 30px;">
        <h2 style="color: #000000; text-align: left; margin-top: 0; font-size: 22px;">¡Hola ${name}!</h2>
        
        <p style="font-size: 16px; color: #D8A146; text-align: left; font-weight: bold; margin-top: 5px; margin-bottom: 20px;">
          ${intro}
        </p>
        
        <p style="font-size: 15px; color: #333333; line-height: 1.6; text-align: justify; margin-bottom: 24px;">
          ${bodyText}
        </p>
        
        <!-- Detalles del Evento -->
        <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 5px solid #D8A146;">
          <h4 style="margin-top: 0; color: #000000; font-size: 16px; font-weight: bold; margin-bottom: 12px;">📍 Agenda de la Sesión:</h4>
          <p style="margin: 6px 0; font-size: 14px; color: #333333;"><strong>📅 Fecha:</strong> Jueves 24 de Septiembre 2026</p>
          <p style="margin: 6px 0; font-size: 14px; color: #333333;"><strong>⏰ Recepción y Registro:</strong> 18:30 hrs.</p>
          <p style="margin: 6px 0; font-size: 14px; color: #333333;"><strong>⚙️ Capacitación Técnica:</strong> Menos Fallas, Mayor Confiabilidad en tu Flota</p>
          <p style="margin: 6px 0; font-size: 14px; color: #D8A146; font-weight: bold;"><strong>🥩 After Event Especial:</strong> Clase Parrillera con \"Parrillando con la Raza\"</p>
          <p style="margin: 6px 0; font-size: 14px; color: #333333;"><strong>🏫 Lugar:</strong> D'Mariel (Blvd. Independencia 559, Col. Zaragoza, Cd. Juárez, Chih.)</p>
        </div>
        
        <!-- Botón de Acción -->
        <div style="text-align: center; margin: 25px 0;">
          <a href="https://www.google.com/maps/search/?api=1&query=D%27Mariel%2C+Blvd.+Independencia+559%2C+Col.+Zaragoza%2C+Cd.+Ju%C3%A1rez%2C+Chih." target="_blank" style="background-color: #D8A146; color: #000000; padding: 14px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 14px; box-shadow: 2px 2px 5px rgba(0,0,0,0.15); text-transform: uppercase; letter-spacing: 0.5px; display: inline-block;">
            🥩 CÓMO LLEGAR AL EVENTO (GOOGLE MAPS)
          </a>
        </div>
        
        <p style="font-size: 14px; color: #555555; text-align: center; font-style: italic; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 20px;">
          ¡Prepara tu apetito para aprender del asado y optimizar tus sistemas!
        </p>
      </div>
      
      <div style="background-color: #000000; padding: 20px 30px; text-align: center; color: #888888; font-size: 11px;">
        © 2026 Alchisa Distribuidor Autorizado Mobil. Todos los derechos reservados.
      </div>
    </div>
  </div>
  `;
}

// --- FUNCIONES AUXILIARES ---
function calcularDiasAntes(fecha, dias) {
  var copia = new Date(fecha.getTime());
  copia.setDate(copia.getDate() - dias);
  return copia;
}

function formatearFechaCero(fecha) {
  var y = fecha.getFullYear();
  var m = fecha.getMonth() + 1;
  var d = fecha.getDate();
  return y + "-" + (m < 10 ? "0" + m : m) + "-" + (d < 10 ? "0" + d : d);
}
