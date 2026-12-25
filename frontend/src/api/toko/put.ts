import { EditTokoRequest, Toko } from "../../types/toko";

export interface EditTokoResponse {
  message: string;
  toko: Toko;
}

function normalizeEditTokoPayload(payload: EditTokoRequest): EditTokoRequest {
  const normalized: EditTokoRequest = {
    nama_toko: payload.nama_toko.trim(),
    lokasi: payload.lokasi.trim(),
    is_open: Boolean(payload.is_open),
  };

  if (payload.deskripsi !== undefined) {
    normalized.deskripsi = payload.deskripsi.trim();
  }
  if (payload.alamat !== undefined) {
    normalized.alamat = payload.alamat.trim();
  }
  if (payload.kota !== undefined) {
    normalized.kota = payload.kota.trim();
  }
  if (payload.no_telepon !== undefined) {
    normalized.no_telepon = payload.no_telepon.trim();
  }

  return normalized;
}

export async function editTokoStore(
  id: string,
  payload: EditTokoRequest,
): Promise<EditTokoResponse> {
  const cleanId = id.trim();
  if (!cleanId) {
    throw new Error("ID toko wajib diisi");
  }

  const token = getValidToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const body = normalizeEditTokoPayload(payload);

  const response = await fetch(`/api/toko/${encodeURIComponent(cleanId)}`, {
    method: "PUT",
    headers,
    body: JSON.stringify(body),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.error || result.message || "Gagal mengedit toko");
  }

  return {
    message: result.message ?? "Toko berhasil diperbarui",
    toko: result.toko as Toko,
  };
}
