"use client";

import { Activity, TrendingDown, TrendingUp, Minus, AlertTriangle, CheckCircle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePatientStore } from "@/store/patientStore";
import { SpirometryResult } from "@/types";
import { cn } from "@/lib/utils";

const getStatusStyle = (status: SpirometryResult["status"]) => {
  switch (status) {
    case "Normal":
      return {
        bg: "bg-[#dcfce7]/50",
        text: "text-[#22c55e]",
        border: "border-[#22c55e]/20",
        label: "Normal",
      };
    case "Mild":
      return {
        bg: "bg-[#fef3c7]/50",
        text: "text-[#f59e0b]",
        border: "border-[#f59e0b]/20",
        label: "Ringan",
      };
    case "Moderate":
      return {
        bg: "bg-[#fed7aa]/50",
        text: "text-[#f97316]",
        border: "border-[#f97316]/20",
        label: "Sedang",
      };
    case "Severe":
      return {
        bg: "bg-[#fee2e2]/50",
        text: "text-[#ef4444]",
        border: "border-[#ef4444]/20",
        label: "Berat",
      };
    default:
      return {
        bg: "bg-[#f3f4f6]",
        text: "text-[#666666]",
        border: "border-[#e5e7eb]",
        label: status,
      };
  }
};

const getStatusIcon = (status: SpirometryResult["status"]) => {
  switch (status) {
    case "Normal":
      return <CheckCircle className="h-3.5 w-3.5" />;
    case "Mild":
      return <Minus className="h-3.5 w-3.5" />;
    case "Moderate":
    case "Severe":
      return <AlertTriangle className="h-3.5 w-3.5" />;
    default:
      return null;
  }
};

export function ResultsTable() {
  const { spirometryResults } = usePatientStore();

  if (!spirometryResults.length) return null;

  return (
    <Card className="relative overflow-hidden border-0 rounded-3xl shadow-lg bg-white h-fit">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#dbeafe]/50 via-transparent to-[#bfdbfe]/50" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#22c55e] animate-gradient" />

      <CardHeader className="relative border-b border-[#e5e7eb]">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#000000] shadow-lg">
            <Activity className="h-6 w-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl text-[#000000]">Hasil Spirometri</CardTitle>
            <CardDescription className="text-[#666666]">
              Parameter fungsi paru dan kondisi kesehatan
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-[#e5e7eb] bg-[#f9fafb] hover:bg-[#f9fafb]">
                <TableHead className="font-semibold text-[#000000] py-4">Parameter</TableHead>
                <TableHead className="font-semibold text-[#000000] py-4">Hasil</TableHead>
                <TableHead className="font-semibold text-[#000000] py-4">Prediksi</TableHead>
                <TableHead className="font-semibold text-[#000000] py-4">% Prediksi</TableHead>
                <TableHead className="font-semibold text-[#000000] py-4">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {spirometryResults.map((result) => {
                const statusStyle = getStatusStyle(result.status);
                const Icon = result.persentase >= 80 ? TrendingUp : result.persentase >= 70 ? Minus : TrendingDown;
                const iconColor = result.persentase >= 80 ? "text-[#22c55e]" : result.persentase >= 70 ? "text-[#f59e0b]" : "text-[#ef4444]";

                return (
                  <TableRow
                    key={result.parameter}
                    className="border-b border-[#e5e7eb] transition-colors hover:bg-[#f9fafb]"
                  >
                    <TableCell className="py-4">
                      <div>
                        <span className="font-semibold text-[#000000]">{result.parameter}</span>
                        <p className="text-xs text-[#666666] mt-0.5">
                          {result.fullName}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <span className="font-mono text-lg font-bold text-[#000000]">
                        {result.hasil}
                      </span>
                      <span className="text-sm text-[#666666] ml-1">
                        {result.unit}
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      <span className="font-mono text-[#666666]">
                        {result.prediksi} {result.unit}
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "font-mono text-lg font-bold",
                          iconColor
                        )}>
                          {result.persentase}%
                        </span>
                        <Icon className={cn("h-4 w-4", iconColor)} />
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <Badge
                        variant="outline"
                        className={cn(
                          "flex w-fit items-center gap-1.5 px-3 py-1.5 text-sm font-medium",
                          statusStyle.bg,
                          statusStyle.text,
                          statusStyle.border
                        )}
                      >
                        {getStatusIcon(result.status)}
                        {statusStyle.label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
