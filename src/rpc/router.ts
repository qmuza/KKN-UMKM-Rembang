import { createSession, deleteSession } from "@/features/auth/procedures";
import { createUmkm, createUmkmPhoto, deleteUmkm, updateUmkm } from "@/features/umkm/procedures";

export const router = {
  auth: { createSession, deleteSession },
  umkm: { createUmkm, updateUmkm, deleteUmkm, createUmkmPhoto },
};

export type Router = typeof router;
