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
  test("trims text, stores blanks as null and splits the coordinates", () => {
    const { values } = parseUmkmForm(
      form({
        nama: "  Batik Ayu ",
        alamat: "  ",
        koordinat: "-6.7405, 111.4142",
        is_published: "on",
      }),
    );

    expect(values).toEqual({
      nama: "Batik Ayu",
      kategori: "Kriya",
      deskripsi: null,
      alamat: null,
      kontak: null,
      foto_path: null,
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
    [{ koordinat: "91, 0" }, "koordinat"],
    [{ koordinat: "0, -181" }, "koordinat"],
    [{ koordinat: "abc, 0" }, "koordinat"],
    [{ koordinat: "-6.74" }, "koordinat"],
    [{ foto_path: "https://example.com/photo.jpg" }, "foto_path"],
    [{ foto_path: "../other/photo.jpg" }, "foto_path"],
  ])("rejects invalid field %j", (fields, field) => {
    expect(Object.keys(parseUmkmForm(form(fields)).fieldErrors ?? {})).toEqual([field]);
  });

  test("accepts the path of an uploaded photo", () => {
    const foto_path = "umkm/3f0e8f0a-6d0f-4a53-9d5c-0c6c5a1b2c3d.jpg";
    expect(parseUmkmForm(form({ foto_path })).values?.foto_path).toBe(foto_path);
  });
});
