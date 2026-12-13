import { siteConfig } from "../config/siteConfig";

/**
 * Gera uma URL oficial do WhatsApp (wa.me) com texto codificado com segurança.
 * @param {string} customMessage - Mensagem opcional; usa a padrão do siteConfig se omitida.
 * @returns {string} URL completa pronta para abrir o WhatsApp.
 */
export function buildWhatsAppUrl(customMessage) {
  const phone = siteConfig.whatsapp.phone.replace(/\D/g, "");
  const message = customMessage?.trim() || siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Formata a mensagem estruturada do simulador de pré-orçamento (RF03).
 * @param {Object} params
 * @param {string} params.deviceType - "Notebook" ou "PC Desktop"
 * @param {string[]} params.selectedServices - Lista de nomes dos serviços marcados
 * @param {string} params.serviceMode - Modalidade escolhida ("Atendimento no Local" ou "Bancada")
 * @param {string} params.notes - Observações adicionais do cliente
 * @returns {string} URL do WhatsApp com a triagem formatada.
 */
export function buildQuoteWhatsAppUrl({
  deviceType,
  selectedServices,
  serviceMode,
  notes,
}) {
  const servicesList =
    selectedServices.length > 0
      ? selectedServices.map((item) => `• ${item}`).join("\n")
      : "• Avaliação / Diagnóstico geral";

  const lines = [
    `Olá, ${siteConfig.ownerName}! Vim pelo site da *${siteConfig.brandName}* e gostaria de um orçamento:`,
    "",
    `*Equipamento:* ${deviceType}`,
    `*Modalidade preferida:* ${serviceMode}`,
    "*Serviços de interesse:*",
    servicesList,
  ];

  if (notes && notes.trim().length > 0) {
    lines.push("", `*Observações:* ${notes.trim()}`);
  }

  return buildWhatsAppUrl(lines.join("\n"));
}