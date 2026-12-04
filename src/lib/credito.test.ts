import { describe, expect, it } from "vitest";
import { creditLeadSchema, creditWhatsAppUrl, financingOptions, profileOptions, creditAmountOptions, propertyOptions, creditUrgencyOptions } from "./credito";

const lead = {
  name: "Ana Pérez", company: "Empresa Ejemplo", phone: "5512345678", email: "ana@example.com", postal: "03100",
  lead_id: "6b67b6cb-89d7-4521-9689-ae39fb49462c", tipo_financiamiento: financingOptions[0], perfil_solicitante: profileOptions[0], monto: creditAmountOptions[0], garantia_inmobiliaria: propertyOptions[0], contexto: "Capital de trabajo", urgencia: creditUrgencyOptions[0], fecha_cita: "2026-12-08", hora_cita: "09:00", estatus: "completado", whatsapp_clicked: false, origen: "landing_credito_bodyguard_megabrokers",
};

describe("diagnóstico de crédito", () => {
  it("valida un evento incompleto solo con datos de contacto", () => {
    expect(creditLeadSchema.safeParse({ ...lead, tipo_financiamiento: "", perfil_solicitante: "", monto: "", garantia_inmobiliaria: "", urgencia: "", fecha_cita: "", hora_cita: "", estatus: "incompleto" }).success).toBe(true);
  });
  it("exige todos los datos y cita para completar", () => {
    expect(creditLeadSchema.safeParse(lead).success).toBe(true);
    expect(creditLeadSchema.safeParse({ ...lead, monto: "" }).success).toBe(false);
    expect(creditLeadSchema.safeParse({ ...lead, phone: "123" }).success).toBe(false);
  });
  it("incluye el resumen codificado para WhatsApp", () => {
    const url = new URL(creditWhatsAppUrl(creditLeadSchema.parse(lead)));
    expect(url.origin + url.pathname).toBe("https://wa.me/525619555939");
    expect(url.searchParams.get("text")).toContain("Ana Pérez");
    expect(url.searchParams.get("text")).toContain(financingOptions[0]);
    expect(url.searchParams.get("text")).toContain("sujeta a confirmación");
  });
});
