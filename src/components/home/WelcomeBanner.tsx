"use client";

import { Activity, ArrowRight, Shield, Stethoscope, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePatientStore } from "@/store/patientStore";

export function WelcomeBanner() {
  const { patients } = usePatientStore();

  const hour = new Date().getHours();
  let greeting = "Selamat Pagi";
  if (hour >= 12 && hour < 17) greeting = "Selamat Siang";
  else if (hour >= 17) greeting = "Selamat Malam";

  return (
    <div className="relative overflow-hidden rounded-3xl">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-[hsl(192,70%,25%)] to-accent/80" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 cellular-pattern opacity-20" />

      {/* Animated elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-cellular" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-2xl animate-cellular" style={{ animationDelay: '-5s' }} />

      {/* Content */}
      <div className="relative z-10 p-8 md:p-12">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-1.5 text-sm text-white/90 mb-6">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse shadow-[0_0_8px_hsl(var(--success))]" />
            Sistem Aktif & Siap Digunakan
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            {greeting}! <br />
            <span className="text-white/90">Sistem Deteksi</span>{" "}
            <span className="text-accent">Tuberkulosis</span>
          </h1>

          {/* Description */}
          <p className="text-lg text-white/70 mb-8 max-w-2xl">
            Analisis fungsi paru dengan teknologi spirometri untuk deteksi dini TB.
            Masukkan data pasien untuk memulai pemeriksaan.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="glass rounded-2xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-accent mb-1">
                <Shield className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-white">98.5%</p>
              <p className="text-xs text-white/60">Akurasi</p>
            </div>
            <div className="glass rounded-2xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-success mb-1">
                <Stethoscope className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-white">{patients.length}</p>
              <p className="text-xs text-white/60">Pasien</p>
            </div>
            <div className="glass rounded-2xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-white/80 mb-1">
                <TrendingUp className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-white">24/7</p>
              <p className="text-xs text-white/60">Tersedia</p>
            </div>
          </div>

          {/* CTA */}
          <Button
            size="lg"
            className="btn-primary-glow gap-2 text-white rounded-full px-8"
            onClick={() => document.getElementById('patient-form')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Activity className="h-5 w-5" />
            Mulai Pemeriksaan
            <ArrowRight className="h-5 w-5 ml-1" />
          </Button>
        </div>
      </div>

      {/* Decorative lungs */}
      <div className="absolute -right-10 -bottom-10 opacity-10">
        <svg width="250" height="250" viewBox="0 0 100 100" className="text-white">
          <path
            d="M50,5 L50,25 M25,25 Q5,35 5,55 Q5,85 25,85 Q40,85 40,65 L40,45 M75,25 Q95,35 95,55 Q95,85 75,85 Q60,85 60,65 L60,45"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
}
