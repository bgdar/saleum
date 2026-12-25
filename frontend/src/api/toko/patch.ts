import { PatchTokoRequest, Toko } from "../../types/toko";

export interface PatchTokoResponse {
  message: string;
  toko: Toko;
}

function normalizePatchTokoPayload(payload: PatchTokoRequest): PatchTokoRequest {
  const normalized: PatchTokoRequest = {};

  if (payload.nama_toko !== undefined) {
    normalized.nama_toko =
      typeof payload.nama_toko === "string"
        ? payload.nama_toko.trim()
        : payload.nama_toko;
  }
  if (payload.deskripsi !== undefined) {
    normalized.deskripsi =
      typeof payload.deskripsi === "string"
        ? payload.deskripsi.trim()
        : payload.deskripsi;
  }
  if (payload.alamat !== undefined) {
    normalized.alamat =
      typeof payload.alamat === "string"
        ? payload.alamat.trim()
        : payload.alamat;
  }
  if (payload.kota !== undefined) {
    normalized.kota =
      typeof payload.kota === "string" ? payload.kota.trim() : payload.kota;
  }
  if (payload.lokasi !== undefined) {
    normalized.lokasi =
      typeof payload.lokasi === "string"
        ? payload.lokasi.trim()
        : payload.lokasi;
  }
  if (payload.no_telepon !== undefined) {
    normalized.no_telepon =
      typeof payload.no_telepon === "string"
        ? payload.no_telepon.trim()
        : payload.no_telepon;
  }
  if (payload.is_open !== undefined) {
    normalized.is_open = payload.is_open;
  }

  return normalized;
}

export async function patchTokoStore(
  id: string,
  payload: PatchTokoRequest,
): Promise<PatchTokoResponse> {
  const cleanId = id.trim();
  if (!cleanId) {
    throw new Error("ID toko wajib diisi");
  }

  const body = normalizePatchTokoPayload(payload);
  if (Object.keys(body).length === 0) {
    throw new Error("Minimal satu field toko harus diisi untuk diupdate");
  }

  const token = getValidToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`/api/toko/${encodeURIComponent(cleanId)}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify(body),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.error || result.message || "Gagal mengupdate toko");
  }

  return {
    message: result.message ?? "Toko berhasil diupdate",
    toko: result.toko as Toko,
  };
}

export const updateTokoFieldsStore = patchTokoStore;
