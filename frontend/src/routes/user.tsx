import { Title } from '@solidjs/meta';
import { createEffect, createSignal, Show } from 'solid-js';
import { isSaudagar, ProfileAccount } from '../types/user';
import { VerticalNavbar } from '../components/navbar';
import { RouteSectionProps, useLocation } from '@solidjs/router';
import { navbarCurrent } from '../helpers/navbar';
import { getStoredUser, getValidToken } from '../helpers/localStorage';
import { BtnMobileMenu } from '../components/btnMobileMenu';
import { SkipWords } from '../constan';
import { Action } from "@solidjs/router";
import { AiOutlineShop } from 'solid-icons/ai';


// 
// INI LAYOUT UNTUK /USER/
//


export default function Dashboard(
  props: RouteSectionProps

) {
  const [activePath, setActivePath] = createSignal("/dashboard");
  const [notifOpen, setNotifOpen] = createSignal(false);
  const [notifications] = createSignal([
    { id: "n1", text: "2 pesanan baru masuk ke lapak" },
    { id: "n2", text: "Sinkronisasi data profil berhasil" },
  ]);

  const locations = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = createSignal(false);

  const [authTick, setAuthTick] = createSignal(0);

  // Menyimpan user/saudagar aktif dari localStorage (bisa bertipe User maupun Saudagar)
  const [account, setAccount] = createSignal<ProfileAccount | null>(null);


  const skipRegex = new RegExp(`/(${SkipWords.join("|")})\\b`, "i");
  const skipPage = () => skipRegex.test(location.pathname);

  createEffect(
    () => authTick(),
    () => {
      if (typeof window === "undefined") return;

      const token = getValidToken();
      const storedUser = getStoredUser();

      if (!token || !storedUser) {
        setAccount(null);
        // window.location.href = "/user/login"
        // navigate("/login", { replace: true });
        return;
      }

      setAccount(storedUser);
    }
  );




  const navbar = navbarCurrent(account())

  return (



    <main class="bg-main text-ink flex h-screen w-full overflow-hidden">




      {/*  VERSI DESKTOP: Navbar 1 screen penuh di sebelah kiri (tidak ikut ter-scroll) */}
      <aside
        class={`${skipPage() ? "hidden" : "hidden lg:block"
          } h-full w-65 shrink-0 border-r border-line bg-surface p-4`}
      >

        <div class="mb-4 border-b border-line pb-4">
          <a
            href="/"
            class="group flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-main"
          >
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-surface shadow-xs transition-transform group-hover:scale-105">
              <AiOutlineShop size={22} />
            </div>

            <div class="min-w-0">
              <span class="block truncate text-base font-bold tracking-tight text-ink">
                Saleum
              </span>
              <span class="block truncate text-xs text-muted">
                Beranda Toko
              </span>
            </div>
          </a>
        </div>        <VerticalNavbar
          items={navbar}
          activePath={activePath()}
          onNavigate={(item) => {
            if (!item.subMenu?.length) {
              setActivePath(item.pathName);
            }
          }}
          class="h-full max-w-none"
        />
      </aside>

      {/*  VERSI MOBILE: Drawer dari kiri, dikontrol dengan <Show> */}
      <Show when={!skipPage() && mobileNavOpen()}>
        <div class="fixed inset-0 z-40 flex lg:hidden">
          {/* Backdrop gelap di belakang navbar (klik untuk menutup) */}
          <div
            onClick={() => setMobileNavOpen(false)}
            class="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
          />

          <aside class="relative z-10 h-full w-65 max-w-[80vw] bg-surface border-r border-line p-4 shadow-2xl">


            <VerticalNavbar
              items={navbar}
              activePath={activePath()}
              onNavigate={(item) => {
                if (!item.subMenu?.length) {
                  setActivePath(item.pathName);
                  setMobileNavOpen(false); // Otomatis tutup drawer setelah memilih menu
                }
              }}
              class="h-full max-w-none"
            />
          </aside>
        </div>
      </Show>

      {/* KONTEN SEBELAH KANAN: Bebas di-scroll tanpa mengganggu navbar */}
      <section
        class={`min-w-0 flex-1 overflow-y-auto ${skipPage() ? "" : "px-4 py-6 lg:px-8"
          }`}
      >
        <div class={skipPage() ? "h-full w-full" : "mx-auto max-w-6xl"}>
          {props.children}
        </div>
      </section>      {/*  tombol bulat mobile di kiri bawah */}

      <Show when={!skipPage()}>
        <BtnMobileMenu
          isOpen={mobileNavOpen()}
          onToggle={() => setMobileNavOpen((prev) => !prev)}
        />
      </Show>

    </main>
  );
}
