export interface User {
  id: string;
  username: string;
  // Field Password tidak disertakan karena menggunakan tag `json:"-"` di Go
  Email?: string | null; // Pointer *string di Go bisa bernilai null atau tidak ada
}

export interface Saudagar extends User {
  role: string;
}
