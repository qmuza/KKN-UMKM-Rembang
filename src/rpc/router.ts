import { createSession, deleteSession } from "@/features/auth/procedures";
import {
  createUmkm,
  createUmkmPhoto,
  deleteUmkm,
  listUmkmCategories,
  updateUmkm,
} from "@/features/umkm/procedures";

export const router = {
  auth: { createSession, deleteSession },
  umkm: { listUmkmCategories, createUmkm, updateUmkm, deleteUmkm, createUmkmPhoto },
};

export type Router = typeof router;
