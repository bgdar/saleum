import { getValidToken } from "../../helpers/localStorage";
import { CreateTokoRequest, Toko } from "../../types/toko";

export interface CreateTokoResponse {
  message: string;
  toko: Toko;
}

function normalizeCreateTokoPayload(payload: CreateTokoRequest): CreateTokoRequest {
  const normalized: CreateTokoRequest = {
    saudagar_id: payload.saudagar_id.trim(),
    nama_toko: payload.nama_toko.trim(),
    lokasi: payload.lokasi.trim(),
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
  if (payload.is_open !== undefined) {
    normalized.is_open = payload.is_open;
  }

  return normalized;
}

export async function createTokoStore(
  payload: CreateTokoRequest,
): Promise<CreateTokoResponse> {
  const token = getValidToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const body = normalizeCreateTokoPayload(payload);

  const response = await fetch("/api/toko", {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.error || result.message || "Gagal membuat toko");
  }

  return {
    message: result.message ?? "Toko berhasil dibuat",
    toko: result.toko as Toko,
  };
}

// import { createSignal } from "solid-js";
// import { createTokoStore } from "../stores/tokoStore";
// import type { CreateTokoRequest, Toko } from "../types/toko";
//
// export async function handleSubmitToko(
//   formValues: CreateTokoRequest,
//   setCreatedToko: (toko: Toko | null) => void,
//   setErrorMsg: (msg: string | null) => void,
//   setSubmitting: (val: boolean) => void,
// ) {
//   setSubmitting(true);
//   setErrorMsg(null);
//
//   try {
//     const res = await createTokoStore(formValues);
//     setCreatedToko(res.toko);
//     return res;
//   } catch (err) {
//     const message = err instanceof Error ? err.message : "Gagal membuat toko";
//     setErrorMsg(message);
//     return null;
//   } finally {
//     setSubmitting(false);
//   }
// }
