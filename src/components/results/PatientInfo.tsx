"use client";

import {
  User,
  Calendar,
  Ruler,
  Scale,
  Hash,
  Heart,
  Activity,
  Edit,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { usePatientStore } from "@/store/patientStore";
import Link from "next/link";

const formatDate = (dateString: string) => {
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const date = new Date(dateString);
  return `${date.getDate()} ${bulan[date.getMonth()]} ${date.getFullYear()}`;
};

export function PatientInfo() {
  const { currentPatient } = usePatientStore();

  if (!currentPatient) return null;

  const infoItems = [
    {
      icon: User,
      label: "Nama Pasien",
      value: currentPatient.nama,
      color: "primary",
    },
    {
      icon: Hash,
      label: "Nomor Pasien",
      value: currentPatient.nomorPasien,
      color: "accent",
    },
    {
      icon: Calendar,
      label: "Tanggal Lahir",
      value: `${formatDate(currentPatient.tanggalLahir)} (${currentPatient.umur} tahun)`,
      color: "success",
    },
    {
      icon: Heart,
      label: "Jenis Kelamin",
      value: currentPatient.jenisKelamin,
      color: "destructive",
    },
    {
      icon: Ruler,
      label: "Tinggi Badan",
      value: `${currentPatient.tinggiBadan} cm`,
      color: "info",
    },
    {
      icon: Scale,
      label: "Berat Badan",
      value: `${currentPatient.beratBadan} kg`,
      color: "primary",
    },
    {
      icon: Activity,
      label: "Tanggal Pemeriksaan",
      value: formatDate(currentPatient.tanggalPemeriksaan),
      color: "accent",
    },
  ];

  const colorMap: Record<string, string> = {
    primary: "text-[#3b82f6] bg-[#dbeafe]/50",
    accent: "text-[#60a5fa] bg-[#bfdbfe]/50",
    success: "text-[#22c55e] bg-[#dcfce7]/50",
    destructive: "text-[#ef4444] bg-[#fee2e2]/50",
    info: "text-[#06b6d4] bg-[#cffafe]/50",
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link href="/form">
        <Button
          variant="ghost"
          className="gap-2 text-[#666666] hover:text-[#000000]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Form
        </Button>
      </Link>

      <Card className="relative overflow-hidden border-0 rounded-3xl shadow-lg bg-white">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#dbeafe]/50 via-transparent to-[#bfdbfe]/50" />

        {/* Animated pulse line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#3b82f6] animate-gradient" />

        <CardContent className="relative p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Patient Avatar & Name */}
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-[#3b82f6]/30" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#000000] shadow-lg">
                  <span className="text-2xl font-bold text-white">
                    {currentPatient.nama.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#22c55e] shadow-md">
                  <Heart className="h-4 w-4 text-white" />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#000000]">
                  {currentPatient.nama}
                </h2>
                <p className="text-[#666666]">{currentPatient.nomorPasien}</p>
              </div>
            </div>

            {/* Edit Button */}
            <Link href="/form">
              <Button
                variant="outline"
                className="gap-2 border-[#e5e7eb] hover:bg-[#000000] hover:text-white hover:border-[#000000]"
              >
                <Edit className="h-4 w-4" />
                Edit Data
              </Button>
            </Link>
          </div>

          {/* Info Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {infoItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="group relative overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-4 transition-all hover:border-[#3b82f6]/30 hover:shadow-lg"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#dbeafe]/50 opacity-0 transition-opacity group-hover:opacity-100" />

                  <div className="relative flex items-start gap-3">
                    <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${colorMap[item.color]}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#666666] truncate">
                        {item.label}
                      </p>
                      <p className="font-semibold text-[#000000] truncate">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
