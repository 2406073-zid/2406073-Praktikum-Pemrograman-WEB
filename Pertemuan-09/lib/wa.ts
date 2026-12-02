export const waNumber = "6281234567890";

export function waLink(message: string) {
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}
