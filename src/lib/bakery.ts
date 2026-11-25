import { z } from "zod";

export const BAKERY = {
  name: "El Horno de José",
  address: "Sta. Esther 241, Santa Margarita 1a Secc., 45140 Zapopan, Jal.",
  phoneDisplay: "33 1215 3350",
  whatsappNumber: "3312153350",
  hours: [
    { days: "Lunes a Sábado", time: "7:00 AM – 9:30 PM" },
    { days: "Domingos", time: "8:00 AM – 2:00 PM" },
  ],
} as const;

export const orderSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Escribe tu nombre completo.")
    .max(100, "El nombre debe tener menos de 100 caracteres."),
  message: z
    .string()
    .trim()
    .min(1, "Cuéntanos qué panes y cuántos quieres.")
    .max(1000, "El pedido debe tener menos de 1000 caracteres."),
});

export type Order = z.infer<typeof orderSchema>;

export function buildOrderText(order: Order): string {
  return `Hola ${BAKERY.name}, soy ${order.name.trim()}. Me gustaría hacer el siguiente pedido: ${order.message.trim()}`;
}

export function buildWhatsAppUrl(order: Order): string {
  return `https://wa.me/521${BAKERY.whatsappNumber}?text=${encodeURIComponent(buildOrderText(order))}`;
}

export function prefillFor(productName: string): string {
  return `${productName} — cantidad: `;
}
