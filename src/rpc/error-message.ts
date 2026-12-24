import { type AnyORPCError, isDefinedError, type ORPCError } from "@orpc/client";

type SharedError =
  | ORPCError<"UNAUTHORIZED" | "FORBIDDEN", unknown>
  | ORPCError<"INTERNAL_SERVER_ERROR", { referenceId: string }>;

type OwnCode<TError> = Exclude<Extract<TError, AnyORPCError>["code"], SharedError["code"]>;

function getDefinedCode(error: Error | ORPCError<string, unknown>) {
  return isDefinedError(error) ? error.code : null;
}

function getSharedMessage(error: Error | SharedError) {
  if (!isDefinedError(error)) return "Permintaan gagal. Periksa koneksi lalu coba lagi.";

  switch (error.code) {
    case "UNAUTHORIZED":
      return "Sesi admin sudah berakhir. Masuk lagi untuk melanjutkan.";
    case "FORBIDDEN":
      return "Akun ini belum diberi akses administrator.";
    case "INTERNAL_SERVER_ERROR":
      return `Terjadi kesalahan di server. Coba lagi. Kode: ${error.data.referenceId}`;
  }
}

/**
 * Turns a failed call into text for the user.
 *
 * `messages` must cover every error the procedure declares itself, or typecheck fails.
 */
export function getErrorMessage<TError extends Error>(
  error: TError | null,
  messages: { [Code in OwnCode<TError>]: string },
) {
  if (!error) return undefined;

  const code = getDefinedCode(error);
  const ownMessages = new Map<string, string>(Object.entries(messages));
  return (code && ownMessages.get(code)) ?? getSharedMessage(error);
}
