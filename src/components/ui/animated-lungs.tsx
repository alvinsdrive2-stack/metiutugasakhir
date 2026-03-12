"use client";

import Image from "next/image";
import lungsImage from "@/lungs.png";

interface AnimatedLungsProps {
  className?: string;
  size?: number;
}

export function AnimatedLungs({ className = "", size = 400 }: AnimatedLungsProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer glow effect that pulses with breathing */}
      <div className="absolute inset-0 rounded-full bg-[#3b82f6]/20 blur-3xl animate-glow-pulse" />

      {/* Breathing animation - 70% to 100% scale */}
      <div className="animate-breathe relative z-10">
        <Image
          src={lungsImage}
          alt="Lungs illustration"
          className="object-contain drop-shadow-2xl max-w-full max-h-full"
          width={size}
          height={size}
          priority
        />
      </div>

      {/* Floating particles */}
      <div className="absolute top-0 left-0 w-2 h-2 bg-[#3b82f6]/50 rounded-full animate-float-particle" style={{ animationDelay: "0s" }} />
      <div className="absolute top-1/4 right-0 w-1.5 h-1.5 bg-[#60a5fa]/50 rounded-full animate-float-particle" style={{ animationDelay: "1.5s" }} />
      <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-[#93c5fd]/50 rounded-full animate-float-particle" style={{ animationDelay: "0.75s" }} />
      <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-[#dbeafe]/60 rounded-full animate-float-particle" style={{ animationDelay: "2s" }} />

      <style jsx global>{`
        /* Breathing animation: 70% (exhale) to 100% (inhale) */
        @keyframes breathe {
          0%, 100% {
            transform: scale(0.8) translateY(8px);
          }
          50% {
            transform: scale(1) translateY(-8px);
          }
        }
        .animate-breathe {
          animation: breathe 4s ease-in-out infinite;
        }

        /* Glow that follows breathing */
        @keyframes glow-pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.2);
          }
        }
        .animate-glow-pulse {
          animation: glow-pulse 4s ease-in-out infinite;
        }

        /* Floating particles */
        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-15px) translateX(10px) scale(1.3);
            opacity: 0.8;
          }
          50% {
            transform: translateY(-25px) translateX(-5px) scale(1);
            opacity: 0.5;
          }
          75% {
            transform: translateY(-10px) translateX(-15px) scale(1.2);
            opacity: 0.7;
          }
        }
        .animate-float-particle {
          animation: float-particle 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
