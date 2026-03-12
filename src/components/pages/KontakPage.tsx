"use client";

import { Mail, Phone, MapPin, Send, MessageSquare, Sparkles } from "lucide-react";
import { useState } from "react";
import { SharedNavbar } from "@/components/layout/SharedNavbar";

export function KontakPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "info@spirotb.id",
      description: "Kami akan membalas dalam 24 jam",
      color: "from-[#fff] to-[#fff]",
    },
    {
      icon: Phone,
      title: "Telepon",
      value: "+62 8123456789101",
      description: "Senin - Jumat, 9:00 - 17:00",
      color: "from-[#fff] to-[#fff]",
    },
    {
      icon: MapPin,
      title: "Alamat",
      value: "Surabaya, Indonesia",
      description: "Kunjungi kantor kami",
      color: "from-[#fff] to-[#fff]",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] to-[#bfdbfe]">
      <SharedNavbar />

      {/* Hero Section */}
      <div className="relative z-10 px-6 py-16">
        <div className="max-w-[1400px] mx-auto">

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#000000] flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#000000]">Informasi Kontak</h2>
                    <p className="text-[#666666] text-sm">Cara terbaik untuk menghubungi kami</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <div
                        key={index}
                        className="group p-5 rounded-2xl bg-gradient-to-br from-[#f3f4f6] to-[#e5e7eb] hover:from-[#dbeafe]/30 hover:to-[#bfdbfe]/30 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-7 h-7 text-[#000000]" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-[#666666] mb-0.5">{info.title}</p>
                            <p className="font-semibold text-[#000000]">{info.value}</p>
                            <p className="text-xs text-[#666666] mt-0.5">{info.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FAQ Preview */}
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#000000] flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#000000]">Pertanyaan Umum</h3>
                    <p className="text-[#666666] text-sm">Jawaban cepat untuk pertanyaan Anda</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      q: "Apakah layanan ini gratis?",
                      a: "Ya, analisis spirometri dasar tersedia gratis untuk semua pengguna.",
                    },
                    {
                      q: "Berapa lama hasilnya keluar?",
                      a: "Hasil instan dalam hitungan detik setelah data diinput ke sistem.",
                    },
                  ].map((faq, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-gradient-to-br from-[#dbeafe]/30 to-[#bfdbfe]/30">
                      <p className="font-semibold text-[#000000] mb-2">{faq.q}</p>
                      <p className="text-sm text-[#666666]">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#000000] flex items-center justify-center">
                  <Send className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#000000]">Kirim Pesan</h2>
                  <p className="text-[#666666] text-sm">Isi form di bawah ini</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#000000]">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masukkan nama Anda"
                    className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 outline-none transition-all bg-[#f9fafb] focus:bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#000000]">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 outline-none transition-all bg-[#f9fafb] focus:bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#000000]">Subjek</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Judul pesan Anda"
                    className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 outline-none transition-all bg-[#f9fafb] focus:bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#000000]">Pesan</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tulis pesan Anda di sini..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 outline-none transition-all resize-none bg-[#f9fafb] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-14 bg-[#000000] hover:bg-[#333333] text-white font-medium rounded-full flex items-center justify-center gap-2 transition-colors shadow-lg hover:shadow-xl"
                >
                  <Send className="w-5 h-5" />
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
