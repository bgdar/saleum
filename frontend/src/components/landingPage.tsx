import { Title } from "@solidjs/meta";
import { useNavigate } from "@solidjs/router";
import { CgHello } from "solid-icons/cg";
import { getStoredUser, getValidToken } from "../helpers/localStorage";
import { isSaudagar, ProfileAccount } from "../types/user";
import { createEffect, createSignal } from "solid-js";


export const SaleumLanding = () => {
  const navigate = useNavigate();

  const [token, setToken] = createSignal<string | null>(null);
  const [user, setUser] = createSignal<ProfileAccount | null>(null);


  createEffect(
    // melacak dependency (otomatis jalan saat mount & saat pathname berubah)
    () => location.pathname,
    // effectFn: menjalankan pembacaan localStorage di browser
    () => {
      if (typeof window === "undefined") return;

      const validToken = getValidToken();
      const storedUser = getStoredUser();


      setToken(validToken);
      setUser(storedUser);
    }
  );


  const handleSaleumAction = () => {
    // const currentToken = token() ?? getValidToken();
    // const currentUser = user() ?? getStoredUser();

    if (!token || !user) {
      navigate("/user/auth/login");
      return;
    }

    // Jika struct User tidak punya field 'role', anggap sebagai "user"
    const rawRole =
      "role" in user && typeof user.role === "string"
        ? user.role.trim().toLowerCase()
        : "user";

    if (rawRole === "saudagar" || isSaudagar(user)) {
      navigate("/saudagar");
      return;
    }

    navigate("/user");
  };
  return (
    <section class="bg fg relative flex h-screen min-h-screen w-full items-center justify-center overflow-hidden px-4 py-6 select-none">
      <Title>Saleum</Title>

      {/* BARIS ATAS: label kecil kiri, tengah, dan kanan */}
      <div class="pointer-events-none absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between gap-3">
        <span class="text-muted style-pill bg-surface px-2.5 py-1 text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase">
          01 / KUTA BARO — ACEH
        </span>
        <span class="fg hidden md:inline text-xs font-extrabold tracking-[0.2em] uppercase">
          PEHABAN • MEULHEUE • GAMPONG
        </span>
        <span class="fg text-xs sm:text-sm font-black tracking-wider uppercase">
          SALEUM TEUKA
        </span>
      </div>

      {/* TEKS BESAR KANAN ATAS  */}
      <div class="pointer-events-none absolute top-[18%] right-4 sm:top-[20%] sm:right-10 md:right-16 text-right">
        <span class="text-muted block text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase mb-1">
          AKSES CEPAT
        </span>
        <p class="fg text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight">
          text lain
        </p>
      </div>

      {/* TEKS SAMPING KIRI */}
      <div class="pointer-events-none hidden sm:flex flex-col gap-1 absolute left-4 sm:left-6 top-[36%] max-w-42.5">
        <span class="text-muted text-[10px] font-bold uppercase tracking-[0.2em]">
          Sapaan Awal
        </span>
        <p class="fg text-base md:text-lg font-extrabold leading-tight">
          Peu haba ureung meukat?
        </p>
        <span class="text-muted text-[11px] italic">
          lapak lokal • langkah pertama
        </span>
      </div>

      {/* TEKS SAMPING KANAN */}
      <div class="pointer-events-none hidden md:flex flex-col items-end text-right gap-1 absolute right-6 top-[56%] max-w-[180px]">
        <span class="text-muted text-[10px] font-bold uppercase tracking-[0.2em]">
          Jalur Masuk
        </span>
        <p class="fg text-base md:text-lg font-extrabold leading-tight">
          User & Saudagar
        </p>
        <span class="text-muted text-[11px]">
          satu pintu • dua peran
        </span>
      </div>

      {/* PUSAT TENGAH: Kotak .style-box dengan Icon & Tombol "saleum" */}
      <div class="relative z-10 flex flex-col items-center text-center">
        <span class="text-muted mb-2 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase">
          SELAMAT DATANG DI RUANG
        </span>

        <div class="bg-surface style-box flex flex-col items-center gap-4 px-6 py-6 sm:px-8 sm:py-7">
          <div class="bg-secondary style-pill flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center">
            <CgHello
              size={52}
              color="currentColor"
              title="Saleum"
              class="text-primary h-12 w-12 sm:h-14 sm:w-14"
            />
          </div>

          <h1 class="fg text-xl sm:text-2xl font-black tracking-wider uppercase">
            SALEUM
          </h1>

          <button
            type="button"
            onClick={handleSaleumAction}
            class="bg-primary style-btn px-7 py-2.5 text-base sm:text-lg font-black tracking-wide cursor-pointer"
          >
            saleum
          </button>
        </div>

        <span class="text-muted mt-2.5 text-[10px] sm:text-xs">
          ketuk tombol untuk melanjutkan sesi
        </span>
      </div>

      {/* TEKS BESAR KIRI BAWAH (seperti "text lain" ukuran raksasa di kiri bawah) */}
      <div class="pointer-events-none absolute bottom-[12%] left-4 sm:bottom-[14%] sm:left-8 md:left-12">
        <span class="text-muted style-pill bg-surface inline-block px-2 py-0.5 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">
          SOROTAN HALAMAN
        </span>
        <p class="fg text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black leading-[0.88] tracking-tighter">
          text lain
        </p>
      </div>

      {/* BARIS BAWAH: label kecil kiri, tengah, dan kanan */}
      <div class="pointer-events-none absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between gap-3">
        <span class="fg text-xs sm:text-sm font-extrabold">
          Meuripee • Rame • Teupeuh
        </span>
        <span class="text-muted text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase">
          VERSI LOKAL • 100VH
        </span>
        <span class="fg text-xs sm:text-sm font-black tracking-wider uppercase">
          BEU SELAMAT JALAN
        </span>
      </div>
    </section>
  );
};
