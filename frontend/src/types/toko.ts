export interface Toko {
  id: string;
  saudagar_id: string;
  nama_toko: string;
  deskripsi?: string;
  alamat?: string;
  kota?: string;
  lokasi: string;
  no_telepon?: string;
  is_open: boolean;
  created_at: string;
}

export interface TokoListQuery {
  saudagar_id?: string;
  is_open?: boolean;
}

export interface TokoListResponse {
  data: Toko[];
  total: number;
}

export interface TokoDetailResponse {
  data: Toko;
}

export interface TokoBySaudagarResponse {
  saudagar_id: string;
  data: Toko[];
  total: number;
}

export interface UpdateTokoInput {
  NamaToko?: string | null;
  Deskripsi?: string | null;
  Alamat?: string | null;
  Kota?: string | null;
  Lokasi?: string | null;
  NoTelepon?: string | null;
  IsOpen?: boolean | null;
}

export interface CreateTokoRequest {
  saudagar_id: string;
  nama_toko: string;
  deskripsi?: string;
  alamat?: string;
  kota?: string;
  lokasi: string;
  no_telepon?: string;
  is_open?: boolean | null;
}

export interface EditTokoRequest {
  nama_toko: string;
  deskripsi?: string;
  alamat?: string;
  kota?: string;
  lokasi: string;
  no_telepon?: string;
  is_open: boolean;
}

export interface PatchTokoRequest {
  nama_toko?: string | null;
  deskripsi?: string | null;
  alamat?: string | null;
  kota?: string | null;
  lokasi?: string | null;
  no_telepon?: string | null;
  is_open?: boolean | null;
}
