import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { getPhotoFileError, getPhotoUrl, isPhotoType } from "@/features/umkm/lib/photo";
import { rpc } from "@/rpc/client";
import { getErrorMessage } from "@/rpc/error-message";

type Photo = { path: string | null; previewUrl: string | null; file: File | null };

async function sendFile({ uploadUrl, file }: { uploadUrl: string; file: File }) {
  const body = new FormData();
  body.set("cacheControl", "31536000");
  body.set("", file);

  const response = await fetch(uploadUrl, { method: "PUT", body });
  if (!response.ok) throw new Error(`Storage rejected the photo with status ${response.status}`);
}

/** Holds the chosen photo. It is only uploaded on save, so a cancelled form leaves no file behind. */
export function useUmkmPhoto(initialPath: string | null) {
  const [photo, setPhoto] = useState<Photo>({
    path: initialPath,
    previewUrl: initialPath && getPhotoUrl(initialPath),
    file: null,
  });
  const [fileError, setFileError] = useState<string | null>(null);
  const creation = useMutation(rpc.umkm.createUmkmPhoto.mutationOptions());
  const transfer = useMutation({ mutationFn: sendFile });

  function replace(next: Photo) {
    if (photo.file && photo.previewUrl) URL.revokeObjectURL(photo.previewUrl);
    creation.reset();
    transfer.reset();
    setFileError(null);
    setPhoto(next);
  }

  function choose(file: File) {
    const error = getPhotoFileError(file);
    if (error) setFileError(error);
    else replace({ path: null, previewUrl: URL.createObjectURL(file), file });
  }

  function remove() {
    replace({ path: null, previewUrl: null, file: null });
  }

  /** Uploads a newly chosen file and returns the path to save. Rejects when the upload fails. */
  async function upload() {
    const { file } = photo;
    if (!file || !isPhotoType(file.type)) return photo.path;

    const { path, uploadUrl } = await creation.mutateAsync({ type: file.type });
    await transfer.mutateAsync({ uploadUrl, file });
    // If saving the form fails after this, the next attempt reuses the uploaded file.
    setPhoto({ ...photo, path, file: null });
    return path;
  }

  return {
    path: photo.path,
    previewUrl: photo.previewUrl,
    choose,
    remove,
    upload,
    uploading: creation.isPending || transfer.isPending,
    error:
      fileError ??
      getErrorMessage(creation.error, {}) ??
      (transfer.error ? "Foto gagal diunggah. Coba lagi." : undefined),
  };
}
