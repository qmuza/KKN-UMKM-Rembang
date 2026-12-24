// Mirrors supabase/migrations in the format of `supabase gen types typescript`,
// so its output can replace this file once a remote project is linked.
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          role: string;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          role?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          role?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      umkm: {
        Row: {
          id: string;
          nama: string;
          slug: string;
          kategori: string;
          deskripsi: string | null;
          alamat: string | null;
          kontak: string | null;
          foto_path: string | null;
          latitude: number | null;
          longitude: number | null;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          nama: string;
          slug: string;
          kategori: string;
          deskripsi?: string | null;
          alamat?: string | null;
          kontak?: string | null;
          foto_path?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          nama?: string;
          slug?: string;
          kategori?: string;
          deskripsi?: string | null;
          alamat?: string | null;
          kontak?: string | null;
          foto_path?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      is_admin: { Args: { [_ in never]: never }; Returns: boolean };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
