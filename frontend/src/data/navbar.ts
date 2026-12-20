import { NavbarType } from "../types/navbar";
import { BiSolidDashboard } from 'solid-icons/bi'
import { FaSolidStoreAlt } from 'solid-icons/fa'
import { MdFillStore } from "solid-icons/md";

export const NavbarUserData: NavbarType[] = [
  {
    id: 'dashboard',
    label: 'Beranda',
    pathName: '/dashboard',
    icon: BiSolidDashboard,
  },
  {
    id: 'jelajah-toko',
    label: 'Daftar Toko',
    pathName: '/toko',
    icon: FaSolidStoreAlt,
  },
  {
    id: 'katalog-produk',
    label: 'Belanja Produk',
    pathName: '/produk',
    icon: LuShoppingBag,
  },
  {
    id: 'keranjang',
    label: 'Keranjang & Favorit',
    pathName: '/keranjang',
    icon: LuShoppingCart,
    subMenu: [
      {
        id: 'keranjang-saya',
        label: 'Keranjang Belanja',
        pathName: '/keranjang/list',
        icon: LuShoppingCart,
      },
      {
        id: 'toko-favorit',
        label: 'Toko Favorit',
        pathName: '/keranjang/favorit',
        icon: LuHeart,
      },
    ],
  },
  {
    id: 'pesanan-saya',
    label: 'Riwayat Pesanan',
    pathName: '/pesanan',
    icon: LuReceipt,
  },
  {
    id: 'peta-lokasi',
    label: 'Peta Lokasi Toko',
    pathName: '/peta-lokasi',
    icon: LuMapPin,
  },
  {
    id: 'pages',
    label: 'Informasi & Bantuan',
    pathName: '/pages',
    icon: LuFileText,
    subMenu: [
      {
        id: 'panduan-belanja',
        label: 'Cara Belanja',
        pathName: '/pages/panduan',
        icon: LuFileText,
      },
      {
        id: 'syarat-ketentuan',
        label: 'Syarat & Ketentuan',
        pathName: '/pages/syarat-ketentuan',
        icon: LuFileText,
      },
    ],
  },
  {
    id: 'profile',
    label: 'Profil Saya',
    pathName: '/profile',
    icon: LuUser,
  },
];



export const NavbarSaudagarData: NavbarType[] = [
  {
    id: 'dashboard',
    label: 'Dashboard Usaha',
    pathName: '/saudagar/dashboard',
    icon: BiSolidDashboard,
  },
  {
    id: 'daftar-toko',
    label: 'Kelola Toko',
    pathName: '/saudagar/toko',
    icon: FaSolidStoreAlt,
    subMenu: [
      {
        id: 'semua-toko',
        label: 'Daftar Toko Saya',
        pathName: '/saudagar/toko/list',
        icon: MdFillStore,
      },
      {
        id: 'tambah-toko',
        label: 'Buka Toko Baru',
        pathName: '/saudagar/toko/tambah',
        icon: LuCirclePlus,
      },
    ],
  },
  {
    id: 'produk',
    label: 'Manajemen Produk',
    pathName: '/saudagar/produk',
    icon: LuShoppingBag,
    subMenu: [
      {
        id: 'katalog-produk',
        label: 'Stok & Katalog',
        pathName: '/saudagar/produk/katalog',
        icon: LuPackage,
      },
      {
        id: 'kategori-produk',
        label: 'Kategori & Harga',
        pathName: '/saudagar/produk/kategori',
        icon: LuTags,
      },
    ],
  },
  {
    id: 'transaksi',
    label: 'Penjualan & Keuangan',
    pathName: '/saudagar/transaksi',
    icon: LuReceipt,
    subMenu: [
      {
        id: 'pesanan-masuk',
        label: 'Pesanan Masuk',
        pathName: '/saudagar/transaksi/riwayat',
        icon: LuList,
      },
      {
        id: 'keuangan-komisi',
        label: 'Saldo & Bagi Hasil',
        pathName: '/saudagar/transaksi/keuangan',
        icon: LuWallet,
      },
    ],
  },
  {
    id: 'laporan',
    label: 'Laporan Usaha',
    pathName: '/saudagar/laporan',
    icon: LuChartBar,
  },
  {
    id: 'mitra-staf',
    label: 'Tim & Kasir Toko',
    pathName: '/saudagar/tim',
    icon: LuUsers,
    subMenu: [
      {
        id: 'data-staf',
        label: 'Daftar Staf',
        pathName: '/saudagar/tim/list',
        icon: LuList,
      },
      {
        id: 'akses-staf',
        label: 'Hak Akses Kasir',
        pathName: '/saudagar/tim/akses',
        icon: LuUserCheck,
      },
    ],
  },
  {
    id: 'peta-lokasi',
    label: 'Titik Lokasi Toko',
    pathName: '/saudagar/peta-lokasi',
    icon: LuMapPin,
  },
  {
    id: 'pages',
    label: 'Panduan Mitra',
    pathName: '/saudagar/pages',
    icon: LuFileText,
    subMenu: [
      {
        id: 'panduan',
        label: 'Panduan Saudagar',
        pathName: '/saudagar/pages/panduan',
        icon: LuFileText,
      },
      {
        id: 'syarat-ketentuan',
        label: 'Kebijakan Penjual',
        pathName: '/saudagar/pages/syarat-ketentuan',
        icon: LuFileText,
      },
    ],
  },
  {
    id: 'profile',
    label: 'Profil Saudagar',
    pathName: '/saudagar/profile',
    icon: LuUser,
  },
  {
    id: 'pengaturan',
    label: 'Pengaturan Toko',
    pathName: '/saudagar/pengaturan',
    icon: LuSettings,
  },
];
