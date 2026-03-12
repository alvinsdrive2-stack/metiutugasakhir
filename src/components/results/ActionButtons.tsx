"use client";

import { Printer, History, UserPlus, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ActionButtons() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="no-print space-y-4 py-4">
      {/* Primary Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button
          onClick={handlePrint}
          size="lg"
          className="gap-3 rounded-full px-8 bg-[#000000] hover:bg-[#333333] text-white shadow-lg"
        >
          <Printer className="h-5 w-5" />
          Cetak Hasil
        </Button>

        <Link href="/form" className="inline-block">
          <Button
            size="lg"
            variant="outline"
            className="gap-3 rounded-full px-8 border-2 border-[#e5e7eb] hover:bg-[#000000] hover:text-white hover:border-[#000000]"
          >
            <UserPlus className="h-5 w-5" />
            Input Pasien Baru
          </Button>
        </Link>

        <Link href="/history" className="inline-block">
          <Button
            size="lg"
            className="gap-3 rounded-full px-8 bg-[#3b82f6] hover:bg-[#2563eb] text-white shadow-lg"
          >
            <History className="h-5 w-5" />
            Lihat Riwayat
          </Button>
        </Link>
      </div>

      {/* Secondary Action */}
      <div className="flex justify-center">
        <Link href="/">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 text-[#666666] hover:text-[#000000]"
          >
            <Home className="h-4 w-4" />
            Kembali ke Beranda
          </Button>
        </Link>
      </div>
    </div>
  );
}
