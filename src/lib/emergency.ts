// BetterMinds emergency WhatsApp integration.
// Redirects to WhatsApp with a prefilled message.

const WHATSAPP_NUMBER = "264856262862"; // +264 85 626 2862

export function getEmergencyWhatsAppUrl(context?: string): string {
  const baseMessage = `*BetterMinds Emergency Support Request*\n\nI need immediate help.\n\nMy details:\n- Name: [Your name]\n- Location: [Your location]\n- Urgency: [Low / Medium / High / Crisis]\n\n${
    context ? `Context: ${context}\n\n` : ""
  }This message was sent via the BetterMinds platform.\n\nData governed by the Namibia Data Protection Act 2020.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseMessage)}`;
}

export function getCrisisWhatsAppUrl(): string {
  const message = `*CRISIS ALERT - BetterMinds*\n\nI am in immediate danger or experiencing a mental health crisis.\n\nPlease respond as soon as possible.\n\nSent via the BetterMinds emergency button.\nNamibia Data Protection Act 2020 compliant.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
