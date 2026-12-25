import { AUTH_STORAGE_KEYS } from "../types/auth";
import {
  AuthAccount,
  AuthResponse,
  ProfileAccount,
  Saudagar,
  User,
} from "../types/user";

/**
 * Menyimpan hasil login/register (token, waktu kedaluwarsa, dan data user) ke localStorage
 */
export function saveAuthSession(auth: AuthResponse): void {
  localStorage.setItem(AUTH_STORAGE_KEYS.TOKEN, auth.token);
  localStorage.setItem(AUTH_STORAGE_KEYS.EXPIRES, auth.expires);
  // Sesuaikan fallback key jika backend mengirim 'user', 'saudagar', atau 'data'
  const userData = auth.user ?? auth.saudagar;
  if (userData && typeof userData === "object") {
    localStorage.setItem(AUTH_STORAGE_KEYS.USER, JSON.stringify(userData));
  }
}

/**
 * Menghapus seluruh data sesi dari localStorage (digunakan saat logout atau token expired)
 */
export function clearAuthSession(): void {
  localStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
  localStorage.removeItem(AUTH_STORAGE_KEYS.EXPIRES);
  localStorage.removeItem(AUTH_STORAGE_KEYS.USER);
}

/**
 * Mengecek apakah waktu expires (string ISO 8601 dari Go) sudah melewati waktu sekarang
 */
export function isTokenExpired(): boolean {
  const expires = localStorage.getItem(AUTH_STORAGE_KEYS.EXPIRES);
  if (!expires) return true;

  // Normalisasi nanodetik Go (.597386847+07:00 -> .597+07:00) agar aman di semua browser
  const normalizedExpires = expires.replace(/(\.\d{3})\d+/, "$1");
  const expirationTimestamp = Date.parse(normalizedExpires);

  // const expirationTimestamp = Date.parse(expires);
  // if (Number.isNaN(expirationTimestamp)) return true;

  // Beri buffer 10 detik agar tidak gagal di tengah request jaringan
  return Date.now() >= expirationTimestamp - 10_000;
}

/**
 * Mengambil token yang masih valid. Jika sudah kedaluwarsa, otomatis membersihkan storage
 */
export function getValidToken(): string | null {
  const token = localStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
  if (!token) return null;

  if (isTokenExpired()) {
    clearAuthSession();
    return null;
  }

  return token;
}
/**
 * Mengambil data User atau Saudagar dari localStorage jika sesi masih aktif
 */

export function getStoredUser<T = ProfileAccount>(): T | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(AUTH_STORAGE_KEYS.USER);
  if (!raw || raw === "undefined" || raw === "null") {
    return null;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    // Hapus hanya key auth_user yang rusak tanpa menghapus auth_token
    localStorage.removeItem(AUTH_STORAGE_KEYS.USER);
    return null;
  }
}

/**
 * Helper  untuk membuat header Authorization siap pakai pada fetch()
 */
export function getAuthHeaders(): Record<string, string> {
  const token = getValidToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
