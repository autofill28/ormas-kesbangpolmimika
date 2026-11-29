'use client';

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import TableBadge from '@/components/dashboard/TableBadge';
import { INITIAL_JABATAN } from '@/data/dashboard-data';
import { JabatanItem } from '@/types/dashboard';

export default function DatabaseJabatanPage() {
  const [jabatanList, setJabatanList] = useState<JabatanItem[]>(INITIAL_JABATAN);
  const [showModal, setShowModal] = useState(false);
  const [newKode, setNewKode] = useState('');
  const [newNama, setNewNama] = useState('');
  const [newTingkat, setNewTingkat] = useState<'Utama' | 'Pengurus Harian' | 'Pembina/Penasihat' | 'Divisi'>('Pengurus Harian');
  const [newDeskripsi, setNewDeskripsi] = useState('');

  const [sortField, setSortField] = useState<keyof JabatanItem>('namaJabatan');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const handleSort = (field: keyof JabatanItem) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sorted = [...jabatanList].sort((a, b) => {
    let valA = a[sortField] ?? '';
    let valB = b[sortField] ?? '';
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleAddJabatan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNama || !newKode) return;

    const item: JabatanItem = {
      id: `JBT-00${jabatanList.length + 1}`,
      kode: newKode.toUpperCase(),
      namaJabatan: newNama,
      tingkat: newTingkat,
      deskripsi: newDeskripsi || 'Jabatan struktur organisasi.',
      status: 'aktif',
    };

    setJabatanList([...jabatanList, item]);
    setNewKode('');
    setNewNama('');
    setNewDeskripsi('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Master Data Jabatan Organisasi
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Struktur tingkatan jabatan resmi pengurus Ormas yang terdaftar di Kesbangpol.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors shrink-0 cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          <span>Tambah Jabatan Baru</span>
        </button>
      </div>

      {/* Jabatan Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead className="bg-slate-50/80 dark:bg-slate-950/50 text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider text-[11px] border-b border-slate-200/80 dark:border-slate-800 select-none">
              <tr>
                <th
                  onClick={() => handleSort('kode')}
                  className="py-3 px-4 sm:px-6 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors group"
                >
                  <div className="flex items-center gap-1">
                    <span>Kode</span>
                    <span className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200">
                      {sortField === 'kode' ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}
                    </span>
                  </div>
                </th>
                <th
                  onClick={() => handleSort('namaJabatan')}
                  className="py-3 px-4 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors group"
                >
                  <div className="flex items-center gap-1">
                    <span>Nama Jabatan</span>
                    <span className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200">
                      {sortField === 'namaJabatan' ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}
                    </span>
                  </div>
                </th>
                <th
                  onClick={() => handleSort('tingkat')}
                  className="py-3 px-4 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors group"
                >
                  <div className="flex items-center gap-1">
                    <span>Tingkat Struktur</span>
                    <span className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200">
                      {sortField === 'tingkat' ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}
                    </span>
                  </div>
                </th>
                <th
                  onClick={() => handleSort('deskripsi')}
                  className="py-3 px-4 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors group"
                >
                  <div className="flex items-center gap-1">
                    <span>Deskripsi Tugas</span>
                    <span className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200">
                      {sortField === 'deskripsi' ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}
                    </span>
                  </div>
                </th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {sorted.map((j) => (
                <tr key={j.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4 sm:px-6 font-mono text-xs font-medium text-slate-600 dark:text-slate-400">
                    {j.kode}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">{j.namaJabatan}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-md">
                      {j.tingkat}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400 max-w-xs">{j.deskripsi}</td>
                  <td className="py-3.5 px-4">
                    <TableBadge status={j.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add Jabatan */}
      {showModal && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 overflow-y-auto modal-backdrop"
          onClick={() => setShowModal(false)}
        >
          <form
            onSubmit={handleAddJabatan}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-xl max-w-md w-full shadow-xl border border-slate-200 dark:border-slate-800 my-auto max-h-[90vh] flex flex-col overflow-hidden modal-card"
          >
            <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 shrink-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">Tambah Jabatan Baru</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Tutup"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs overflow-y-auto flex-1">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Kode Jabatan</label>
                <input
                  type="text"
                  required
                  placeholder="KETUM, BENDA, KORBID..."
                  value={newKode}
                  onChange={(e) => setNewKode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none font-mono uppercase text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Nama Jabatan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Koordinator Humas"
                  value={newNama}
                  onChange={(e) => setNewNama(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Tingkat Struktur</label>
                <select
                  value={newTingkat}
                  onChange={(e) => setNewTingkat(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-medium outline-none text-slate-900 dark:text-slate-100"
                >
                  <option value="Utama">Utama</option>
                  <option value="Pengurus Harian">Pengurus Harian</option>
                  <option value="Pembina/Penasihat">Pembina/Penasihat</option>
                  <option value="Divisi">Divisi</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Deskripsi Tugas</label>
                <textarea
                  rows={3}
                  placeholder="Deskripsi tugas dan fungsi..."
                  value={newDeskripsi}
                  onChange={(e) => setNewDeskripsi(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50/70 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-full sm:w-auto px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg text-center cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg text-center cursor-pointer"
              >
                Simpan Jabatan
              </button>
            </div>
          </form>
        </div>,
        document.body
      )}
    </div>
  );
}
