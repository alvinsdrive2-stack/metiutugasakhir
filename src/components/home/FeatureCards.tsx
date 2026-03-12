"use client";

import {
  Activity,
  BarChart3,
  Clock,
  FileText,
  Shield,
  UserCheck,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Activity,
    title: "Analisis Fungsi Paru",
    description: "Pemeriksaan spirometri komprehensif dengan parameter FVC, FEV1, dan PEF",
    color: "primary",
  },
  {
    icon: Shield,
    title: "Deteksi Dini TB",
    description: "Identifikasi pola restriktif dan obstruktif terkait tuberkulosis",
    color: "accent",
  },
  {
    icon: BarChart3,
    title: "Visualisasi Hasil",
    description: "Grafik dan chart interaktif untuk memahami hasil pemeriksaan",
    color: "success",
  },
  {
    icon: FileText,
    title: "Laporan Lengkap",
    description: "Interpretasi medis dan rekomendasi treatment otomatis",
    color: "info",
  },
];

const steps = [
  {
    number: "01",
    title: "Input Data Pasien",
    description: "Masukkan informasi pasien seperti nama, umur, tinggi, dan berat badan",
    icon: UserCheck,
  },
  {
    number: "02",
    title: "Analisis Otomatis",
    description: "Sistem menganalisis data spirometri berdasarkan nilai prediksi",
    icon: Zap,
  },
  {
    number: "03",
    title: "Lihat Hasil",
    description: "Dapatkan hasil, interpretasi, dan rekomendasi medis",
    icon: FileText,
  },
];

export function FeatureCards() {
  return (
    <div className="space-y-12">
      {/* Features Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const colorMap: Record<string, string> = {
            primary: "text-primary bg-primary/10 border-primary/20",
            accent: "text-accent bg-accent/10 border-accent/20",
            success: "text-success bg-success/10 border-success/20",
            info: "text-info bg-info/10 border-info/20",
          };

          return (
            <div
              key={feature.title}
              className="group glass-card rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl border mb-4 transition-transform group-hover:scale-110",
                  colorMap[feature.color]
                )}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* How it Works */}
      <div className="glass-card rounded-3xl p-8 md:p-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary mb-4">
            <Clock className="h-4 w-4" />
            Proses Sederhana
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Bagaimana Cara Kerjanya?
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] right-0 h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}

                <div className="flex flex-col items-center text-center">
                  {/* Number badge */}
                  <div className="relative mb-4">
                    <div className="absolute inset-0 animate-pulse-ring rounded-full border border-primary/30" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-lg">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                      {step.number}
                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
