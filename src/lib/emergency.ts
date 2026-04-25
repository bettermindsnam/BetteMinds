// BetterMinds Emergency WhatsApp Integration
// Redirects to WhatsApp with prefill text

const WHATSAPP_NUMBER = "264853411522"; // +264 85 341 1522

export function getEmergencyWhatsAppUrl(context?: string): string {
  const baseMessage = `🆘 *BetterMinds Emergency Support Request*\n\nI need immediate help.\n\n📋 My details:\n- Name: [Your name]\n- Location: [Your location]\n- Urgency: [Low / Medium / High / Crisis]\n\n${context ? `📌 Context: ${context}\n\n` : ""}⚠️ This message was sent via the BetterMinds platform.\n\n_Data governed by the Namibia Data Protection Act 2020._`;
  
  const encodedMessage = encodeURIComponent(baseMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function getCrisisWhatsAppUrl(): string {
  const message = `🚨 *CRISIS ALERT - BetterMinds*\n\nI am in immediate danger or experiencing a mental health crisis.\n\nPlease respond ASAP.\n\n⚠️ Sent via BetterMinds emergency button.\n_Namibia Data Protection Act 2020 compliant._`;
  
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
