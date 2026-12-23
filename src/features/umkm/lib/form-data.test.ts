import { describe, expect, test } from "bun:test";

import { parseUmkmForm } from "@/features/umkm/lib/form-data";

function form(fields: Record<string, string>) {
  const formData = new FormData();
  for (const [name, value] of Object.entries({ nama: "Batik Ayu", kategori: "Kriya", ...fields })) {
    formData.set(name, value);
  }
  return formData;
}

describe("parseUmkmForm", () => {
  test("trims text, stores blanks as null and accepts comma decimals", () => {
    const { values } = parseUmkmForm(
      form({
        nama: "  Batik Ayu ",
        alamat: "  ",
        latitude: "-6,7405",
        longitude: "111.4142",
        is_published: "on",
      }),
    );

    expect(values).toEqual({
      nama: "Batik Ayu",
      kategori: "Kriya",
      deskripsi: null,
      alamat: null,
      kontak: null,
      foto_url: null,
      latitude: -6.7405,
      longitude: 111.4142,
      is_published: true,
    });
  });

  test("requires a name and a category", () => {
    const { fieldErrors } = parseUmkmForm(form({ nama: " ", kategori: "" }));
    expect(Object.keys(fieldErrors ?? {})).toEqual(["nama", "kategori"]);
  });

  test.each([
    [{ latitude: "91", longitude: "0" }, "latitude"],
    [{ latitude: "0", longitude: "-181" }, "longitude"],
    [{ latitude: "abc", longitude: "0" }, "latitude"],
    [{ latitude: "-6.74" }, "latitude"],
    [{ longitude: "111.41" }, "latitude"],
    [{ foto_url: "https://example.com/photo.jpg" }, "foto_url"],
    [{ foto_url: "http://images.unsplash.com/photo-1" }, "foto_url"],
  ])("rejects invalid field %j", (fields, field) => {
    expect(Object.keys(parseUmkmForm(form(fields)).fieldErrors ?? {})).toEqual([field]);
  });

  test("accepts Supabase and Unsplash HTTPS photo URLs", () => {
    const supabaseResult = parseUmkmForm(
      form({ foto_url: "https://demo.supabase.co/storage/v1/object/public/umkm-images/a.jpg" }),
    );
    const unsplashResult = parseUmkmForm(
      form({ foto_url: "https://images.unsplash.com/photo-123" }),
    );

    expect(supabaseResult.fieldErrors).toBeUndefined();
    expect(unsplashResult.fieldErrors).toBeUndefined();
  });
});
