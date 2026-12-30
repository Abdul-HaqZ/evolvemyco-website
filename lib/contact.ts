// Confirmed by Abdul 2026-12-30. Single source for all contact links.
export const WHATSAPP_DISPLAY = "+92 325 5349018";
export const WHATSAPP_LOCAL = "0325 5349018";
export const CONTACT_EMAIL = "evolvemyco@gmail.com";
export function whatsappLink(message: string) {
  return `https://wa.me/923255349018?text=${encodeURIComponent(message)}`;
}
export const WA_CONSULT_EN = whatsappLink("Assalam-o-Alaikum EvolveMyCo, I want a free consultation for my business.");
export const WA_CONSULT_UR = whatsappLink("السلام علیکم EvolveMyCo، میں اپنے کاروبار کے لیے مفت مشورہ چاہتا ہوں۔");
