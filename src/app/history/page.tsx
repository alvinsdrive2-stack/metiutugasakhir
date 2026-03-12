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
  Clock,
  Users,
  FileText,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePatientStore } from "@/store/patientStore";
import Link from "next/link";
import { SharedNavbar } from "@/components/layout/SharedNavbar";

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

export default function HistoryPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#bfdbfe] to-[#dbeafe]">
      <SharedNavbar />

      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-20 w-80 h-80 bg-[#3b82f6]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-[#60a5fa]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 px-6 py-12">
        <div className="max-w-[1400px] mx-auto">

          {/* Header */}
          <div className="bg-white rounded-3xl p-8 shadow-xl mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#000000] flex items-center justify-center shadow-lg">
                  <History className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-[#000000] mb-1">Riwayat Pasien</h1>
                  <p className="text-[#666666]">Data pemeriksaan spirometri yang tersimpan</p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-3">
                <div className="px-6 py-3 rounded-2xl bg-gradient-to-br from-[#dbeafe]/50 to-[#bfdbfe]/50 border border-[#3b82f6]/20">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#3b82f6]" />
                    <span className="text-2xl font-bold text-[#000000]">{patients.length}</span>
                    <span className="text-sm text-[#666666]">Pasien</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {patients.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 shadow-xl text-center">
              <div className="relative mb-8 inline-block">
                <div className="absolute inset-0 animate-pulse-ring rounded-full border border-[#e5e7eb]" />
                <div className="relative rounded-full bg-[#f3f4f6] p-8">
                  <History className="w-16 h-16 text-[#666666]" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-[#000000] mb-2">Belum Ada Data Pasien</h2>
              <p className="text-[#666666] mb-8 max-w-md mx-auto">
                Data pasien akan muncul di sini setelah melakukan pemeriksaan spirometri
              </p>
              <Link href="/form">
                <Button className="gap-2 rounded-full bg-[#000000] hover:bg-[#333333] text-white">
                  Mulai Pemeriksaan Baru
                  <TrendingUp className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          ) : (
            /* Patient Cards Grid */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedPatients.map((patient, index) => (
                <div
                  key={patient.id}
                  className="group bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#dbeafe] to-[#93c5fd] flex items-center justify-center">
                        <User className="w-7 h-7 text-[#000000]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#000000]">{patient.nama}</h3>
                        <Badge variant="outline" className="mt-1 border-[#e5e7eb] bg-[#f3f4f6] text-[#666666]">
                          {patient.nomorPasien}
                        </Badge>
                      </div>
                    </div>

                    {/* Index Badge */}
                    <div className="w-8 h-8 rounded-full bg-[#000000] flex items-center justify-center text-white text-sm font-bold">
                      {patients.length - index}
                    </div>
                  </div>

                  {/* Patient Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="w-4 h-4 text-[#3b82f6]" />
                      <span className="text-[#666666]">{formatDate(patient.tanggalPemeriksaan)}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Heart className="w-4 h-4 text-[#60a5fa]" />
                      <span className="text-[#666666]">{patient.umur} tahun • {patient.jenisKelamin}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Ruler className="w-4 h-4 text-[#22c55e]" />
                      <span className="text-[#666666]">{patient.tinggiBadan} cm</span>
                      <span className="text-[#e5e7eb]">•</span>
                      <Scale className="w-4 h-4 text-[#06b6d4]" />
                      <span className="text-[#666666]">{patient.beratBadan} kg</span>
                    </div>
                  </div>

                  {/* Timestamp */}
                  <div className="flex items-center gap-2 text-xs text-[#666666]/60 mb-6 pb-4 border-b border-[#e5e7eb]">
                    <Clock className="w-3 h-3" />
                    <span>Input: {formatTimestamp(patient.timestamp)}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link href="/form" className="flex-1">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2 border-[#e5e7eb] hover:bg-[#000000] hover:text-white hover:border-[#000000]"
                        onClick={() => {
                          // Set current patient (you'd need to add this to store)
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        <FileText className="w-4 h-4" />
                        Lihat Detail
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => confirmDelete(patient.id)}
                      className="text-[#666666] hover:bg-[#fee2e2] hover:text-[#ef4444]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#ef4444]">
              <Trash2 className="h-5 w-5" />
              Hapus Data Pasien
            </DialogTitle>
            <DialogDescription className="text-[#666666]">
              Apakah Anda yakin ingin menghapus data pasien ini? Tindakan ini tidak dapat dibatalkan.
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
            <Button
              variant="destructive"
              onClick={handleDelete}
              className="bg-[#ef4444] hover:bg-[#dc2626] rounded-full"
            >
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
