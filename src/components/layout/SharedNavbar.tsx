"use client";

import { UserPlus, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoImage from "@/logo.png";

export function SharedNavbar() {
  const pathname = usePathname();

  const navLinks = [
    { label: "Beranda", href: "/" },
    { label: "Tentang", href: "/tentang" },
    { label: "Fitur", href: "/fitur" },
    { label: "Kontak", href: "/kontak" },
  ];

  return (
    <nav className="px-6 py-4">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-28 h-16 rounded-xl overflow-hidden flex items-center justify-center">
            <Image
              src={logoImage}
              alt="SpiroTB Logo"
              className="w-[120px] h-[100px] object-cover"
              priority
            />
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "text-[#000000]" : "text-[#666666] hover:text-[#000000]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-3">
          {/* History Button */}
          <Link href="/history">
            <button className="w-10 h-10 bg-[#000000] rounded-full flex items-center justify-center hover:bg-[#333333] transition-colors">
              <Clock className="w-4 h-4 text-white" />
            </button>
          </Link>

          {/* Add New Button */}
          <Link href="/form">
            <button className="w-10 h-10 bg-[#000000] rounded-full flex items-center justify-center hover:bg-[#333333] transition-colors">
              <UserPlus className="w-4 h-4 text-white" />
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
