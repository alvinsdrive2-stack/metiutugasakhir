"use client";

import { BarChart3, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePatientStore } from "@/store/patientStore";
import { cn } from "@/lib/utils";

const getBarColor = (percentage: number) => {
  if (percentage >= 80) return "#22c55e";
  if (percentage >= 70) return "#f59e0b";
  if (percentage >= 60) return "#f97316";
  return "#ef4444";
};

const getTextColor = (percentage: number) => {
  if (percentage >= 80) return "text-[#22c55e]";
  if (percentage >= 70) return "text-[#f59e0b]";
  if (percentage >= 60) return "text-[#f97316]";
  return "text-[#ef4444]";
};

export function ResultsChart() {
  const { spirometryResults } = usePatientStore();

  if (!spirometryResults.length) return null;

  const chartData = spirometryResults.map((result) => ({
    name: result.parameter,
    value: result.persentase,
    fill: getBarColor(result.persentase),
  }));

  return (
    <Card className="relative overflow-hidden border-0 rounded-3xl shadow-lg bg-white h-fit">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#bfdbfe]/50 via-transparent to-[#dbeafe]/50" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#60a5fa] via-[#3b82f6] to-[#22c55e] animate-gradient" />

      <CardHeader className="relative border-b border-[#e5e7eb]">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#000000] shadow-lg">
            <BarChart3 className="h-6 w-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl text-[#000000]">Visualisasi Hasil</CardTitle>
            <CardDescription className="text-[#666666]">
              Persentase dari nilai prediksi normal
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative pt-6 space-y-8">
        {/* Bar Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e5e7eb"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={{ fill: "#666666", fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: "#e5e7eb" }}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: "#666666", fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: "#e5e7eb" }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                }}
                formatter={(value) => [`${value}%`, "Persentase"]}
              />
              <Bar
                dataKey="value"
                radius={[8, 8, 0, 0]}
                maxBarSize={60}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Progress Bars */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 text-sm font-medium text-[#666666]">
            <TrendingUp className="h-4 w-4" />
            Detail per Parameter
          </div>

          {spirometryResults.map((result) => (
            <div
              key={result.parameter}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#000000]">
                    {result.parameter}
                  </span>
                  <span className="text-xs text-[#666666]">
                    ({result.fullName})
                  </span>
                </div>
                <span
                  className={cn(
                    "text-sm font-mono font-bold",
                    getTextColor(result.persentase)
                  )}
                >
                  {result.persentase}%
                </span>
              </div>
              <div className="relative h-4 overflow-hidden rounded-full bg-[#f3f4f6]">
                {/* Background segments */}
                <div className="absolute inset-y-0 left-0 w-[70%] bg-[#22c55e]/5" />
                <div className="absolute inset-y-0 left-[70%] w-[10%] bg-[#f59e0b]/5" />
                <div className="absolute inset-y-0 left-[80%] w-[10%] bg-[#f97316]/5" />
                <div className="absolute inset-y-0 left-[90%] w-[10%] bg-[#ef4444]/5" />

                {/* Progress bar */}
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${result.persentase}%`,
                    background: `linear-gradient(90deg, ${getBarColor(result.persentase)}, ${getBarColor(result.persentase)}cc)`,
                    boxShadow: `0 0 20px ${getBarColor(result.persentase)}40`,
                  }}
                />

                {/* Shimmer effect */}
                <div
                  className="absolute inset-y-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  style={{ width: `${result.persentase}%`, left: 0 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 border-t border-[#e5e7eb]">
          {[
            { label: "Normal", color: "#22c55e", range: "≥80%" },
            { label: "Ringan", color: "#f59e0b", range: "70-79%" },
            { label: "Sedang", color: "#f97316", range: "60-69%" },
            { label: "Berat", color: "#ef4444", range: "<60%" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div
                className="h-4 w-4 rounded-md shadow-sm"
                style={{ backgroundColor: item.color }}
              />
              <div className="text-xs">
                <span className="font-medium text-[#000000]">{item.label}</span>
                <span className="text-[#666666] ml-1">({item.range})</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
