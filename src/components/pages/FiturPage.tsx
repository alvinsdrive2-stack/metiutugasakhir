"use client";

import {
  Activity,
  BarChart3,
  FileText,
  Clock,
  Shield,
  Zap,
  Smartphone,
  Database,
  Target,
} from "lucide-react";
import { SharedNavbar } from "@/components/layout/SharedNavbar";
import { AnimatedLungs } from "@/components/ui/animated-lungs";

const features = [
  {
    icon: Activity,
    title: "Analisis Spirometri Cepat",
    description: "Hasil analisis fungsi paru dalam hitungan detik dengan presisi tinggi",
    color: "from-[#dbeafe] to-[#93c5fd]",
    delay: "0s",
  },
  {
    icon: BarChart3,
    title: "Visualisasi Data Interaktif",
    description: "Grafik dan chart yang mudah dipahami untuk monitoring kondisi pasien",
    color: "from-[#bfdbfe] to-[#93c5fd]",
    delay: "0.2s",
  },
  {
    icon: FileText,
    title: "Laporan Medis Otomatis",
    description: "Generate laporan lengkap dengan interpretasi dan rekomendasi medis",
    color: "from-[#93c5fd] to-[#bfdbfe]",
    delay: "0.4s",
  },
  {
    icon: Shield,
    title: "Deteksi Dini TB",
    description: "Identifikasi dini gejala tuberkulosis berdasarkan parameter spirometri",
    color: "from-[#dbeafe] to-[#bfdbfe]",
    delay: "0.6s",
  },
  {
    icon: Clock,
    title: "Riwayat Pasien Terintegrasi",
    description: "Simpan dan lacak riwayat pemeriksaan pasien secara lengkap",
    color: "from-[#dbeafe] to-[#bfdbfe]",
    delay: "0.8s",
  },
  {
    icon: Zap,
    title: "Proses Cepat & Efisien",
    description: "Alur kerja yang dioptimalkan untuk pemeriksaan tanpa hambatan",
    color: "from-[#93c5fd] to-[#dbeafe]",
    delay: "1s",
  },
];

export function FiturPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] to-[#bfdbfe]">
      <SharedNavbar />

      {/* Hero Section */}
      <div className="relative z-10 px-6 py-16">
        <div className="max-w-[1400px] mx-auto">

          {/* Hero Card */}
          <div className="bg-gradient-to-br from-[#60a5fa] via-[#93c5fd] to-[#dbeafe] rounded-3xl p-8 lg:p-12 shadow-2xl mb-16 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30 translate-x-[400px]">
              <AnimatedLungs size={500} />
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-2 mb-6">
                  <Target className="w-4 h-4 text-white" />
                  <span className="text-sm font-medium text-white">
                    Akurasi Tinggi
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  Deteksi TB dengan Presisi
                </h2>
                <p className="text-white/90 leading-relaxed mb-6">
                  Sistem kami menggunakan algoritma canggih untuk menganalisis parameter spirometri
                  dan memberikan hasil yang akurat dalam waktu singkat.
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    "AI-Powered",
                    "Real-time Analysis",
                    "Secure Storage",
                    "Easy Export",
                  ].map((tag, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                  style={{ animationDelay: feature.delay }}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-[#000000]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#000000] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[#666666] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Technical Specs */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-[#000000] mb-2">Spesifikasi Teknis</h2>
              <p className="text-[#666666]">Dibangun dengan teknologi terkini untuk performa optimal</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Smartphone,
                  title: "Responsif",
                  description: "Dapat diakses dari berbagai perangkat dengan tampilan yang optimal",
                  color: "from-[#dbeafe] to-[#93c5fd]",
                },
                {
                  icon: Database,
                  title: "Penyimpanan Aman",
                  description: "Data pasien tersimpan dengan enkripsi dan keamanan berlapis",
                  color: "from-[#bfdbfe] to-[#93c5fd]",
                },
                {
                  icon: Zap,
                  title: "Performa Cepat",
                  description: "Hasil instan tanpa loading lama dengan optimasi yang canggih",
                  color: "from-[#93c5fd] to-[#60a5fa]",
                },
              ].map((spec, i) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={i}
                    className="text-center p-6 rounded-3xl bg-gradient-to-br from-[#f3f4f6] to-[#e5e7eb] group"
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${spec.color} flex items-center justify-center mx-auto mb-4`}>
                      <Icon className="w-7 h-7 text-[#000000]" />
                    </div>
                    <h3 className="font-semibold text-[#000000] mb-2">{spec.title}</h3>
                    <p className="text-sm text-[#666666]">{spec.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
