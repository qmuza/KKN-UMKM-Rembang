import { describe, expect, test } from "bun:test";

import { parseUmkmForm } from "@/features/umkm/form-data";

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
  ])("rejects coordinates %j", (fields, field) => {
    expect(Object.keys(parseUmkmForm(form(fields)).fieldErrors ?? {})).toEqual([field]);
  });
});
