// ─────────────────────────────────────────────────────────────
//  Brand + WhatsApp configuration — edit this file to rebrand.
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: 'AAVIRI', // temporary brand name — change freely
  tagline: 'Some sweetness is made. Some sweetness is felt.',
  concept: 'From the Purity of Milk to the Sweetness of Memories.',
}

// Shop address, shown in the footer. `map` is what Google Maps searches for.
export const ADDRESS = {
  lines: ['Ramu Palkova', 'Opposite Konasema Kalyana Mandapam', 'Ravulapalem, Andhra Pradesh'],
  map: 'Ramu Palkova, Konasema Kalyana Mandapam, Ravulapalem, Andhra Pradesh',
}

// Large quote lines between the Palakova chapter and the products.
export const QUOTES = ['Authentic taste.', "You won't find it anywhere else.", 'The pure vintage taste.']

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

// Price list cards. Prices in rupees, one [size, price] pair per pack.
export const PRICE_LIST = [
  { key: 'palakova', name: 'Palakova', note: 'Our homemade milk sweet, slow-cooked the traditional way.', sizes: [['250 g', 110], ['500 g', 220], ['1 kg', 440]] },
  { key: 'paneer', name: 'Paneer', note: 'Soft, fresh paneer for curries, tikkas and everyday cooking.', sizes: [['250 g', 170], ['500 g', 340], ['750 g', 510], ['1 kg', 680]] },
  { key: 'ghee', name: 'Buffalo Ghee', note: 'Golden buffalo ghee for daily cooking, festive sweets and a spoonful on rice.', sizes: [['250 g', 300], ['500 g', 600], ['1 kg', 1200]] },
]

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

/**
 * Prefilled WhatsApp message for one pack from the price list, with the
 * customer's delivery details (any blank field is left out).
 */
export function orderMessage({ name, size, price }, customer = {}) {
  const lines = [`Hello AAVIRI, I would like to order ${name} (${size}, ${rupees(price)}).`]
  const details = [['Name', customer.name], ['Phone', customer.phone], ['Delivery address', customer.address]]
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `${k}: ${v.trim().replace(/\s*\n\s*/g, ', ')}`)
  if (details.length) lines.push('', ...details)
  lines.push('', 'Please confirm availability and delivery. Thank you.')
  return lines.join('\n')
}

/** Build a wa.me link with a URL-encoded, prefilled message. */
export function whatsappLink(type = 'general', text = null) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, '')
  const body = encodeURIComponent(text || MESSAGES[type] || MESSAGES.general)
  return `https://wa.me/${number}?text=${body}`
}
