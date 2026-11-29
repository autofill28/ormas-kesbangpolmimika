import Link from "next/link";
import RevealOnScroll from "@/components/animations/RevealOnScroll";

const STEPS = [
  {
    number: "01",
    title: "Persiapan Berkas",
    description: "Siapkan Akta Notaris, NPWP, AD/ART, SK Pengurus, Surat Domisili, dan pas foto.",
    delay: 40,
  },
  {
    number: "02",
    title: "Registrasi Daring",
    description: "Lengkapi formulir online di SI-ORMAS dan unggah seluruh dokumen persyaratan.",
    delay: 90,
  },
  {
    number: "03",
    title: "Verifikasi Lapangan",
    description: "Tim Bakesbangpol Mimika memvalidasi dokumen serta meninjau sekretariat.",
    delay: 140,
  },
  {
    number: "04",
    title: "Penerbitan SKT",
    description: "SKT resmi diterbitkan, tercatat di basis data daerah, dan dapat diunduh.",
    delay: 190,
  },
];

export default function RegistrationFlow() {
  return (
    <section id="alur-syarat" className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6">
        <RevealOnScroll animation="fade-up" duration={450}>
          <div className="max-w-xl mb-12 sm:mb-14">
            <p className="text-[12px] font-medium text-[#0071E3] tracking-[0.01em] mb-1.5">
              Prosedur Resmi
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-semibold text-[#1D1D1F] font-heading tracking-[-0.032em] leading-[1.12]">
              Alur Penerbitan SKT.
            </h2>
            <p className="mt-2.5 text-[15px] text-[#6E6E73] tracking-[-0.01em]">
              Empat tahapan sesuai Permendagri No. 57 Tahun 2017.
            </p>
          </div>
        </RevealOnScroll>

        {/* Clean Open 4-Column Editorial Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-12 sm:pb-14 border-b border-black/[0.06]">
          {STEPS.map((step) => (
            <RevealOnScroll key={step.number} animation="fade-up" delay={step.delay} duration={500}>
              <div>
                <span className="text-[12px] font-mono text-[#86868B]">{step.number}</span>
                <h3 className="text-[18px] font-semibold text-[#1D1D1F] font-heading tracking-[-0.015em] mt-2">
                  {step.title}
                </h3>
                <p className="text-[14px] text-[#6E6E73] leading-[1.55] mt-2">
                  {step.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Subtle Minimal CTA */}
        <RevealOnScroll animation="fade-up" delay={140} duration={500}>
          <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[17px] sm:text-[19px] font-medium text-[#1D1D1F] tracking-[-0.015em]">
              Siap mendaftarkan organisasi Anda secara resmi?
            </p>
            <div className="flex items-center gap-5 shrink-0">
              <Link
                href="/register"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium transition-colors"
              >
                Daftar Akun
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#0071E3] hover:underline"
              >
                <span>Masuk Portal</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
