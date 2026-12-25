import { Title } from '@solidjs/meta';
import { createEffect, createSignal } from 'solid-js';
import { isSaudagar, ProfileAccount } from '../types/user';
import { VerticalNavbar } from '../components/navbar';
import { RouteSectionProps } from '@solidjs/router';
import { navbarCurrent } from '../helpers/navbar';
import { getStoredUser, getValidToken } from '../helpers/localStorage';


// 
// INI LAYOUT UNTUK /SAUDAGAR/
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

  const [authTick, setAuthTick] = createSignal(0);

  // Menyimpan user/saudagar aktif dari localStorage (bisa bertipe User maupun Saudagar)
  const [account, setAccount] = createSignal<ProfileAccount | null>(null);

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
    <main class="bg fg min-h-screen w-full px-4 py-6">
      <Title>Dashboard - Solid App</Title>

      {/* Grid utama: di mobile 1 kolom rata ke bawah, di desktop sidebar kiri + konten */}
      <div class="mx-auto flex max-w-7xl  gap-5 lg:grid-cols-[260px_1fr] lg:items-stretch">
        <aside class="w-full">
          <VerticalNavbar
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

        <div class="min-w-0">
          {props.children}
        </div>
      </div>
    </main>
  );
}
