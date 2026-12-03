// Comprobación mínima de la validación del formulario: `npx tsx scripts/check-lead.ts`
import { validarLead, FUERA, MOTIVOS, QUIEN, ORDEN, CUANDO, REEMBOLSO, type Lead } from "../lib/lead"

const ok = { nombre: "Ana", telefono: "+56 9 1234 5678", zona: "Vitacura", motivo: MOTIVOS[0], quien: QUIEN[1], orden: ORDEN[0], cuando: CUANDO[0], reembolso: REEMBOLSO[0], anuncio: "k07" }
const r = validarLead(ok)
if (typeof r === "string" || r.telefono !== "56912345678" || r.anuncio !== "k07") throw new Error("válido rechazado")
if (validarLead({ ...ok, zona: FUERA }) !== "zona") throw new Error("fuera de zona aceptado")
if (validarLead({ ...ok, telefono: "22345678" }) !== "telefono") throw new Error("fijo aceptado")
if (validarLead({ ...ok, motivo: "texto inventado" }) !== "motivo") throw new Error("opción libre aceptada")
if ((validarLead({ ...ok, anuncio: "<script>" }) as Lead).anuncio !== "") throw new Error("anuncio sin filtrar")
console.log("check-lead ok")
