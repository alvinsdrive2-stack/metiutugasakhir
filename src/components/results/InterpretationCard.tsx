"use client";

import {
  FileText,
  AlertTriangle,
  CheckCircle,
  Stethoscope,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePatientStore, getInterpretation } from "@/store/patientStore";

export function InterpretationCard() {
  const { spirometryResults } = usePatientStore();

  if (!spirometryResults.length) return null;

  const interpretation = getInterpretation(spirometryResults);

  return (
    <Card className="relative overflow-hidden border-0 rounded-3xl shadow-lg bg-white">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fef3c7]/50 via-transparent to-[#fee2e2]/50" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f59e0b] via-[#f97316] to-[#ef4444] animate-gradient" />

      <CardHeader className="relative border-b border-[#e5e7eb]">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#000000] shadow-lg">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl text-[#000000]">Interpretasi Hasil</CardTitle>
            <CardDescription className="text-[#666666]">
              Analisis dan rekomendasi medis
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-6 pt-6">
        {/* Alert Box */}
        <div className="relative overflow-hidden rounded-2xl border-l-4 border-[#ef4444] bg-[#fee2e2]/50 p-5">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ef4444]/5 rounded-full blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#ef4444]/10">
              <AlertTriangle className="h-5 w-5 text-[#ef4444]" />
            </div>
            <div>
              <h4 className="font-semibold text-[#ef4444] mb-1">
                {interpretation.diagnosis.split(" - ")[0]}
              </h4>
              <p className="text-sm text-[#ef4444]/80">
                {interpretation.diagnosis.split(" - ")[1] || interpretation.diagnosis}
              </p>
            </div>
          </div>
        </div>

        {/* Temuan Utama */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#dbeafe]/50">
              <Stethoscope className="h-4 w-4 text-[#3b82f6]" />
            </div>
            <h3 className="font-semibold text-[#000000]">Temuan Utama:</h3>
          </div>
          <ul className="ml-4 space-y-3">
            {interpretation.findings.map((finding, index) => (
              <li
                key={index}
                className="relative pl-5 text-sm text-[#666666] before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-[#3b82f6]"
                dangerouslySetInnerHTML={{ __html: finding }}
              />
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#e5e7eb] to-transparent" />

        {/* Kesimpulan */}
        <div className="space-y-3">
          <h3 className="font-semibold text-[#000000]">Kesimpulan:</h3>
          <p
            className="text-sm leading-relaxed text-[#666666]"
            dangerouslySetInnerHTML={{ __html: interpretation.conclusion }}
          />
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#e5e7eb] to-transparent" />

        {/* Rekomendasi */}
        <div className="space-y-3">
          <h3 className="font-semibold text-[#000000]">Rekomendasi:</h3>
          <ul className="ml-4 space-y-3">
            {interpretation.recommendations.map((rec, index) => (
              <li
                key={index}
                className="relative pl-5 text-sm text-[#666666] before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-[#60a5fa]"
              >
                {rec}
              </li>
            ))}
          </ul>
        </div>

        {/* Catatan Penting */}
        <div className="relative overflow-hidden rounded-2xl border-l-4 border-[#22c55e] bg-[#dcfce7]/50 p-5">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#22c55e]/5 rounded-full blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#22c55e]/10">
              <CheckCircle className="h-5 w-5 text-[#22c55e]" />
            </div>
            <div>
              <h4 className="font-semibold text-[#22c55e] mb-1">Catatan Penting</h4>
              <p className="text-sm text-[#22c55e]/80">
                {interpretation.notes}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
