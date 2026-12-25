import { getValidToken } from "../../helpers/localStorage";

export interface DeleteTokoResponse {
  message: string;
  deletedId: string;
}

function buildDeleteHeaders(): Record<string, string> {
  const token = getValidToken();
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function deleteTokoByIdStore(
  id: string,
): Promise<DeleteTokoResponse> {
  const cleanId = id.trim();
  if (!cleanId) {
    throw new Error("ID toko wajib diisi");
  }

  const response = await fetch(`/api/toko/${encodeURIComponent(cleanId)}`, {
    method: "DELETE",
    headers: buildDeleteHeaders(),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.error || result.message || "Gagal menghapus toko");
  }

  return {
    message: result.message ?? "Toko berhasil dihapus",
    deletedId: cleanId,
  };
}

export const deleteTokoStore = deleteTokoByIdStore;


// import { deleteTokoByIdStore } from "../stores/tokoStore";
//
// export async function handleDeleteToko(
//   tokoId: string,
//   onSuccess: (deletedId: string, message: string) => void,
//   onError: (msg: string) => void,
//   setDeleting?: (loading: boolean) => void,
// ) {
//   setDeleting?.(true);
//
//   try {
//     const res = await deleteTokoByIdStore(tokoId);
//     onSuccess(res.deletedId, res.message);
//     return res;
//   } catch (err) {
//     const message = err instanceof Error ? err.message : "Gagal menghapus toko";
//     onError(message);
//     return null;
//   } finally {
//     setDeleting?.(false);
//   }
// }
