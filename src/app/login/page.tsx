"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginUserAction } from "@/actions/auth";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!username || !password) {
      setErrorMessage("Silakan isi Alamat E-Mail dan Kata Sandi Anda.");
      return;
    }

    setIsLoading(true);

    try {
      const result = await loginUserAction({ username, password });

      if (!result.success || !result.user) {
        setErrorMessage(
          result.error || "Login gagal. Periksa kembali email dan kata sandi Anda."
        );
        setIsLoading(false);
        return;
      }

      if (typeof window !== "undefined") {
        localStorage.setItem("kesbangpol_user", JSON.stringify(result.user));
      }

      if (
        result.user.role === "superadmin" ||
        result.user.role === "verifikator"
      ) {
        router.push("/dashboard");
      } else {
        router.push("/dashboard-ormas");
      }
    } catch (err) {
      console.error("Kesalahan koneksi login:", err);
      setErrorMessage(
        "Gagal menghubungkan ke server. Pastikan layanan database aktif."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 font-sans grid grid-cols-1 lg:grid-cols-12">
      {/* Left Panel: Architectural Institutional Identity (Desktop) */}
      <aside className="hidden lg:flex lg:col-span-5 bg-[#0B192C] text-white p-10 xl:p-12 flex-col justify-between relative overflow-hidden border-r border-slate-800">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        {/* Top Branding */}
        <div className="relative z-10 flex items-center gap-3.5">
          <Image
            src="/assets/pic/logo_kabupatenmimika_removebg.png"
            alt="Lambang Kabupaten Mimika"
            width={44}
            height={44}
            priority
            className="h-11 w-auto object-contain"
          />
          <span className="h-7 w-px bg-white/20" aria-hidden="true" />
          <Image
            src="/assets/pic/meno_adapted.png"
            alt="Logo Bakesbangpol Mimika"
            width={42}
            height={42}
            priority
            className="h-10 w-auto object-contain"
          />
          <div className="pl-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-300">
              Kabupaten Mimika
            </p>
            <p className="text-xs font-medium text-slate-300">
              Badan Kesatuan Bangsa &amp; Politik
            </p>
          </div>
        </div>

        {/* Center Statement */}
        <div className="relative z-10 space-y-6 my-auto py-10 max-w-md">
          <div className="space-y-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/10 text-slate-200 border border-white/10">
              Sistem Informasi Layanan Publik
            </span>
            <h1 className="text-3xl font-bold tracking-tight leading-[1.2] font-heading text-white">
              Portal Administrasi &amp; Pendaftaran Ormas
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Platform terpadu untuk pengajuan Surat Keterangan Terdaftar (SKT),
              verifikasi berkas legalitas, dan pemantauan status organisasi secara
              transparan.
            </p>
          </div>

          <ul className="space-y-3 pt-2 border-t border-white/10 text-xs text-slate-300">
            <li className="flex items-center gap-2.5">
              <svg
                className="w-4 h-4 text-emerald-400 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Pengajuan &amp; kelengkapan berkas digital terstruktur</span>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                className="w-4 h-4 text-emerald-400 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Pemantauan progres verifikasi oleh tim Kesbangpol</span>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                className="w-4 h-4 text-emerald-400 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Bebas biaya retribusi &amp; tanda terima resmi online</span>
            </li>
          </ul>
        </div>

        {/* Bottom Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-white/10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white font-medium transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span>Kembali ke Beranda</span>
          </Link>
          <span>SI-ORMAS Mimika</span>
        </div>
      </aside>

      {/* Right Panel: Clean Form Area */}
      <main className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-slate-50/40">
        {/* Mobile Header */}
        <div className="flex lg:hidden items-center justify-between pb-6 border-b border-slate-200/80">
          <div className="flex items-center gap-2.5">
            <Image
              src="/assets/pic/logo_kabupatenmimika_removebg.png"
              alt="Lambang Kabupaten Mimika"
              width={32}
              height={32}
              className="h-8 w-auto object-contain"
            />
            <Image
              src="/assets/pic/meno_adapted.png"
              alt="Logo Bakesbangpol Mimika"
              width={32}
              height={32}
              className="h-8 w-auto object-contain"
            />
            <span className="text-xs font-bold text-slate-900">
              SI-ORMAS Mimika
            </span>
          </div>
          <Link
            href="/"
            className="text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            Beranda
          </Link>
        </div>

        {/* Centered Form Box */}
        <div className="w-full max-w-[420px] mx-auto my-auto py-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight font-heading">
                Masuk ke Akun
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Masuk sebagai Administrator Kesbangpol atau Pemohon Ormas.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700 flex items-start gap-2">
                <svg
                  className="w-4 h-4 text-rose-600 shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Alamat Email
                </label>
                <div className="relative">
                  <svg
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <input
                    type="email"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full h-11 pl-10 pr-3.5 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Kata Sandi
                </label>
                <div className="relative">
                  <svg
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className="w-full h-11 pl-10 pr-10 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? "Sembunyikan kata sandi"
                        : "Tampilkan kata sandi"
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 rounded-md transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm rounded-lg transition-colors disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    <span>Memverifikasi Akun...</span>
                  </>
                ) : (
                  <span>Masuk ke Sistem</span>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-200/80 text-center text-xs text-slate-500">
              <span>Belum memiliki akun organisasi? </span>
              <Link
                href="/register"
                className="font-semibold text-slate-900 hover:underline"
              >
                Daftar Akun Baru
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Subtle Note */}
        <p className="text-center lg:text-left text-[11px] text-slate-400 pt-4">
          &copy; {new Date().getFullYear()} Badan Kesatuan Bangsa dan Politik
          Kabupaten Mimika
        </p>
      </main>
    </div>
  );
}
