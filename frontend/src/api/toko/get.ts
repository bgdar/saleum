import { getValidToken } from "../../helpers/localStorage";
import { TokoListQuery } from "../../types/toko";

function buildAuthHeaders(): Record<string, string> {
  const token = getValidToken();
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

function buildTokoListUrl(query?: TokoListQuery): string {
  if (!query) return "/api/toko";

  const params = new URLSearchParams();
  const saudagarId = query.saudagar_id?.trim();

  if (saudagarId) {
    params.set("saudagar_id", saudagarId);
  }
  if (typeof query.is_open === "boolean") {
    params.set("is_open", String(query.is_open));
  }

  const queryString = params.toString();
  return queryString ? `/api/toko?${queryString}` : "/api/toko";
}

// KATEGORI 1: GET /api/toko atau GET /api/toko?saudagar_id=...&is_open=...
export async function getTokoListStore(
  query?: TokoListQuery,
): Promise<TokoListResponse> {
  const response = await fetch(buildTokoListUrl(query), {
    method: "GET",
    headers: buildAuthHeaders(),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.error || result.message || "Gagal mengambil daftar toko",
    );
  }

  const rawList = Array.isArray(result.data) ? (result.data as Toko[]) : [];
  const filteredList =
    typeof query?.is_open === "boolean"
      ? rawList.filter((item) => item.is_open === query.is_open)
      : rawList;

  return {
    data: filteredList,
    total:
      typeof result.total === "number" && typeof query?.is_open !== "boolean"
        ? result.total
        : filteredList.length,
  };
}

// KATEGORI 2: GET /api/toko/:id
export async function getTokoByIdStore(id: string): Promise<TokoDetailResponse> {
  const cleanId = id.trim();
  if (!cleanId) {
    throw new Error("Parameter id toko wajib diisi");
  }

  const response = await fetch(`/api/toko/${encodeURIComponent(cleanId)}`, {
    method: "GET",
    headers: buildAuthHeaders(),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.error || result.message || "Gagal mengambil detail toko",
    );
  }

  return {
    data: result.data as Toko,
  };
}

// KATEGORI 3: GET /api/toko/saudagar/:saudagar_id
export async function getTokoBySaudagarStore(
  saudagarId: string,
): Promise<TokoBySaudagarResponse> {
  const cleanSaudagarId = saudagarId.trim();
  if (!cleanSaudagarId) {
    throw new Error("Parameter saudagar_id wajib diisi");
  }

  const response = await fetch(
    `/api/toko/saudagar/${encodeURIComponent(cleanSaudagarId)}`,
    {
      method: "GET",
      headers: buildAuthHeaders(),
    },
  );

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.error || result.message || "Gagal mengambil toko milik saudagar",
    );
  }

  const list = Array.isArray(result.data) ? (result.data as Toko[]) : [];

  return {
    saudagar_id: result.saudagar_id ?? cleanSaudagarId,
    data: list,
    total: typeof result.total === "number" ? result.total : list.length,
  };
}

// KATEGORI 4 (Turunan): Toko buka / tutup berdasarkan status is_open
export async function getTokoByStatusBukaStore(
  isOpen: boolean,
  saudagarId?: string,
): Promise<TokoListResponse> {
  return getTokoListStore({
    saudagar_id: saudagarId,
    is_open: isOpen,
  });
}
