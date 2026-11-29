import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/animations/RevealOnScroll";

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative w-full min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-20 sm:pb-24 overflow-hidden border-b border-slate-800 bg-slate-950"
    >
      {/* Background Image Pemda dengan Ambient Glow & Matte Overlay */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <Image
          src="/assets/pic/pemda.jpeg"
          alt="Gedung Pemda Mimika"
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover object-center opacity-30"
        />
        {/* Gradient Overlay untuk Kedalaman Visual yang Elegan */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/75 to-slate-950"></div>
        {/* Lightweight Radial Soft Ambient Light */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[350px] sm:h-[450px] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(37, 99, 235, 0.16) 0%, rgba(37, 99, 235, 0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
        {/* Main Hero Title - Apple Display Proportions */}
        <RevealOnScroll animation="fade-up" duration={500} delay={80}>
          <h1 className="text-[30px] sm:text-[42px] md:text-[48px] lg:text-[56px] font-semibold text-white tracking-[-0.036em] leading-[1.1] font-heading max-w-3xl mx-auto">
            Sistem Pelayanan &amp; Legalitas
            <span className="block bg-gradient-to-r from-sky-300 via-blue-200 to-indigo-200 bg-clip-text text-transparent mt-1.5">
              Organisasi Kemasyarakatan.
            </span>
          </h1>
        </RevealOnScroll>

        {/* Action Buttons - Ringkas & Fokus */}
        <RevealOnScroll animation="fade-up" duration={500} delay={150}>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <a
              href="#daftar-ormas"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[14px] sm:text-[15px] tracking-[-0.01em] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Cari Direktori Ormas</span>
            </a>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium text-[14px] sm:text-[15px] tracking-[-0.01em] border border-white/15 transition-colors"
            >
              <span>Daftar Akun Ormas</span>
              <span className="text-sky-300">&rarr;</span>
            </Link>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
}
