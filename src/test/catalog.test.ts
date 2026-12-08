import { describe, expect, it } from "vitest";
import { categories, formatPrice, garmentColorOptions, products } from "@/lib/catalog";
describe("Demo storefront catalogue", () => {
  it("has unique product ids and valid categories/colors", () => {
    expect(new Set(products.map(p => p.id)).size).toBe(products.length);
    for (const product of products) {
      expect(categories).toContain(product.category);
      expect(garmentColorOptions.map(c => c.id)).toContain(product.color);
      expect(product.price).toBeGreaterThan(0);
    }
  });
  it("formats prices with Canadian currency", () => {
    expect(formatPrice(34)).toBe(new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 2 }).format(34));
  });
});
