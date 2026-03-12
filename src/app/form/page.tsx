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
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { SharedNavbar } from "@/components/layout/SharedNavbar";
import { AnimatedLungs } from "@/components/ui/animated-lungs";

interface PatientFormData {
  nama: string;
  tanggalLahir: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  tinggiBadan: number;
  beratBadan: number;
  tanggalPemeriksaan: string;
}

export default function FormPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#bfdbfe] to-[#dbeafe]">
      <SharedNavbar />

      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#3b82f6]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#60a5fa]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-10 px-6 py-12">
        <div className="max-w-[1400px] mx-auto">

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Side - Form */}
            <div className="flex-1 w-full">
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                {/* Patient Number Display */}
                <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-[#dbeafe]/50 to-[#bfdbfe]/50 border border-[#3b82f6]/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#000000] flex items-center justify-center">
                        <Hash className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-[#666666]">Nomor Pasien</p>
                        <p className="text-2xl font-bold text-[#000000] font-mono">{nomorPasien}</p>
                      </div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#000]/10">
                      <Sparkles className="w-5 h-5 text-[#000]" />
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name Section - Full Width */}
                  <div className="space-y-2">
                    <Label htmlFor="nama" className="flex items-center gap-2 text-sm font-medium text-[#000000]">
                      <div className="w-8 h-8 rounded-lg bg-[#dbeafe]/50 flex items-center justify-center">
                        <User className="w-4 h-4 text-[#3b82f6]" />
                      </div>
                      Nama Lengkap Pasien
                    </Label>
                    <Input
                      id="nama"
                      {...register("nama", { required: "Nama wajib diisi" })}
                      placeholder="Masukkan nama lengkap pasien"
                      className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20 text-base"
                    />
                    {errors.nama && (
                      <p className="text-xs text-red-500">{errors.nama.message}</p>
                    )}
                  </div>

                  {/* Personal Info Grid */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Tanggal Lahir */}
                    <div className="space-y-2">
                      <Label htmlFor="tanggalLahir" className="flex items-center gap-2 text-sm font-medium text-[#000000]">
                        <div className="w-8 h-8 rounded-lg bg-[#bfdbfe]/50 flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-[#3b82f6]" />
                        </div>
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
                        <p className="text-xs text-red-500">{errors.tanggalLahir.message}</p>
                      )}
                    </div>

                    {/* Jenis Kelamin */}
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-sm font-medium text-[#000000]">
                        <div className="w-8 h-8 rounded-lg bg-[#93c5fd]/50 flex items-center justify-center">
                          <Heart className="w-4 h-4 text-[#3b82f6]" />
                        </div>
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
                  </div>

                  {/* Body Measurements Grid */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Tinggi Badan */}
                    <div className="space-y-2">
                      <Label htmlFor="tinggiBadan" className="flex items-center gap-2 text-sm font-medium text-[#000000]">
                        <div className="w-8 h-8 rounded-lg bg-[#dbeafe]/50 flex items-center justify-center">
                          <Ruler className="w-4 h-4 text-[#3b82f6]" />
                        </div>
                        Tinggi Badan (cm)
                      </Label>
                      <div className="relative">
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
                          placeholder="170"
                          className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20 pr-16"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#666666]">cm</span>
                      </div>
                      {errors.tinggiBadan && (
                        <p className="text-xs text-red-500">{errors.tinggiBadan.message}</p>
                      )}
                    </div>

                    {/* Berat Badan */}
                    <div className="space-y-2">
                      <Label htmlFor="beratBadan" className="flex items-center gap-2 text-sm font-medium text-[#000000]">
                        <div className="w-8 h-8 rounded-lg bg-[#bfdbfe]/50 flex items-center justify-center">
                          <Scale className="w-4 h-4 text-[#3b82f6]" />
                        </div>
                        Berat Badan (kg)
                      </Label>
                      <div className="relative">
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
                          placeholder="65"
                          className="h-12 rounded-xl border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-[#3b82f6]/20 pr-16"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#666666]">kg</span>
                      </div>
                      {errors.beratBadan && (
                        <p className="text-xs text-red-500">{errors.beratBadan.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Tanggal Pemeriksaan */}
                  <div className="space-y-2">
                    <Label htmlFor="tanggalPemeriksaan" className="flex items-center gap-2 text-sm font-medium text-[#000000]">
                      <div className="w-8 h-8 rounded-lg bg-[#93c5fd]/50 flex items-center justify-center">
                        <Activity className="w-4 h-4 text-[#3b82f6]" />
                      </div>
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
                      <p className="text-xs text-red-500">{errors.tanggalPemeriksaan.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full h-14 gap-3 rounded-full bg-[#000000] hover:bg-[#333333] text-white font-medium text-lg shadow-xl hover:shadow-2xl transition-all"
                    >
                      <Activity className="w-5 h-5" />
                      Lanjut ke Hasil Spirometri
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Side - Visual */}
            <div className="lg:w-[400px] w-full">
              <div className="sticky top-8 space-y-6">
                {/* Info Card 1 */}
                <div className="bg-white rounded-3xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#dbeafe] to-[#93c5fd] flex items-center justify-center flex-shrink-0">
                      <Activity className="w-6 h-6 text-[#000000]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#000000] mb-1">Analisis Cepat</h3>
                      <p className="text-sm text-[#666666]">Hasil otomatis dalam hitungan detik</p>
                    </div>
                  </div>
                </div>

                {/* Info Card 2 */}
                <div className="bg-white rounded-3xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#bfdbfe] to-[#93c5fd] flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-6 h-6 text-[#000000]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#000000] mb-1">Akurat & Terpercaya</h3>
                      <p className="text-sm text-[#666666]">Berdasarkan standar medis</p>
                    </div>
                  </div>
                </div>

                {/* Floating Lung */}
                <div className="bg-gradient-to-br from-[#dbeafe] via-[#93c5fd] to-[#60a5fa] rounded-3xl p-8 shadow-2xl relative overflow-hidden h-[480px]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <AnimatedLungs size={400} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
