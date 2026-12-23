export function whatsappLink(kontak: string | null) {
  const digits = kontak?.replace(/\D/g, "");
  if (!digits) return null;

  const subscriber = digits.replace(/^(?:0|62)/, "");
  return `https://wa.me/62${subscriber}`;
}
