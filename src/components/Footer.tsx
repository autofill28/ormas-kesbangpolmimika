import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="kontak" className="bg-[#F5F5F7] text-[#6E6E73] border-t border-black/[0.08] py-12">
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6 space-y-8 text-[13px]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-black/[0.08]">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/pic/logo_kabupatenmimika_removebg.png"
              alt="Lambang Kabupaten Mimika"
              width={32}
              height={32}
              className="h-8 w-auto object-contain shrink-0"
            />
            <Image
              src="/assets/pic/meno_adapted.png"
              alt="Logo Meno Sodak Kanda"
              width={32}
              height={32}
              className="h-8 w-auto object-contain shrink-0"
            />
            <div>
              <p className="font-semibold text-[#1D1D1F] tracking-[-0.01em]">
                Badan Kesatuan Bangsa dan Politik Kabupaten Mimika
              </p>
              <p className="text-[12px] text-[#86868B]">
                Jl. Cenderawasih SP3 – Kuala Kencana, Timika, Papua Tengah 99910
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[12px]">
            <a href="tel:076621057" className="hover:text-[#1D1D1F] transition-colors">
              (0766) 21057
            </a>
            <a href="mailto:kesbangpol@mimikakab.go.id" className="hover:text-[#1D1D1F] transition-colors">
              kesbangpol@mimikakab.go.id
            </a>
            <span className="text-[#86868B]">Sen–Kam 08.00–15.30 WIT · Jum 08.00–14.30</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#86868B]">
          <p>&copy; 2026 Bakesbangpol Kabupaten Mimika · Meno Sodak Kanda</p>
          <div className="flex flex-wrap items-center gap-5 text-[#6E6E73]">
            <a href="#beranda" className="hover:text-[#1D1D1F] transition-colors">
              Beranda
            </a>
            <a href="#daftar-ormas" className="hover:text-[#1D1D1F] transition-colors">
              Direktori
            </a>
            <a href="#alur-syarat" className="hover:text-[#1D1D1F] transition-colors">
              Alur SKT
            </a>
            <Link href="/login" className="hover:text-[#1D1D1F] transition-colors">
              Masuk Portal
            </Link>
            <a
              href="https://mimikakab.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D1D1F] transition-colors"
            >
              mimikakab.go.id
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
