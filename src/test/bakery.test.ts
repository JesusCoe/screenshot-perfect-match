import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, orderSchema } from "@/lib/bakery";

describe("pedido por WhatsApp", () => {
  it("abre el chat del 33 1215 3350 con el mensaje del pedido", () => {
    const url = new URL(buildWhatsAppUrl({ name: "Ana López", message: "6 conchas & 4 bolillos" }));
    expect(url.origin + url.pathname).toBe("https://wa.me/5213312153350");
    expect(url.searchParams.get("text")).toBe(
      "Hola El Horno de José, soy Ana López. Me gustaría hacer el siguiente pedido: 6 conchas & 4 bolillos",
    );
  });

  it("exige nombre y pedido con texto", () => {
    expect(orderSchema.safeParse({ name: "   ", message: "2 orejas" }).success).toBe(false);
    expect(orderSchema.safeParse({ name: "Ana", message: "  " }).success).toBe(false);
    expect(orderSchema.safeParse({ name: "Ana", message: "2 orejas" }).success).toBe(true);
  });
});
