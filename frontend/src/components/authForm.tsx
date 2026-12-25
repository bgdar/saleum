import { useLocation } from "@solidjs/router";
import { createSignal, Show } from "solid-js";

interface AuthFormProps {
  // *Bgdar : next admin
  currentObjeck: "user" | "toko" | "admin", // User / Toko 
  mode: "login" | "register";
  onSubmit: (data: { username: string; password: string; storeName?: string }) => Promise<void>;
  isLoading?: boolean;
  errorMessage?: string | null;
}

export function AuthForm(props: AuthFormProps) {
  const [username, setUsername] = createSignal("");
  const [password, setPassword] = createSignal("");
  const [storeName, setStoreName] = createSignal("");

  const isRegister = () => props.mode === "register";

  let location  = useLocation(); 

  // jika login ganti register dan sebalinya
const linkConnected = 
  location.pathname.endsWith("/login")
    ? location.pathname.replace(/\/login$/, "/register")
    : location.pathname.replace(/\/register$/, "/login");



  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    await props.onSubmit({
      username: username(),
      password: password(),
      ...(isRegister() ? { storeName: storeName() } : {}),
    });
  };

  return (
    <div class="flex flex-col md:flex-row w-full max-w-4xl mx-auto bg-surface text-ink rounded-xl shadow-md overflow-hidden border border-line">
      {/* Bagian Kiri / Atas (Mobile: flex-col urutan pertama) */}
      <div class="flex flex-col justify-center p-8 bg-primary text-surface md:w-1/2">
        <span class="inline-block w-fit px-2.5 py-1 mb-3 text-xs font-semibold rounded-md bg-secondary text-ink">
          {isRegister() ? "User Baru" : `Portal ${props.currentObjeck}`}
        </span>
        <h2 class="text-2xl font-bold mb-2">
          {isRegister() ? `Daftarkan  ${props.currentObjeck} Anda` : "Selamat Datang Kembali"}
        </h2>
        <p class="text-surface/80 text-sm">
          {isRegister()
            ? "Buat akun saudagar dan mulai kelola toko Anda dengan mudah."
            : "Masuk ke dashboard toko untuk memantau pesanan dan produk."}
        </p>
      </div>

      {/* Bagian Form (Mobile: flex-col urutan kedua) */}
      <form onSubmit={handleSubmit} class="flex   flex-col gap-4 p-8 bg-surface md:w-1/2">
        <h3 class="text-xl font-semibold text-ink">
          {isRegister() ? "Register Store" : "Login Store"}
        </h3>

        <Show when={props.errorMessage}>
          <div class="p-3 text-sm text-red-600 bg-red-500/10 border border-red-500/30 rounded-lg">
            {props.errorMessage}
          </div>
        </Show>

        <Show when={isRegister()}>
          <div class="flex flex-col gap-1">
            <label class="text-sm font-medium text-ink">Nama Lengkap</label>
            <input
              type="text"
              required
              value={storeName()}
              onInput={(e) => setStoreName(e.currentTarget.value)}
              placeholder={`Contoh: ${props.currentObjeck} Saleum Jaya`}
              class="px-3 py-2 bg-main text-ink placeholder:text-muted border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </Show>

        <div class="flex flex-col gap-1">
          <label class="text-sm font-medium text-ink">Username</label>
          <input
            type="text"
            required
            value={username()}
            onInput={(e) => setUsername(e.currentTarget.value)}
            placeholder="Masukkan username"
            class="px-3 py-2 bg-main text-ink placeholder:text-muted border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div class="flex flex-col gap-1">
          <label class="text-sm font-medium text-ink">Password</label>
          <input
            type="password"
            required
            value={password()}
            onInput={(e) => setPassword(e.currentTarget.value)}
            placeholder="••••••••"
            class="px-3 py-2 bg-main text-ink placeholder:text-muted border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <button
          type="submit"
          disabled={props.isLoading}
          class="mt-2 py-2.5 px-4 bg-primary hover:opacity-90 disabled:opacity-50 text-surface font-medium rounded-lg transition-opacity cursor-pointer"
        >
          {props.isLoading ? "Memproses..." : isRegister() ? "Daftar Sekarang" : "Masuk"}
        </button>


{/* Tombol Connected Link: hanya tampil jika props.linkConnected bernilai truthy (bukan null/kosong) */}
        <div class="pt-3 mt-1 border-t border-line flex flex-col items-center gap-2">
        <span class="text-xs text-muted">
        {isRegister() ? "Sudah memiliki akun?" : "Belum memiliki akun?"}
        </span>
        <a
        href={linkConnected}
        class="w-full py-2 px-4 text-center text-sm font-medium text-ink bg-main hover:bg-secondary/20 border border-line rounded-lg transition-colors"
        >
        {isRegister() ? "Masuk ke Akun" : "Daftar Akun Baru"}
        </a>
        </div>
      </form>

       
    </div>
  );
}
