'use client';

import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  ORMAS_CALENDAR_DATA,
  calculateExpiryStatus,
} from '@/data/ormas-calendar-data';

export default function OrmasKalenderPage() {
  // Selected ormas for calendar view
  const [selectedOrmasId, setSelectedOrmasId] = useState<string>('ORM-001');
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 8, 1)); // September 2026
  const [showDetailModal, setShowDetailModal] = useState<boolean>(false);

  const activeOrmas = useMemo(() => {
    return ORMAS_CALENDAR_DATA.find((o) => o.id === selectedOrmasId) || ORMAS_CALENDAR_DATA[0] || null;
  }, [selectedOrmasId]);

  const expiryCalc = useMemo(() => {
    if (!activeOrmas?.tanggalKadaluarsa) return null;
    return calculateExpiryStatus(activeOrmas.tanggalKadaluarsa);
  }, [activeOrmas]);

  // Calendar calculations
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  const daysOfWeek = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const startingDayIndex = (firstDayOfMonth + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  if (!activeOrmas || !expiryCalc) {
    return (
      <div className="space-y-6 pb-12">
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center mx-auto">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Belum Ada Organisasi Terdaftar</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Kalender masa berlaku SKT akan otomatis aktif setelah organisasi Anda diverifikasi dan diterbitkan SKT oleh Kesbangpol.
          </p>
          <div className="pt-2">
            <Link
              href="/dashboard-ormas"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-xs hover:bg-blue-500 transition-colors"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const startDate = new Date(activeOrmas.tanggalMulai);
  const expiryDate = new Date(activeOrmas.tanggalKadaluarsa);

  const isStartMonth = startDate.getFullYear() === year && startDate.getMonth() === month;
  const isExpiryMonth = expiryDate.getFullYear() === year && expiryDate.getMonth() === month;

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Kalender Masa Berlaku SKT Organisasi
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Pemantauan tanggal terbit dan perhitungan jatuh tempo perpanjangan izin SKT.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => setShowDetailModal(true)}
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <svg className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>Lihat Detail</span>
          </button>
          <Link
            href="/dashboard-ormas/organisasi"
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors"
          >
            Kelola Berkas Organisasi
          </Link>
        </div>
      </div>

      {/* Main Status & Countdown Summary Card */}
      <div className="bg-slate-900 text-white rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10">
          <div>
            <span className="text-xs font-mono text-slate-400 block">
              {activeOrmas.nomorSk}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5">
              {activeOrmas.namaOrmas} {activeOrmas.singkatan && `(${activeOrmas.singkatan})`}
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Ketua Umum: <strong className="text-white">{activeOrmas.ketuaUmum}</strong> &bull; Distrik {activeOrmas.distrik}
            </p>
          </div>

          <div className="self-start md:self-auto shrink-0">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                expiryCalc.status === 'kadaluarsa'
                  ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                  : expiryCalc.status === 'segera_berakhir'
                  ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  expiryCalc.status === 'kadaluarsa'
                    ? 'bg-rose-400'
                    : expiryCalc.status === 'segera_berakhir'
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
                }`}
              />
              {expiryCalc.statusLabel}
            </span>
          </div>
        </div>

        {/* Key Dates Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 text-xs">
          <div className="p-4 sm:p-5">
            <span className="text-slate-400 text-[11px] font-medium block">Tanggal Mulai Terbit</span>
            <p className="text-sm sm:text-base font-bold text-white mt-1">
              {new Date(activeOrmas.tanggalMulai).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
            <span className="text-[11px] text-slate-400 mt-0.5 block">Resmi Dicatat Bakesbangpol</span>
          </div>

          <div className="p-4 sm:p-5">
            <span className="text-slate-400 text-[11px] font-medium block">Tanggal Kadaluarsa / Berakhir</span>
            <p className="text-sm sm:text-base font-bold text-amber-300 mt-1">
              {new Date(activeOrmas.tanggalKadaluarsa).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
            <span className="text-[11px] text-slate-400 mt-0.5 block">Batas Akhir Legalitas SKT</span>
          </div>

          <div className="p-4 sm:p-5">
            <span className="text-slate-400 text-[11px] font-medium block">Kalkulasi Sisa Waktu</span>
            <p className="text-sm sm:text-base font-bold text-white mt-1">
              {expiryCalc.message}
            </p>
            <span className="text-[11px] text-slate-400 mt-0.5 block">Masa Berlaku {activeOrmas.masaBerlakuTahun} Tahun</span>
          </div>
        </div>
      </div>

      {/* Visual Calendar Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 space-y-5 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {monthNames[month]} {year}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Kalender bulanan pemantauan agenda dan jatuh tempo SKT
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              title="Bulan Lalu"
              aria-label="Bulan Sebelumnya"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setCurrentDate(new Date(2026, 8, 1))}
              className="px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors cursor-pointer"
            >
              Bulan Ini
            </button>
            <button
              type="button"
              onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              title="Bulan Depan"
              aria-label="Bulan Berikutnya"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Days of Week */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          {daysOfWeek.map((d) => (
            <div key={dayKey(d)} className="py-1">{d}</div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {Array.from({ length: startingDayIndex }).map((_, i) => (
            <div key={`empty-${i}`} className="min-h-[70px] rounded-lg bg-slate-50/40 dark:bg-slate-800/20" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const isToday = year === 2026 && month === 8 && dayNum === 9;
            const isStartDay = isStartMonth && startDate.getDate() === dayNum;
            const isExpiryDay = isExpiryMonth && expiryDate.getDate() === dayNum;

            return (
              <div
                key={dayNum}
                className={`min-h-[70px] sm:min-h-[85px] p-2 rounded-lg border transition-colors flex flex-col justify-between ${
                  isExpiryDay
                    ? 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-700 ring-1 ring-rose-400/60'
                    : isStartDay
                    ? 'bg-blue-50/80 dark:bg-blue-950/30 border-blue-300 dark:border-blue-700 ring-1 ring-blue-400/60'
                    : isToday
                    ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-700'
                    : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold w-6 h-6 rounded-md flex items-center justify-center ${
                      isToday
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : isExpiryDay
                        ? 'bg-rose-600 text-white font-bold'
                        : isStartDay
                        ? 'bg-blue-700 text-white font-bold'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {dayNum}
                  </span>
                  {isToday && (
                    <span className="hidden sm:inline-block text-[10px] font-medium text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/60 px-1.5 py-0.5 rounded">
                      Hari Ini
                    </span>
                  )}
                </div>

                <div className="mt-1">
                  {isStartDay && (
                    <span className="block text-[10px] font-medium text-blue-800 dark:text-blue-200 bg-blue-100 dark:bg-blue-900/60 px-1.5 py-0.5 rounded truncate">
                      Mulai Terbit SKT
                    </span>
                  )}
                  {isExpiryDay && (
                    <span className="block text-[10px] font-medium text-rose-800 dark:text-rose-200 bg-rose-100 dark:bg-rose-900/60 px-1.5 py-0.5 rounded truncate">
                      Jatuh Tempo SKT
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Guide Box for Renewal */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Petunjuk Perpanjangan SKT Ormas</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Pengurus ormas disarankan mengajukan berkas perpanjangan paling lambat <strong>30 s/d 60 hari</strong> sebelum tanggal kadaluarsa berakhir agar status keabsahan organisasi tetap aktif.
          </p>
        </div>

        <Link
          href="/dashboard-ormas/panduan"
          className="shrink-0 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-xs transition-colors text-center"
        >
          Lihat Syarat Perpanjangan
        </Link>
      </div>

      {/* Ormas Detail Modal Dialog */}
      {showDetailModal && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 overflow-y-auto modal-backdrop"
          onClick={() => setShowDetailModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-xl max-w-xl w-full shadow-xl border border-slate-200 dark:border-slate-800 relative my-auto max-h-[90vh] flex flex-col overflow-hidden modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                    {activeOrmas.jenisOrmas}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">{activeOrmas.id}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {activeOrmas.namaOrmas}
                </h3>
                {activeOrmas.singkatan && (
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                    Singkatan: {activeOrmas.singkatan}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowDetailModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
                aria-label="Tutup modal"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              <div
                className={`p-3.5 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  expiryCalc.status === 'kadaluarsa'
                    ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                    : expiryCalc.status === 'segera_berakhir'
                    ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                    : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                }`}
              >
                <div>
                  <span className="text-[11px] font-medium opacity-80 block">Status Masa Berlaku</span>
                  <p className="text-xs sm:text-sm font-bold mt-0.5">{expiryCalc.statusLabel}</p>
                  <p className="text-[11px] opacity-90 mt-0.5">{expiryCalc.message}</p>
                </div>
                <div className="sm:text-right border-t sm:border-t-0 pt-1.5 sm:pt-0 border-current/10 shrink-0">
                  <span className="text-[11px] font-medium opacity-80 block">Durasi</span>
                  <span className="text-xs font-mono font-semibold">{activeOrmas.masaBerlakuTahun} Tahun</span>
                </div>
              </div>

              <dl className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-b border-slate-100 dark:border-slate-800 text-xs">
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Nomor SKT</dt>
                  <dd className="font-mono font-semibold text-slate-900 dark:text-white break-all sm:text-right">{activeOrmas.nomorSk}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Tanggal Mulai Terbit</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 sm:text-right">
                    {new Date(activeOrmas.tanggalMulai).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Tanggal Kadaluarsa</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 sm:text-right">
                    {new Date(activeOrmas.tanggalKadaluarsa).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Ketua Umum</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100 sm:text-right">{activeOrmas.ketuaUmum}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Wilayah Distrik</dt>
                  <dd className="text-slate-800 dark:text-slate-200 sm:text-right">Distrik {activeOrmas.distrik}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium shrink-0">Alamat Sekretariat</dt>
                  <dd className="text-slate-800 dark:text-slate-200 leading-relaxed sm:text-right">{activeOrmas.alamat}</dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-slate-500 dark:text-slate-400 font-medium">Kontak Resmi</dt>
                  <dd className="text-slate-800 dark:text-slate-200 break-words sm:text-right">{activeOrmas.telepon} &bull; {activeOrmas.email}</dd>
                </div>
              </dl>
            </div>

            {/* Actions */}
            <div className="px-5 py-3.5 bg-slate-50/70 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors text-center cursor-pointer"
              >
                Cetak Profil
              </button>
              <button
                type="button"
                onClick={() => setShowDetailModal(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors text-center cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

function dayKey(d: string) {
  return d;
}
