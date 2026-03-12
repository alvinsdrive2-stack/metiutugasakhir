"use client";

import { usePatientStore } from "@/store/patientStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Activity, TrendingUp, Award, Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SharedNavbar } from "@/components/layout/SharedNavbar";

// Import components
import { ResultsTable } from "@/components/results/ResultsTable";
import { ResultsChart } from "@/components/charts/ResultsChart";
import { InterpretationCard } from "@/components/results/InterpretationCard";

export default function ResultsPage() {
  const { currentPatient, spirometryResults } = usePatientStore();
  const router = useRouter();

  useEffect(() => {
    if (!currentPatient) {
      router.push("/form");
    }
  }, [currentPatient, router]);

  if (!currentPatient || !spirometryResults.length) {
    return null;
  }

  const formatDate = (dateString: string) => {
    const bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const date = new Date(dateString);
    return `${date.getDate()} ${bulan[date.getMonth()]} ${date.getFullYear()}`;
  };

  // Calculate overall score
  const averagePercent = spirometryResults.reduce((acc, r) => acc + r.persentase, 0) / spirometryResults.length;
  const getOverallStatus = () => {
    if (averagePercent >= 80) return { label: "Normal", color: "text-[#22c55e]", bg: "bg-[#dcfce7]" };
    if (averagePercent >= 70) return { label: "Ringan", color: "text-[#f59e0b]", bg: "bg-[#fef3c7]" };
    if (averagePercent >= 60) return { label: "Sedang", color: "text-[#f97316]", bg: "bg-[#fed7aa]" };
    return { label: "Berat", color: "text-[#ef4444]", bg: "bg-[#fee2e2]" };
  };
  const status = getOverallStatus();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#bfdbfe] to-[#dbeafe]">
      <SharedNavbar />

      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[#3b82f6]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#60a5fa]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 px-6 py-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Back Button */}
          <Link href="/form">
            <Button variant="ghost" className="gap-2 text-[#666666] hover:text-[#000000] mb-8">
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Form
            </Button>
          </Link>

          {/* Header Section */}
          <div className="bg-white rounded-3xl p-8 shadow-xl mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Patient Info */}
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-[#3b82f6]/30" />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#000000] shadow-lg">
                    <span className="text-3xl font-bold text-white">
                      {currentPatient.nama.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#22c55e] shadow-md">
                    <Activity className="h-5 w-5 text-white" />
                  </div>
                </div>

                <div>
                  <h1 className="text-3xl font-bold text-[#000000] mb-1">
                    {currentPatient.nama}
                  </h1>
                  <p className="text-[#666666] flex items-center gap-2">
                    <span className="font-mono">{currentPatient.nomorPasien}</span>
                    <span>•</span>
                    <span>{formatDate(currentPatient.tanggalPemeriksaan)}</span>
                  </p>
                </div>
              </div>

              {/* Overall Status Card */}
              <div className={`flex items-center gap-4 px-6 py-4 rounded-2xl ${status.bg}`}>
                <div className="w-14 h-14 rounded-xl bg-[#000000] flex items-center justify-center shadow-lg">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-[#666666]">Status Keseluruhan</p>
                  <p className={`text-2xl font-bold ${status.color}`}>{status.label}</p>
                </div>
                <div className="ml-4 text-right">
                  <p className="text-sm text-[#666666]">Rata-rata</p>
                  <p className="text-2xl font-bold text-[#000000]">{averagePercent.toFixed(0)}%</p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="p-4 rounded-2xl bg-[#dbeafe]/30 border border-[#3b82f6]/20">
                <p className="text-xs text-[#666666] mb-1">Umur</p>
                <p className="text-xl font-bold text-[#000000]">{currentPatient.umur} tahun</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#bfdbfe]/30 border border-[#60a5fa]/20">
                <p className="text-xs text-[#666666] mb-1">Jenis Kelamin</p>
                <p className="text-xl font-bold text-[#000000]">{currentPatient.jenisKelamin}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#93c5fd]/30 border border-[#3b82f6]/20">
                <p className="text-xs text-[#666666] mb-1">Tinggi Badan</p>
                <p className="text-xl font-bold text-[#000000]">{currentPatient.tinggiBadan} cm</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#60a5fa]/30 border border-[#60a5fa]/20">
                <p className="text-xs text-[#666666] mb-1">Berat Badan</p>
                <p className="text-xl font-bold text-[#000000]">{currentPatient.beratBadan} kg</p>
              </div>
            </div>
          </div>

          {/* Charts and Tables */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Results Chart with Enhanced Card */}
            <div className="bg-white rounded-3xl p-6 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#000000] flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#000000]">Visualisasi Hasil</h2>
                  <p className="text-sm text-[#666666]">Persentase dari nilai prediksi normal</p>
                </div>
              </div>
              <ResultsChart />
            </div>

            {/* Results Table */}
            <div className="bg-white rounded-3xl p-6 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#000000] flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#000000]">Detail Parameter</h2>
                  <p className="text-sm text-[#666666]">Hasil spirometri lengkap</p>
                </div>
              </div>
              <ResultsTable />
            </div>
          </div>

          {/* Interpretation */}
          <div className="bg-white rounded-3xl p-6 shadow-xl mb-8">
            <InterpretationCard />
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={() => window.print()}
                className="gap-3 rounded-full px-8 bg-[#000000] hover:bg-[#333333] text-white shadow-lg"
              >
                <Download className="h-5 w-5" />
                Cetak Hasil
              </Button>

              <Link href="/form" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="gap-3 rounded-full px-8 border-2 border-[#e5e7eb] hover:bg-[#000000] hover:text-white hover:border-[#000000] w-full sm:w-auto"
                >
                  Pasien Baru
                </Button>
              </Link>

              <Link href="/history" className="w-full sm:w-auto">
                <Button
                  className="gap-3 rounded-full px-8 bg-[#3b82f6] hover:bg-[#2563eb] text-white shadow-lg w-full sm:w-auto"
                >
                  Riwayat
                </Button>
              </Link>
            </div>

            <div className="flex justify-center mt-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2 text-[#666666] hover:text-[#000000]">
                  Kembali ke Beranda
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pulse-ring {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
        .animate-pulse-ring {
          animation: pulse-ring 2s ease-out infinite;
        }
      `}</style>
    </div>
  );
}
