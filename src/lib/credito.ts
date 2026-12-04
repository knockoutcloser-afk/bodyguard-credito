import { z } from "zod";
import { contactSchema } from "./planner";

export const financingOptions = ["Crédito empresarial con respaldo inmobiliario / Exprés", "Financiamiento empresarial / Capital de trabajo", "Alternativa tras rechazo o lentitud bancaria", "Evaluar mi caso en entrevista"] as const;
export const profileOptions = ["Persona moral / Empresa (PyME, mediana o grande)", "Persona física con actividad empresarial", "Por definir / Orientación"] as const;
export const creditAmountOptions = ["$1,000,000 a $5,000,000 MXN", "$5,000,001 a $20,000,000 MXN", "$20,000,001 a $50,000,000 MXN", "$50,000,001 a $200,000,000 MXN", "Por definir en entrevista"] as const;
export const propertyOptions = ["Sí, cuento con propiedad con documentación en regla", "No por el momento", "Por revisar en asesoría"] as const;
export const creditUrgencyOptions = ["Lo antes posible", "En las próximas semanas", "Solo explorando opciones"] as const;

export const creditContactSchema = contactSchema.extend({ company: z.string().trim().min(2, "Escribe el nombre de tu empresa o indica persona física con actividad empresarial.").max(150) });
export const creditLeadSchema = creditContactSchema.extend({
  lead_id: z.string().uuid(),
  tipo_financiamiento: z.enum(financingOptions).or(z.literal("")),
  perfil_solicitante: z.enum(profileOptions).or(z.literal("")),
  monto: z.enum(creditAmountOptions).or(z.literal("")),
  garantia_inmobiliaria: z.enum(propertyOptions).or(z.literal("")),
  contexto: z.string().trim().max(300),
  urgencia: z.enum(creditUrgencyOptions).or(z.literal("")),
  fecha_cita: z.string().date().or(z.literal("")),
  hora_cita: z.enum(["09:00", "11:00", "13:00", "16:00", "18:00"]).or(z.literal("")),
  estatus: z.enum(["incompleto", "completado"]),
  whatsapp_clicked: z.boolean(),
  origen: z.literal("landing_credito_bodyguard_megabrokers"),
}).superRefine((data, ctx) => {
  if (data.estatus === "completado") {
    for (const field of ["tipo_financiamiento", "perfil_solicitante", "monto", "garantia_inmobiliaria", "urgencia", "fecha_cita", "hora_cita"] as const) {
      if (!data[field]) ctx.addIssue({ code: z.ZodIssueCode.custom, path: [field], message: "Este campo es obligatorio." });
    }
  } else if (data.whatsapp_clicked) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["whatsapp_clicked"], message: "La cita debe estar completada." });
});
export type CreditLead = z.infer<typeof creditLeadSchema>;

export function creditWhatsAppUrl(data: CreditLead) {
  const message = `Hola Abraham, completé mi diagnóstico de financiamiento empresarial:\n• Nombre: ${data.name}\n• Empresa o actividad: ${data.company}\n• WhatsApp: +52 ${data.phone}\n• Correo: ${data.email}\n• Código postal: ${data.postal}\n• Financiamiento: ${data.tipo_financiamiento}\n• Perfil: ${data.perfil_solicitante}\n• Monto: ${data.monto}\n• Garantía inmobiliaria: ${data.garantia_inmobiliaria}\n• Urgencia: ${data.urgencia}${data.contexto ? `\n• Contexto: ${data.contexto}` : ""}\n• Cita preferida: ${data.fecha_cita} a las ${data.hora_cita} (Ciudad de México, sujeta a confirmación)`;
  return `https://wa.me/525619555939?text=${encodeURIComponent(message)}`;
}

export function sendCreditLead(data: CreditLead) {
  void fetch("/api/public/credito-events", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), keepalive: true }).catch(() => {});
}
