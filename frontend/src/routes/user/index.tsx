import { Title } from '@solidjs/meta';

// The layout's index page: what /users itself renders inside users.tsx.
// Without an index, /users would fall through to the [...404] catch-all.
// export default function UsersIndex() {
//   return (
//     <section>
//       <Title>Users - Solid App</Title>
//       <ul>
//
//         {/*<For each={Object.entries(users)}>
//           {([id, user]) => (
//             <li>
//               <a href={paths.users(Number(id))}>{user.name}</a>
//             </li>
//           )}
//           </For>
//           */}
//       </ul>
//     </section>
//   );
// }
import { createEffect, createSignal, For, Show } from "solid-js";
import { RiFinanceShoppingBagLine } from "solid-icons/ri";
import { formatEmail, isSaudagar, ProfileAccount } from '../../types/user';
import { getStoredUser, getValidToken } from '../../helpers/localStorage';
import { useLocation } from '@solidjs/router';

export interface DashboardProps {
  getValidToken: () => string | null;
  getStoredUser: () => ProfileAccount | null;
  loginPath?: string;
}

export default function DashboardUser  (props: DashboardProps)  {

  const [notifOpen, setNotifOpen] = createSignal(false);
  const [notifications] = createSignal([
    { id: "n1", text: "2 pesanan baru masuk ke lapak" },
    { id: "n2", text: "Sinkronisasi data profil berhasil" },
  ]);

  const location = useLocation(); 

  const profilLink = `${location.pathname}/profile`

  const [authTick, setAuthTick] = createSignal(0);
  const [account, setAccount] = createSignal<ProfileAccount | null>(null);

  createEffect(
    () => authTick(),
    () => {
      if (typeof window === "undefined") return;

      const token = getValidToken();
      const storedUser = getStoredUser();

      if (!token || !storedUser) {
        setAccount(null);
        // navigate("/login", { replace: true });
        return;
      }

      setAccount(storedUser);
    }
  );

  const roleBadge = () => {
    const current = account();
    if (!current) return "User";
    return isSaudagar(current) ? current.role : "User";
  };

  const username = () => account()?.username ?? "Memuat...";
  const initials = () =>
    (account()?.username ?? "US").slice(0, 2).toUpperCase();

  return (
    <section class="grid grid-cols-1 gap-5 md:grid-cols-2 w-full h-full">
      {/* ATAS (span 2 kolom di tablet/desktop): Menu Notifikasi & Profil */}
      <header class="bg-surface style-box  relative flex flex-wrap items-center justify-between gap-4 p-4 md:col-span-2">
        <div>
          <p class="text-muted text-xs font-semibold uppercase">
            Dashboard {roleBadge()}
          </p>
          <h1 class="fg text-lg font-bold">
            Selamat datang, {username()}
          </h1>
        </div>

        <div class="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-expanded={notifOpen()}
            class="bg fg style-btn relative px-3 py-2 text-xs font-semibold"
          >
            <span>Notifikasi</span>
            <span class="bg-accent style-pill ml-2 px-1.5 py-0.5 text-[11px] font-bold">
              {notifications().length}
            </span>
          </button>

          <a
            href="/profile"
            class="bg style-btn flex items-center gap-3 px-3 py-1.5"
          >
            <div class="text-right">
              <div class="fg text-xs font-bold">{username()}</div>
              <div class="text-muted text-[11px]">
                {formatEmail(account()?.Email)}
              </div>
            </div>
            <span class="bg-primary style-pill flex h-9 w-9 items-center justify-center text-xs font-bold">
              {initials()}
            </span>
          </a>
        </div>

        {/* Dropdown Notifikasi saat diklik */}
        <Show when={notifOpen()}>
          <div class="bg-surface style-box absolute right-4 top-full z-20 mt-2 w-72 p-3">
            <div class="fg mb-2 text-xs font-bold">Notifikasi Terbaru</div>
            <ul class="space-y-2 text-xs">
              <For each={notifications()}>
                {(item) => (
                  <li class="bg style-pill px-2.5 py-2 fg">{item.text}</li>
                )}
              </For>
            </ul>
          </div>
        </Show>
      </header>

      {/* TENGAH (span 2 kolom di tablet/desktop): Lingkaran & Icon <RiFinanceShoppingBagLine /> */}
      <div class="bg-surface style-box flex min-h-[260px] flex-col items-center justify-center gap-3 p-6 md:col-span-2">
        <div class="bg-secondary style-circle flex h-28 w-28 items-center justify-center">
          <RiFinanceShoppingBagLine size={20}   class="text-primary h-12 w-12" />
        </div>
        <p class="fg text-sm font-bold">Pusat Lapak & Belanja</p>
        <p class="text-muted text-center text-xs">
          Kelola produk, pesanan, dan aktivitas utama dari satu tempat.
        </p>
      </div>

      <div class="bg-surface style-box flex items-center justify-between gap-4 p-4">
        <div>
          <span class="text-muted text-xs font-semibold uppercase">
            Aktivitas Hari Ini
          </span>
          <p class="fg mt-1 text-xl font-bold">24 Item</p>
        </div>
        <span class="bg-secondary style-pill px-3 py-1 text-xs font-semibold">
          +12%
        </span>
      </div>

      <div class="bg-surface style-box flex items-center justify-between gap-4 p-4">
        <div>
          <span class="text-muted text-xs font-semibold uppercase">
            Status Akun
          </span>
          <p class="fg mt-1 text-xl font-bold">{roleBadge()}</p>
        </div>
        <a
          href={profilLink}
          class="bg-primary style-btn px-3 py-1.5 text-xs font-semibold"
        >
          Lihat Profil
        </a>
      </div>
    </section>
  );
};
