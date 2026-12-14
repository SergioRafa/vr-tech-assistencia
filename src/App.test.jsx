// Regression coverage for the React and Vite dependency upgrade.
import { describe, expect, it } from "vitest";
import { buildQuoteWhatsAppUrl } from "./utils/whatsapp";

describe("Quote WhatsApp message", () => {
  it("includes the selected equipment and services in the business link", () => {
    const url = new URL(buildQuoteWhatsAppUrl({
      deviceType: "Notebook",
      selectedServices: ["Upgrade de SSD"],
      serviceMode: "Atendimento no Local",
      notes: "  inicialização lenta  ",
    }));

    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/5524999840645");
    expect(url.searchParams.get("text")).toContain("*Equipamento:* Notebook");
    expect(url.searchParams.get("text")).toContain("• Upgrade de SSD");
    expect(url.searchParams.get("text")).toContain("*Observações:* inicialização lenta");
  });

  it("includes a general diagnosis when no service is selected", () => {
    const message = new URL(buildQuoteWhatsAppUrl({
      deviceType: "PC Desktop",
      selectedServices: [],
      serviceMode: "Recebimento em Bancada",
      notes: "",
    })).searchParams.get("text");

    expect(message).toContain("• Avaliação / Diagnóstico geral");
  });
});
