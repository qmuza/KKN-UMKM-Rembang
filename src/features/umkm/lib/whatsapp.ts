/** Null when the text does not hold exactly one Indonesian phone number. */
export function whatsappLink(kontak: string | null) {
  const subscriber = kontak?.replace(/\D/g, "").replace(/^(?:62)?0?/, "");
  return subscriber && /^\d{8,12}$/.test(subscriber) ? `https://wa.me/62${subscriber}` : null;
}
