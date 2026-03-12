"use client";

import { ArrowRight, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import imagus from "@/gg.png";
import { SharedNavbar } from "@/components/layout/SharedNavbar";
import { AnimatedLungs } from "@/components/ui/animated-lungs";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] to-[#bfdbfe]">
      <SharedNavbar />

      {/* Main Content */}
      <div className="px-6 py-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Side - 40% */}
            <div className="flex flex-col gap-6 lg:w-[40%]">
              {/* Container 1 - Text Content */}
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-200/20 backdrop-blur-sm shadow-md px-4 py-2 mb-6">
                  <Activity className="w-4 h-4 text-[#3b82f6]" />
                  <span className="text-sm font-medium text-[#3b82f6]">
                    Sistem Deteksi TB Berbasis Spirometri
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-4xl lg:text-5xl font-bold text-[#000000] mb-4 leading-tight">
                  Deteksi Dini{" "}
                  <span className="text-[#3b82f6]">Tuberkulosis</span>{" "}
                  dengan Teknologi Spirometri
                </h1>

                {/* Description */}
                <p className="text-lg text-[#666666] mb-6 leading-relaxed">
                  Sistem analisis fungsi paru profesional untuk deteksi dini tuberkulosis.
                  Dapatkan hasil pemeriksaan yang akurat dan interpretasi medis secara otomatis.
                </p>

                {/* CTA Button */}
                <Link href="/form">
                  <Button className="bg-[#000000] hover:bg-[#333333] text-white px-6 py-3 rounded-full font-medium text-base gap-2">
                    Mulai Pemeriksaan
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>

              {/* Container 2 - Features Card */}
              <div className="bg-white rounded-3xl p-6 shadow-lg flex gap-4">
                {/* Image/Icon Container - ABSOLUTE POSITION */}
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#dbeafe] to-[#93c5fd] flex-shrink-0 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                      src={imagus}
                      alt="Lungs"
                      className="w-[100%] h-[100%]  scale-150 object-contain"
                      priority
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-[#000000] mb-2">
                    Analisis Cepat & Akurat
                  </h3>
                  <p className="text-sm text-[#666666] mb-3">
                    Teknologi AI untuk analisis spirometri dengan presisi tinggi
                  </p>
                  <button className="flex items-center gap-1 text-sm font-medium text-[#000000] hover:gap-2 transition-all">
                    Pelajari lebih lanjut
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side - 60% */}
            <div className="lg:w-[60%]">
              <div className="bg-gradient-to-br from-[#dbeafe] via-[#93c5fd] to-[#60a5fa] rounded-3xl p-8 shadow-2xl h-[630px] relative flex flex-col">
                {/* Animated Breathing Lungs - OVERFLOW VISIBLE TRICK */}
                <div className="absolute -top-[50px] left-0 right-0 flex items-center justify-center pointer-events-none h-[700px]">
                  <AnimatedLungs size={700} />
                </div>

                {/* Bottom Content - with z-index to stay above image */}
                <div className="mt-auto flex justify-between items-end relative z-10 bg-white/10 p-5 rounded-2xl pointer-events-none">
                  <div className="max-w-[300px]">
                    <h2 className="text-3xl font-bold text-white mb-2">
                      Inovasi Kesehatan Paru Modern
                    </h2>
                    <p className="text-sm text-white/80">
                      Teknologi spirometri terkini untuk deteksi TB lebih cepat dan akurat
                    </p>
                  </div>

                  {/* Arrow Button */}
                  <Link href="/form">
                    <button className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform pointer-events-auto border-white/30 border">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
