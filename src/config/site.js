// ─────────────────────────────────────────────────────────────
//  Brand + WhatsApp configuration — edit this file to rebrand.
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: 'AAVIRI', // temporary brand name — change freely
  tagline: 'Some sweetness is made. Some sweetness is felt.',
  concept: 'From the Purity of Milk to the Sweetness of Memories.',
}

// Business WhatsApp number: country code + number, digits only.
export const WHATSAPP_NUMBER = '919374567897'
export const WHATSAPP_DISPLAY = '+91 93745 67897'

// Prefilled chat messages, one per topic.
export const MESSAGES = {
  milk: 'Hello AAVIRI, I came across your website and would like to enquire about your fresh milk. Could you please share the availability, pricing and delivery details? Thank you.',
  palakova: 'Hello AAVIRI, I came across your website and would like to order your homemade Palakova. Could you please share the price, available quantities and delivery details? Thank you.',
  general: 'Hello AAVIRI, I came across your website and would love to know more about your fresh milk and homemade Palakova. Could you please share the details? Thank you.',
}

// Shown in the WhatsApp popup.
export const TOPICS = [
  ['milk', 'Fresh milk'],
  ['palakova', 'Palakova'],
  ['general', 'Just saying hello'],
]

/** Build a wa.me link with a URL-encoded, prefilled message. */
export function whatsappLink(type = 'general') {
  const number = WHATSAPP_NUMBER.replace(/\D/g, '')
  const text = encodeURIComponent(MESSAGES[type] ?? MESSAGES.general)
  return `https://wa.me/${number}?text=${text}`
}
