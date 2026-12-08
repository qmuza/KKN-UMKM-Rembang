export type Umkm = {
  id: string;
  nama: string;
  slug: string;
  kategori: string;
  deskripsi: string | null;
  alamat: string | null;
  kontak: string | null;
  foto_url: string | null;
  latitude: number | null;
  longitude: number | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type UmkmPayload = {
  nama: string;
  slug: string;
  kategori: string;
  deskripsi: string | null;
  alamat: string | null;
  kontak: string | null;
  foto_url: string | null;
  latitude: number | null;
  longitude: number | null;
  is_published: boolean;
};

export type ActionState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

export type AdminProfile = {
  id: string;
  full_name: string | null;
  role: "admin" | "user";
};
