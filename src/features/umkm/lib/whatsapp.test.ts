import { expect, test } from "bun:test";

import { whatsappLink } from "@/features/umkm/lib/whatsapp";

test.each(["0812-3456-7890", "+62 812 3456 7890", "81234567890"])(
  "links %s to its international number",
  (kontak) => {
    expect(whatsappLink(kontak)).toBe("https://wa.me/6281234567890");
  },
);

test.each([null, "", "belum ada"])("has no link for %p", (kontak) => {
  expect(whatsappLink(kontak)).toBeNull();
});
