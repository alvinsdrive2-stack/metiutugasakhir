"use client";

import { useState } from "react";
import {
  History,
  User,
  Calendar,
  Heart,
  Ruler,
  Scale,
  Trash2,
  ArrowLeft,
  Clock,
  Users,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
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

const formatTimestamp = (timestamp: string) => {
  const date = new Date(timestamp);
  return date.toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export function PatientHistory() {
  const { patients, deletePatient } = usePatientStore();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [patientToDelete, setPatientToDelete] = useState<string | null>(null);

  const handleDelete = () => {
    if (patientToDelete) {
      deletePatient(patientToDelete);
      setPatientToDelete(null);
    }
    setDeleteDialogOpen(false);
  };

  const confirmDelete = (patientId: string) => {
    setPatientToDelete(patientId);
    setDeleteDialogOpen(true);
  };

  const sortedPatients = [...patients].reverse();

  return (
    <div className="space-y-6">
      {/* Back Buttons */}
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button
            variant="ghost"
            className="gap-2 text-[#666666] hover:text-[#000000]"
          >
            <Home className="h-4 w-4" />
            Beranda
          </Button>
        </Link>
        <Link href="/form">
          <Button
            variant="ghost"
            className="gap-2 text-[#666666] hover:text-[#000000]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Form
          </Button>
        </Link>
      </div>

      <Card className="relative overflow-hidden border-0 rounded-3xl shadow-lg bg-white">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#dbeafe]/50 via-transparent to-[#bfdbfe]/50" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#22c55e] animate-gradient" />

        {/* Timeline line */}
        <div className="absolute left-8 md:left-12 top-32 bottom-8 w-0.5 bg-gradient-to-b from-[#3b82f6]/50 via-[#60a5fa]/30 to-transparent" />

        <CardHeader className="relative border-b border-[#e5e7eb]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#000000] shadow-lg">
                <History className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl text-[#000000]">Riwayat Data Pasien</CardTitle>
                <CardDescription className="text-[#666666]">
                  {patients.length} pasien tercatat dalam sistem
                </CardDescription>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-2 rounded-xl bg-[#f3f4f6] px-4 py-2">
              <Users className="h-4 w-4 text-[#3b82f6]" />
              <span className="text-sm font-medium text-[#000000]">{patients.length}</span>
              <span className="text-sm text-[#666666]">Total Pasien</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative pt-6">
          {patients.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="relative mb-6">
                <div className="absolute inset-0 animate-pulse-ring rounded-full border border-[#e5e7eb]" />
                <div className="relative rounded-full bg-[#f3f4f6] p-6">
                  <History className="h-12 w-12 text-[#666666]" />
                </div>
              </div>
              <p className="text-lg font-medium text-[#000000] mb-2">
                Belum ada data pasien tersimpan
              </p>
              <p className="text-sm text-[#666666] max-w-sm">
                Data pasien akan muncul di sini setelah melakukan pemeriksaan spirometri
              </p>
            </div>
          ) : (
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-4">
                {sortedPatients.map((patient, index) => (
                  <div
                    key={patient.id}
                    className="group relative ml-8 md:ml-12 rounded-2xl border border-[#e5e7eb] bg-white p-5 transition-all hover:border-[#3b82f6]/30 hover:shadow-lg"
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-10 md:-left-14 top-6 flex items-center">
                      <div className="relative">
                        <div className="h-4 w-4 rounded-full border-2 border-[#3b82f6] bg-white group-hover:bg-[#3b82f6] transition-colors" />
                        {index === 0 && (
                          <div className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#60a5fa] animate-pulse" />
                        )}
                      </div>
                    </div>

                    {/* Index badge */}
                    <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#000000] text-xs font-bold text-white shadow-lg">
                      {patients.length - index}
                    </div>

                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        {/* Header */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dbeafe]/50">
                            <User className="h-5 w-5 text-[#3b82f6]" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-[#000000]">
                              {patient.nama}
                            </h4>
                            <span className="rounded-full bg-[#f3f4f6] px-2 py-0.5 text-xs font-mono text-[#666666]">
                              {patient.nomorPasien}
                            </span>
                          </div>
                        </div>

                        {/* Info grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                          <div className="flex items-center gap-2 text-[#666666]">
                            <Calendar className="h-3.5 w-3.5 text-[#3b82f6]" />
                            {formatDate(patient.tanggalPemeriksaan)}
                          </div>
                          <div className="flex items-center gap-2 text-[#666666]">
                            <Heart className="h-3.5 w-3.5 text-[#60a5fa]" />
                            {patient.umur} tahun | {patient.jenisKelamin}
                          </div>
                          <div className="flex items-center gap-2 text-[#666666]">
                            <Ruler className="h-3.5 w-3.5 text-[#22c55e]" />
                            {patient.tinggiBadan} cm
                          </div>
                          <div className="flex items-center gap-2 text-[#666666]">
                            <Scale className="h-3.5 w-3.5 text-[#06b6d4]" />
                            {patient.beratBadan} kg
                          </div>
                        </div>

                        {/* Timestamp */}
                        <div className="flex items-center gap-1 text-xs text-[#666666]/60 mt-3">
                          <Clock className="h-3 w-3" />
                          Input: {formatTimestamp(patient.timestamp)}
                        </div>
                      </div>

                      {/* Delete button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => confirmDelete(patient.id)}
                        className="text-[#666666] hover:bg-[#fee2e2] hover:text-[#ef4444]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#ef4444]">
              <Trash2 className="h-5 w-5" />
              Hapus Data Pasien
            </DialogTitle>
            <DialogDescription className="text-[#666666]">
              Apakah Anda yakin ingin menghapus data pasien ini? Tindakan ini
              tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              className="border-[#e5e7eb]"
            >
              Batal
            </Button>
            <Button variant="destructive" onClick={handleDelete} className="bg-[#ef4444] hover:bg-[#dc2626]">
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
