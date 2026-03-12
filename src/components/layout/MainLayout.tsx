"use client";

import { Activity, Heart } from "lucide-react";
import { SharedNavbar } from "@/components/layout/SharedNavbar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#bfdbfe] to-[#dbeafe]">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#3b82f6]/10 rounded-full blur-3xl animate-cellular" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#60a5fa]/10 rounded-full blur-3xl animate-cellular"
          style={{ animationDelay: "-7s" }}
        />
      </div>

      {/* Header */}
      <SharedNavbar />

      {/* EKG Line below header */}
      <div className="h-1 bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#3b82f6]" />

      {/* Main Content */}
      <main className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#e5e7eb] bg-white/80 backdrop-blur-lg mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-[#666666]">
              <Activity className="h-4 w-4 text-[#3b82f6]" />
              <span>SpiroScan TB Detection System</span>
            </div>

            <div className="flex items-center gap-1 text-sm text-[#666666]">
              <span>&copy; {currentYear}</span>
              <Heart className="h-3 w-3 text-[#3b82f6] mx-1 animate-heartbeat" />
              <span>Healthcare Solution</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
