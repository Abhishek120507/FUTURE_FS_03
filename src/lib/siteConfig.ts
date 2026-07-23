// Central place for real business details used across the site.
// Replace OWNER_WHATSAPP with the live business number before deploying.
export const siteConfig = {
  name: 'Tea & Snacks Spot',
  tagline: 'Freshly Brewed Tea, Crispy Snacks, Happy Moments.',
  shortDescription:
    'A family-run tea counter in Hormavu, Bengaluru pouring honest chai and hot-off-the-pan snacks since day one.',
  phone: '+91 98765 43210',
  phoneRaw: '+919876543210',
  email: 'hello@teaandsnacksspot.com',
  whatsappNumber: '919876543210', // OWNER_NUMBER — swap for the real business WhatsApp number
  address: {
    line1: 'Tea & Snacks Spot',
    line2: 'VBC Group Oracle Shine, 4th AC Cross, 4th Cross, 10th Main',
    city: 'Bengaluru',
    state: 'Karnataka',
    pin: '560043',
    country: 'India',
    mapEmbedQuery: 'VBC Group Oracle Shine, 4th AC Cross, 4th Cross, 10th Main, Nandam Colony, Hormavu, Bengaluru, Karnataka 560043, India',
  },
  hours: [
    { day: 'Monday – Sunday', time: '7:00 AM – 10:00 PM' },
  ],
  socials: {
    instagram: 'https://instagram.com/teaandsnacksspot',
    facebook: 'https://facebook.com/teaandsnacksspot',
    whatsapp: 'https://wa.me/919876543210',
  },
};

export function buildWhatsAppOrderLink(productName: string, price: number) {
  const message = `Hello Tea & Snacks Spot 👋\n\nI would like to order\n\nProduct: ${productName}\nPrice: ₹${price}\n\nPlease confirm my order.`;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralLink() {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    'Hello Tea & Snacks Spot 👋 I have a question about your menu.'
  )}`;
}
