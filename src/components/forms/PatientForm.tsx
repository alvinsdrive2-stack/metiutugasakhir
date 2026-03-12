"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  User,
  Calendar,
  Ruler,
  Scale,
  Hash,
  Heart,
  Activity,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  usePatientStore,
  calculateAge,
  calculatePredictedValues,
  generateSpirometryResults,
} from "@/store/patientStore";
import { PatientData } from "@/types";
import { useRouter } from "next/navigation";

interface PatientFormData {
  nama: string;
  tanggalLahir: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  tinggiBadan: number;
  beratBadan: number;
  tanggalPemeriksaan: string;
}

export function PatientForm() {
  const {
    addPatient,
    setSpirometryResults,
    generatePatientNumber,
  } = usePatientStore();
  const router = useRouter();

  const [nomorPasien] = useState(generatePatientNumber());

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<PatientFormData>({
    defaultValues: {
      tanggalPemeriksaan: new Date().toISOString().split("T")[0],
    },
  });

  const onSubmit = (data: PatientFormData) => {
    const umur = calculateAge(data.tanggalLahir);

    const patient: PatientData = {
      id: crypto.randomUUID(),
      nama: data.nama,
      nomorPasien,
      tanggalLahir: data.tanggalLahir,
      jenisKelamin: data.jenisKelamin,
      tinggiBadan: data.tinggiBadan,
      beratBadan: data.beratBadan,
      tanggalPemeriksaan: data.tanggalPemeriksaan,
      umur,
      timestamp: new Date().toISOString(),
    };

    addPatient(patient);

    // Calculate predicted values and generate results
    const predictedValues = calculatePredictedValues(
      umur,
      data.tinggiBadan,
      data.jenisKelamin
    );
    const results = generateSpirometryResults(predictedValues);
    setSpirometryResults(results);

    router.push("/results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="patient-form" className="scroll-mt-20">
      <Card className="relative overflow-hidden border-0 rounded-3xl shadow-lg bg-white">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#dbeafe]/50 via-transparent to-[#bfdbfe]/50" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rotate-12 opacity-5">
          <svg viewBox="0 0 100 100" className="h-full w-full text-[#3b82f6]">
            <path
              d="M50,5 L50,25 M25,25 Q5,35 5,55 Q5,85 25,85 Q40,85 40,65 L40,45 M75,25 Q95,35 95,55 Q95,85 75,85 Q60,85 60,65 L60,45"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>

        <CardHeader className="relative border-b border-[#e5e7eb] bg-gradient-to-r from-[#dbeafe]/30 to-[#bfdbfe]/30">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 animate-pulse-ring rounded-xl border border-[#3b82f6]/30" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#000000] shadow-lg">
                <User className="h-6 w-6 text-white" />
              </div>
            </div>
            <div>
              <CardTitle className="text-2xl text-[#000000]">
                Input Data Pasien
              </CardTitle>
              <CardDescription className="text-base text-[#666666]">
                Masukkan informasi pasien untuk memulai pemeriksaan spirometri
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative pt-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {/* Nama Pasien */}
              <div className="space-y-2">
                <Label
                  htmlFor="nama"
                  className="flex items-center gap-2 text-sm font-medium text-[#000000]"
                >
                  <User className="h-4 w-4 text-[#3b82f6]" />
                  Nama Pasien
                </Label>
                <Input
                  id="nama"
                  {...register("nama", { required: "Nama wajib diisi" })}
                  placeholder="Masukkan nama lengkap"
                  className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20"
                />
                {errors.nama && (
                  <p className="text-xs text-red-500">{errors.nama.message}</p>
                )}
              </div>

              {/* Nomor Pasien (readonly) */}
              <div className="space-y-2">
                <Label
                  htmlFor="nomorPasien"
                  className="flex items-center gap-2 text-sm font-medium text-[#000000]"
                >
                  <Hash className="h-4 w-4 text-[#3b82f6]" />
                  Nomor Pasien
                </Label>
                <Input
                  id="nomorPasien"
                  value={nomorPasien}
                  readOnly
                  className="h-12 rounded-xl bg-[#f3f4f6] border-[#e5e7eb] font-mono"
                />
              </div>

              {/* Tanggal Lahir */}
              <div className="space-y-2">
                <Label
                  htmlFor="tanggalLahir"
                  className="flex items-center gap-2 text-sm font-medium text-[#000000]"
                >
                  <Calendar className="h-4 w-4 text-[#3b82f6]" />
                  Tanggal Lahir
                </Label>
                <Input
                  id="tanggalLahir"
                  type="date"
                  {...register("tanggalLahir", {
                    required: "Tanggal lahir wajib diisi",
                  })}
                  className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20"
                />
                {errors.tanggalLahir && (
                  <p className="text-xs text-red-500">
                    {errors.tanggalLahir.message}
                  </p>
                )}
              </div>

              {/* Jenis Kelamin */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-medium text-[#000000]">
                  <Heart className="h-4 w-4 text-[#3b82f6]" />
                  Jenis Kelamin
                </Label>
                <Select
                  onValueChange={(value: "Laki-laki" | "Perempuan") =>
                    setValue("jenisKelamin", value)
                  }
                >
                  <SelectTrigger className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20">
                    <SelectValue placeholder="Pilih jenis kelamin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Laki-laki">Laki-laki</SelectItem>
                    <SelectItem value="Perempuan">Perempuan</SelectItem>
                  </SelectContent>
                </Select>
                <input
                  type="hidden"
                  {...register("jenisKelamin", {
                    required: "Jenis kelamin wajib dipilih",
                  })}
                />
              </div>

              {/* Tinggi Badan */}
              <div className="space-y-2">
                <Label
                  htmlFor="tinggiBadan"
                  className="flex items-center gap-2 text-sm font-medium text-[#000000]"
                >
                  <Ruler className="h-4 w-4 text-[#3b82f6]" />
                  Tinggi Badan (cm)
                </Label>
                <Input
                  id="tinggiBadan"
                  type="number"
                  min={100}
                  max={250}
                  {...register("tinggiBadan", {
                    required: "Tinggi badan wajib diisi",
                    min: { value: 100, message: "Minimal 100 cm" },
                    max: { value: 250, message: "Maksimal 250 cm" },
                  })}
                  placeholder="contoh: 170"
                  className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20"
                />
                {errors.tinggiBadan && (
                  <p className="text-xs text-red-500">
                    {errors.tinggiBadan.message}
                  </p>
                )}
              </div>

              {/* Berat Badan */}
              <div className="space-y-2">
                <Label
                  htmlFor="beratBadan"
                  className="flex items-center gap-2 text-sm font-medium text-[#000000]"
                >
                  <Scale className="h-4 w-4 text-[#3b82f6]" />
                  Berat Badan (kg)
                </Label>
                <Input
                  id="beratBadan"
                  type="number"
                  min={20}
                  max={200}
                  {...register("beratBadan", {
                    required: "Berat badan wajib diisi",
                    min: { value: 20, message: "Minimal 20 kg" },
                    max: { value: 200, message: "Maksimal 200 kg" },
                  })}
                  placeholder="contoh: 65"
                  className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20"
                />
                {errors.beratBadan && (
                  <p className="text-xs text-red-500">
                    {errors.beratBadan.message}
                  </p>
                )}
              </div>

              {/* Tanggal Pemeriksaan */}
              <div className="space-y-2">
                <Label
                  htmlFor="tanggalPemeriksaan"
                  className="flex items-center gap-2 text-sm font-medium text-[#000000]"
                >
                  <Activity className="h-4 w-4 text-[#3b82f6]" />
                  Tanggal Pemeriksaan
                </Label>
                <Input
                  id="tanggalPemeriksaan"
                  type="date"
                  {...register("tanggalPemeriksaan", {
                    required: "Tanggal pemeriksaan wajib diisi",
                  })}
                  className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20"
                />
                {errors.tanggalPemeriksaan && (
                  <p className="text-xs text-red-500">
                    {errors.tanggalPemeriksaan.message}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Button
                type="submit"
                size="lg"
                className="gap-3 rounded-full px-10 py-6 text-lg bg-[#000000] hover:bg-[#333333] text-white shadow-lg"
              >
                <Activity className="h-5 w-5" />
                Lanjut ke Hasil Spirometri
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
