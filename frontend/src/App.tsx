import { Loading, Show } from 'solid-js';
import { paths, Router } from './router';
import './App.css';
import { useLocation, useNavigate } from '@solidjs/router';
import { SaleumLanding } from './components/landingPage';
//
// export default function App() {
//   return (
//     <Router>
//       {(props) => (
//         <>
//
//           <Loading fallback={
//
//
//             <Loading />
//
//
//           }>
//
//
//             {props.children}
//           </Loading>
//
//         </>
//       )}
//     </Router>
//   );
// }

function AppShell(props: { children?: unknown }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isRoot = () => location.pathname === "/";



  return (
    <Show when={isRoot()} fallback={<>{props.children}</>}>
      <SaleumLanding />
    </Show>
  );
}

export default function App() {
  return (
    // render halaamn utama secara default  
    // akaan masuk ke halaman dashboard setiap jenis user , jika sudah login 
    <Router children={(props) => <AppShell>{props.children}</AppShell>} />
  );
}
