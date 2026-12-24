import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { getPhotoUrl, isPhotoType, shrinkPhoto } from "@/features/umkm/lib/photo";
import { rpc } from "@/rpc/client";

/** Finds photo uploads in the mutation cache. Each upload's variables are the file it sends. */
export const photoUploadKey = ["umkm", "photoUpload"];

type Photo = { path: string | null; previewUrl: string | null; file: File | null };

/** Sends the photo to Storage and returns the path it was stored under. */
async function uploadPhoto(file: File) {
  const photo = await shrinkPhoto(file);
  if (!isPhotoType(photo.type)) throw new Error(`Unsupported photo type ${photo.type}`);

  const { path, uploadUrl } = await rpc.umkm.createUmkmPhoto.call({ type: photo.type });
  const body = new FormData();
  body.set("cacheControl", "31536000");
  body.set("", photo);

  const response = await fetch(uploadUrl, { method: "PUT", body });
  if (!response.ok) throw new Error(`Storage rejected the photo with status ${response.status}`);

  return path;
}

/** Holds the chosen photo. It is only uploaded on save, so a cancelled form leaves no file behind. */
export function useUmkmPhoto(initialPath: string | null) {
  const [photo, setPhoto] = useState<Photo>({
    path: initialPath,
    previewUrl: initialPath && getPhotoUrl(initialPath),
    file: null,
  });
  const transfer = useMutation({ mutationKey: photoUploadKey, mutationFn: uploadPhoto });

  function replace(next: Photo) {
    if (photo.file && photo.previewUrl) URL.revokeObjectURL(photo.previewUrl);
    setPhoto(next);
  }

  function choose(file: File) {
    replace({ path: null, previewUrl: URL.createObjectURL(file), file });
  }

  function remove() {
    replace({ path: null, previewUrl: null, file: null });
  }

  /** Uploads a newly chosen file and returns the path to save. Rejects when the upload fails. */
  async function upload() {
    const { file } = photo;
    if (!file) return photo.path;

    const path = await transfer.mutateAsync(file);
    // If saving the form fails after this, the next attempt reuses the uploaded file.
    setPhoto({ ...photo, path, file: null });
    return path;
  }

  return {
    path: photo.path,
    previewUrl: photo.previewUrl,
    file: photo.file,
    choose,
    remove,
    upload,
    uploading: transfer.isPending,
  };
}
