import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'Beranda - UMKM Lumajang',
    loadComponent: () => import('./pages/beranda').then((m) => m.Beranda),
  },
  {
    path: 'profil/:id',
    title: 'Profil UMKM - UMKM Lumajang',
    loadComponent: () => import('./pages/profil').then((m) => m.Profil),
  },
  {
    path: 'pengaduan',
    title: 'Pengaduan, Kritik & Masukan - UMKM Lumajang',
    loadComponent: () => import('./pages/pengaduan').then((m) => m.PengaduanPage),
  },
  // ---- Admin ----
  {
    path: 'admin/login',
    title: 'Login Admin - UMKM Lumajang',
    loadComponent: () => import('./pages/admin/login').then((m) => m.Login),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/admin/admin-layout').then((m) => m.AdminLayout),
    children: [
      { path: '', pathMatch: 'full', title: 'Dasbor - Admin UMKM',
        loadComponent: () => import('./pages/admin/dashboard').then((m) => m.Dashboard) },
      { path: 'umkm', title: 'Data UMKM - Admin UMKM',
        loadComponent: () => import('./pages/admin/umkm-list').then((m) => m.UmkmList) },
      { path: 'umkm/baru', title: 'Tambah UMKM - Admin UMKM',
        loadComponent: () => import('./pages/admin/umkm-form').then((m) => m.UmkmForm) },
      { path: 'umkm/:id/edit', title: 'Ubah UMKM - Admin UMKM',
        loadComponent: () => import('./pages/admin/umkm-form').then((m) => m.UmkmForm) },
      { path: 'master', title: 'Kategori & Kecamatan - Admin UMKM',
        loadComponent: () => import('./pages/admin/master-data').then((m) => m.MasterData) },
      { path: 'pengaduan', title: 'Kelola Pengaduan - Admin UMKM',
        loadComponent: () => import('./pages/admin/pengaduan-admin').then((m) => m.PengaduanAdmin) },
    ],
  },
  { path: '**', redirectTo: '' },
];