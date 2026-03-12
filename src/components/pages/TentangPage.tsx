"use client";

import { Heart, Shield, Users, Award, Target, Sparkles } from "lucide-react";
import { SharedNavbar } from "@/components/layout/SharedNavbar";
import { AnimatedLungs } from "@/components/ui/animated-lungs";

export function TentangPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] to-[#bfdbfe]">
      <SharedNavbar />

      {/* Hero Section */}
      <div className="relative z-10 px-6 py-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl mb-8">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                
                <h1 className="text-4xl lg:text-5xl font-bold text-[#000000] mb-4 leading-tight">
                  Sistem Deteksi TB Berbasis{" "}
                  <span className="text-[#3b82f6]">Spirometri</span>
                </h1>
                <p className="text-lg text-[#666666] leading-relaxed mb-6">
                  SpiroTB adalah sistem inovatif yang menggunakan teknologi spirometri
                  untuk deteksi dini tuberkulosis. Menggabungkan kecerdasan buatan dan
                  analisis medis profesional untuk hasil yang akurat.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-[#000]" />
                    </div>
                    <span className="text-sm text-[#666666]">Terverifikasi Medis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-[#000]" />
                    </div>
                    <span className="text-sm text-[#666666]">Data Aman</span>
                  </div>
                </div>
              </div>

              <div className="lg:w-[400px]">
                <div className="bg-gradient-to-br from-[#dbeafe] via-[#93c5fd] to-[#60a5fa] rounded-3xl p-8 shadow-2xl relative h-[280px]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <AnimatedLungs size={350} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#dbeafe] to-[#93c5fd] flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-[#000000]" />
              </div>
              <h2 className="text-2xl font-bold text-[#000000] mb-4">Visi</h2>
              <p className="text-[#666666] leading-relaxed">
                Menjadi sistem deteksi TB terdepan yang dapat diakses oleh masyarakat luas,
                membantu mengurangi angka penularan tuberkulosis melalui deteksi dini yang akurat.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#bfdbfe] to-[#93c5fd] flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-[#000000]" />
              </div>
              <h2 className="text-2xl font-bold text-[#000000] mb-4">Misi</h2>
              <ul className="space-y-3">
                {[
                  "Menyediakan alat deteksi TB yang akurat dan terjangkau",
                  "Meningkatkan kesadaran masyarakat tentang kesehatan paru",
                  "Mendukung program pemerintah dalam eliminasi TB",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#666666]">
                    <span className="w-2 h-2 rounded-full bg-[#3b82f6] mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Values */}
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-[#000000] mb-8">Nilai-Nilai Kami</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Shield,
                  title: "Akurasi",
                  description: "Hasil analisis yang presisi dan terpercaya",
                  color: "from-[#dbeafe] to-[#93c5fd]",
                },
                {
                  icon: Heart,
                  title: "Empati",
                  description: "Memahami kebutuhan pasien dengan hati",
                  color: "from-[#bfdbfe] to-[#dbeafe]",
                },
                {
                  icon: Users,
                  title: "Kolaborasi",
                  description: "Bekerja sama dengan tenaga kesehatan",
                  color: "from-[#93c5fd] to-[#60a5fa]",
                },
              ].map((value, i) => (
                <div
                  key={i}
                  className="text-center p-6 rounded-3xl bg-gradient-to-br from-[#f3f4f6] to-[#e5e7eb] hover:from-[#dbeafe]/30 hover:to-[#bfdbfe]/30 transition-all group"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <value.icon className="w-8 h-8 text-[#000000]" />
                  </div>
                  <h3 className="font-bold text-[#000000] mb-2">{value.title}</h3>
                  <p className="text-sm text-[#666666]">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
