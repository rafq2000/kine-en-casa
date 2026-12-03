// Planilla de leads de kineum.cl/evaluacion-gratuita (Google Apps Script).
//
// Instalación (una vez, con la cuenta de Google de KINEUM):
//   1. Crea una planilla «Leads KINEUM», pon su ID en PLANILLA y pega este archivo en script.new.
//   2. Cambia SECRETO por una clave larga al azar (la misma que LEADS_SHEET_SECRET en Vercel).
//   3. Implementar → Nueva implementación → Aplicación web: «Ejecutar como: yo», «Acceso: cualquier usuario».
//   4. En Vercel (kine-en-casa → Settings → Environment Variables):
//        LEADS_SHEET_URL    = la URL que termina en /exec
//        LEADS_SHEET_SECRET = el mismo SECRETO
//   5. Redeploy. Cada envío del formulario agrega una fila y te llega un correo.

const PLANILLA = "1JYWn2n71dKhKEAznkuQKBhcQbij1GTdlv13hWDe3agg" // docs.google.com/spreadsheets/d/<ID>
const SECRETO = "CAMBIAR-POR-UNA-CLAVE-LARGA"
const AVISO = Session.getEffectiveUser().getEmail() // el dueño de la planilla recibe un correo por lead

const COLUMNAS = ["fecha", "nombre", "telefono", "zona", "motivo", "quien", "orden", "cuando", "reembolso", "anuncio"]

function doPost(e) {
  const d = JSON.parse(e.postData.contents)
  if (d.secreto !== SECRETO) return ContentService.createTextOutput("no")

  const hoja = SpreadsheetApp.openById(PLANILLA).getSheets()[0]
  if (hoja.getLastRow() === 0) hoja.appendRow(COLUMNAS.concat("estado"))
  // «'» delante: que Sheets no convierta el teléfono en número ni ejecute fórmulas escritas en el nombre
  hoja.appendRow(COLUMNAS.map((c) => "'" + String(d[c] || "")).concat("Nuevo"))

  if (AVISO) {
    MailApp.sendEmail(
      AVISO,
      "Nuevo lead KINEUM: " + d.nombre + " (" + d.zona + ")",
      COLUMNAS.map((c) => c + ": " + (d[c] || "")).join("\n") + "\n\nWhatsApp: https://wa.me/" + d.telefono,
    )
  }
  return ContentService.createTextOutput("ok")
}
