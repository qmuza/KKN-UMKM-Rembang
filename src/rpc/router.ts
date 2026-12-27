import { createSession, deleteSession } from "@/features/auth/procedures";
import {
  createUmkm,
  createUmkmBatch,
  createUmkmPhoto,
  deleteUmkm,
  deleteUmkmBatch,
  listUmkmCategories,
  updateUmkm,
  updateUmkmBatch,
} from "@/features/umkm/procedures";

export const router = {
  auth: { createSession, deleteSession },
  umkm: {
    listUmkmCategories,
    createUmkm,
    createUmkmBatch,
    updateUmkm,
    updateUmkmBatch,
    deleteUmkm,
    deleteUmkmBatch,
    createUmkmPhoto,
  },
};

export type Router = typeof router;
