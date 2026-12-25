import { CgPathExclude, CgProfile } from "solid-icons/cg";
import { NavbarType } from "../types/navbar";
import {
  BiRegularTransfer,
  BiSolidDashboard,
  BiSolidPackage,
} from "solid-icons/bi";
import {
  FaRegularMap,
  FaSolidBook,
  FaSolidBookOpen,
  FaSolidMoneyBillWave,
  FaSolidStoreAlt,
  FaSolidSwatchbook,
} from "solid-icons/fa";
import {
  MdFillStore,
  MdOutlineProduction_quantity_limits,
  MdRoundBorder_color,
} from "solid-icons/md";
import {
  RiBusinessCalendarScheduleLine,
  RiBusinessCustomerService2Line,
  RiDocumentPagesFill,
  RiDocumentPagesLine,
  RiFinanceShoppingBagLine,
  RiFinanceShoppingCart2Line,
  RiFinanceShoppingCartLine,
  RiHealthMedicalHeartLine,
  RiSystemAddCircleLine,
  RiUserFacesAdminLine,
} from "solid-icons/ri";
import { ImProfile } from "solid-icons/im";
import { BsPinMap } from "solid-icons/bs";
import {
  AiOutlineDatabase,
  AiOutlineProduct,
  AiTwotoneShopping,
} from "solid-icons/ai";
import { TbOutlineReportAnalytics } from "solid-icons/tb";
import { IoSettingsOutline } from "solid-icons/io";

export const NavbarUserData: NavbarType[] = [
  {
    id: "user dashboard",
    label: "Beranda",
    pathName: "/user",
    icon: BiSolidDashboard,
  },
  {
    id: "jelajah-toko",
    label: "Daftar Toko",
    pathName: "user/toko",
    icon: FaSolidStoreAlt,
  },
  {
    id: "katalog-produk",
    label: "Belanja Produk",
    pathName: "/produk",
    icon: RiFinanceShoppingBagLine,
  },
  {
    id: "keranjang",
    label: "Keranjang & Favorit",
    pathName: "user/keranjang",
    icon: RiFinanceShoppingCartLine,
    subMenu: [
      {
        id: "keranjang-saya",
        label: "Keranjang Belanja",
        pathName: "/keranjang/list",
        icon: RiFinanceShoppingCart2Line,
      },
      {
        id: "toko-favorit",
        label: "Toko Favorit",
        pathName: "/keranjang/favorit",
        icon: RiHealthMedicalHeartLine,
      },
    ],
  },
  {
    id: "pesanan-saya",
    label: "Riwayat Pesanan",
    pathName: "/pesanan",
    icon: RiBusinessCalendarScheduleLine,
  },
  {
    id: "peta-lokasi",
    label: "Peta Lokasi Toko",
    pathName: "/peta-lokasi",
    icon: FaRegularMap,
  },
  {
    id: "pages",
    label: "Informasi & Bantuan",
    pathName: "/pages",
    icon: RiDocumentPagesLine,
    subMenu: [
      {
        id: "panduan-belanja",
        label: "Cara Belanja",
        pathName: "/pages/panduan",
        icon: FaSolidBook,
      },
      {
        id: "syarat-ketentuan",
        label: "Syarat & Ketentuan",
        pathName: "/pages/syarat-ketentuan",
        icon: RiBusinessCustomerService2Line,
      },
    ],
  },
  {
    id: "profile",
    label: "Profil Saya",
    pathName: "/profile",
    icon: CgProfile,
  },
];

export const NavbarSaudagarData: NavbarType[] = [
  {
    id: "dashboard soudagar ",
    label: "Dashboard Usaha",
    pathName: "/saudagar/dashboard",
    icon: AiOutlineProduct,
  },
  {
    id: "daftar-toko",
    label: "Kelola Toko",
    pathName: "/saudagar/toko",
    icon: FaSolidStoreAlt,
    subMenu: [
      {
        id: "semua-toko",
        label: "Daftar Toko Saya",
        pathName: "/saudagar/toko/list",
        icon: MdFillStore,
      },
      {
        id: "tambah-toko",
        label: "Buka Toko Baru",
        pathName: "/saudagar/toko/tambah",
        icon: RiSystemAddCircleLine,
      },
    ],
  },
  {
    id: "produk",
    label: "Manajemen Produk",
    pathName: "/saudagar/produk",
    icon: AiTwotoneShopping,
    subMenu: [
      {
        id: "katalog-produk",
        label: "Stok & Katalog",
        pathName: "/saudagar/produk/katalog",
        icon: BiSolidPackage,
      },
      {
        id: "kategori-produk",
        label: "Kategori & Harga",
        pathName: "/saudagar/produk/kategori",
        icon: MdOutlineProduction_quantity_limits,
      },
    ],
  },
  {
    id: "transaksi",
    label: "Penjualan & Keuangan",
    pathName: "/saudagar/transaksi",
    icon: BiRegularTransfer,
    subMenu: [
      {
        id: "pesanan-masuk",
        label: "Pesanan Masuk",
        pathName: "/saudagar/transaksi/riwayat",
        icon: MdRoundBorder_color,
      },
      {
        id: "keuangan-komisi",
        label: "Saldo & Bagi Hasil",
        pathName: "/saudagar/transaksi/keuangan",
        icon: FaSolidMoneyBillWave,
      },
    ],
  },
  {
    id: "laporan",
    label: "Laporan Usaha",
    pathName: "/saudagar/laporan",
    icon: TbOutlineReportAnalytics,
  },
  {
    id: "mitra-staf",
    label: "Tim & Kasir Toko",
    pathName: "/saudagar/tim",
    icon: CgPathExclude,
    subMenu: [
      {
        id: "data-staf",
        label: "Daftar Staf",
        pathName: "/saudagar/tim/list",
        icon: AiOutlineDatabase,
      },
      {
        id: "akses-staf",
        label: "Hak Akses Kasir",
        pathName: "/saudagar/tim/akses",
        icon: RiUserFacesAdminLine,
      },
    ],
  },
  {
    id: "peta-lokasi",
    label: "Titik Lokasi Toko",
    pathName: "/saudagar/peta-lokasi",
    icon: BsPinMap,
  },
  {
    id: "pages",
    label: "Panduan Mitra",
    pathName: "/saudagar/pages",
    icon: RiDocumentPagesFill,
    subMenu: [
      {
        id: "panduan",
        label: "Panduan Saudagar",
        pathName: "/saudagar/pages/panduan",
        icon: FaSolidBookOpen,
      },
      {
        id: "syarat-ketentuan",
        label: "Kebijakan Penjual",
        pathName: "/saudagar/pages/syarat-ketentuan",
        icon: FaSolidSwatchbook,
      },
    ],
  },
  {
    id: "profile",
    label: "Profil Saudagar",
    pathName: "/saudagar/profile",
    icon: ImProfile,
  },
  {
    id: "pengaturan",
    label: "Pengaturan Toko",
    pathName: "/saudagar/pengaturan",
    icon: IoSettingsOutline,
  },
];
