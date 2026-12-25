export interface User {
  id: string;
  username: string;
  // Field Password tidak disertakan karena menggunakan tag `json:"-"` di Go
  email?: string | null; // Pointer *string di Go bisa bernilai null atau tidak ada
}

export interface Saudagar extends User {
  role: "user" | "saudagar";
}

export interface tokenJwt {
  user_id: string;
  username: string;
  role?: string;

  // Bawaan dari jwt.RegisteredClaims (semuanya opsional)
  // * https://github.com/golang-jwt/jwt/blob/main/registered_claims.go
  iss?: string; // Issuer
  sub?: string; // Subject
  aud?: string | string[]; // Audience (bisa single string atau array of strings)
  exp?: number; // Expiration Time (Unix timestamp dalam detik)
  nbf?: number; // Not Before (Unix timestamp dalam detik)
  iat?: number; // Issued At (Unix timestamp dalam detik)
  jti?: string; // JWT ID
}

export interface AuthResponse {
  user: User | Saudagar;
  token: string;
  expires: string; // time.Time di Go otomatis di-encode menjadi string ISO 8601 (contoh: "2026-12-22T20:17:00Z")
  message?: string;
}
export type AuthAccount = User | Saudagar;

export type ProfileAccount = User | Saudagar;

export interface ProfileStat {
  label: string;
  value: string | number;
}

export interface ProfileItemCard {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  imageUrl?: string;
}

export interface ProfilePageData {
  account: ProfileAccount;
  displayName?: string;
  tagline?: string;
  location?: string;
  avatarUrl?: string;
  bannerGradient?: string;
  rating?: number;
  badges?: string[];
  stats: ProfileStat[];
  monthlyStats?: ProfileStat[];
  tabs?: string[];
  featuredItems: ProfileItemCard[];
  claimedItems?: ProfileItemCard[];
}

export function isSaudagar(account: ProfileAccount): account is Saudagar {
  return (
    "role" in account &&
    typeof account.role === "string" &&
    account.role.length > 0
  );
}

export function formatEmail(email?: string | null): string {
  if (!email) return "Email belum diatur";
  return email;
}
