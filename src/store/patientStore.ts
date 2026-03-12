import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PatientData, SpirometryResult, InterpretationData } from "@/types";

interface PatientStore {
  // State
  patients: PatientData[];
  currentPatient: PatientData | null;
  spirometryResults: SpirometryResult[];
  currentView: "landing" | "form" | "results" | "history" | "tentang" | "fitur" | "kontak";

  // Actions
  addPatient: (patient: PatientData) => void;
  deletePatient: (id: string) => void;
  setCurrentPatient: (patient: PatientData | null) => void;
  setSpirometryResults: (results: SpirometryResult[]) => void;
  setCurrentView: (view: "landing" | "form" | "results" | "history" | "tentang" | "fitur" | "kontak") => void;
  resetCurrentPatient: () => void;
  generatePatientNumber: () => string;
}

export const usePatientStore = create<PatientStore>()(
  persist(
    (set, get) => ({
      patients: [],
      currentPatient: null,
      spirometryResults: [],
      currentView: "landing",

      addPatient: (patient) =>
        set((state) => ({
          patients: [...state.patients, patient],
          currentPatient: patient,
        })),

      deletePatient: (id) =>
        set((state) => ({
          patients: state.patients.filter((p) => p.id !== id),
        })),

      setCurrentPatient: (patient) => set({ currentPatient: patient }),

      setSpirometryResults: (results) => set({ spirometryResults: results }),

      setCurrentView: (view) => set({ currentView: view }),

      resetCurrentPatient: () =>
        set({
          currentPatient: null,
          spirometryResults: [],
          currentView: "landing",
        }),

      generatePatientNumber: () => {
        const { patients } = get();
        const maxNum = patients.reduce((max, p) => {
          const num = parseInt(p.nomorPasien.replace("No. ", ""));
          return num > max ? num : max;
        }, 0);
        return `No. ${maxNum + 1}`;
      },
    }),
    {
      name: "spirometri-patient-storage",
    }
  )
);

// Helper functions for spirometry calculations
export const calculateAge = (birthDate: string): number => {
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birth.getDate())
  ) {
    age--;
  }
  return age;
};

export const getSeverityLevel = (
  percentage: number
): "Normal" | "Mild" | "Moderate" | "Severe" => {
  if (percentage >= 80) return "Normal";
  if (percentage >= 70) return "Mild";
  if (percentage >= 60) return "Moderate";
  return "Severe";
};

// Predicted values calculation (simplified based on age, height, gender)
export const calculatePredictedValues = (
  age: number,
  heightCm: number,
  gender: "Laki-laki" | "Perempuan"
) => {
  const heightM = heightCm / 100;
  const isMale = gender === "Laki-laki";

  // Simplified prediction formulas (based on standard reference equations)
  const fvc = isMale
    ? 4.43 * heightM - 0.026 * age - 2.89
    : 3.95 * heightM - 0.021 * age - 2.38;

  const fev1 = isMale
    ? 3.55 * heightM - 0.025 * age - 1.93
    : 2.93 * heightM - 0.022 * age - 1.09;

  const fev1fvc = isMale ? 84.0 - 0.15 * age : 85.0 - 0.17 * age;

  const pef = isMale
    ? 8.48 * heightM - 0.027 * age - 2.81
    : 5.5 * heightM - 0.024 * age - 0.53;

  const fef2575 = isMale
    ? 4.13 * heightM - 0.034 * age - 1.86
    : 3.25 * heightM - 0.032 * age - 0.68;

  return {
    fvc: Math.round(fvc * 100) / 100,
    fev1: Math.round(fev1 * 100) / 100,
    fev1fvc: Math.round(fev1fvc * 10) / 10,
    pef: Math.round(pef * 100) / 100,
    fef2575: Math.round(fef2575 * 100) / 100,
  };
};

// Generate sample spirometry results for TB patient (demonstration purposes)
export const generateSpirometryResults = (
  predictedValues: ReturnType<typeof calculatePredictedValues>
): SpirometryResult[] => {
  // Simulated TB patient results (showing moderate restrictive pattern)
  const results: SpirometryResult[] = [
    {
      parameter: "FVC",
      fullName: "Forced Vital Capacity",
      hasil: Math.round(predictedValues.fvc * 0.73 * 100) / 100,
      prediksi: predictedValues.fvc,
      persentase: 73,
      status: "Moderate",
      unit: "L",
    },
    {
      parameter: "FEV1",
      fullName: "Forced Expiratory Volume in 1 sec",
      hasil: Math.round(predictedValues.fev1 * 0.69 * 100) / 100,
      prediksi: predictedValues.fev1,
      persentase: 69,
      status: "Moderate",
      unit: "L",
    },
    {
      parameter: "FEV1/FVC",
      fullName: "FEV1/FVC Ratio",
      hasil: 75.4,
      prediksi: predictedValues.fev1fvc,
      persentase: 94,
      status: "Mild",
      unit: "%",
    },
    {
      parameter: "PEF",
      fullName: "Peak Expiratory Flow",
      hasil: Math.round(predictedValues.pef * 0.68 * 100) / 100,
      prediksi: predictedValues.pef,
      persentase: 68,
      status: "Moderate",
      unit: "L/s",
    },
    {
      parameter: "FEF 25-75%",
      fullName: "Forced Expiratory Flow 25-75%",
      hasil: Math.round(predictedValues.fef2575 * 0.57 * 100) / 100,
      prediksi: predictedValues.fef2575,
      persentase: 57,
      status: "Moderate",
      unit: "L/s",
    },
  ];

  return results;
};

export const getInterpretation = (
  results: SpirometryResult[]
): InterpretationData => {
  return {
    diagnosis:
      "Gangguan Fungsi Paru Terdeteksi - Pola Restriktif Sedang (Moderate Restrictive Pattern)",
    findings: [
      `<strong>FVC ${results[0].persentase}%</strong> - Kapasitas vital paksa menurun signifikan, menunjukkan penurunan volume paru`,
      `<strong>FEV1 ${results[1].persentase}%</strong> - Volume ekspirasi paksa detik pertama menurun, mengindikasikan gangguan aliran udara`,
      `<strong>FEV1/FVC Ratio ${results[2].hasil}%</strong> - Masih dalam batas relatif normal, lebih mendukung pola restriktif dibanding obstruktif`,
      `<strong>PEF ${results[3].persentase}%</strong> - Aliran puncak ekspirasi menurun moderate`,
      `<strong>FEF 25-75% ${results[4].persentase}%</strong> - Penurunan aliran di saluran napas kecil`,
    ],
    conclusion:
      "Pasien menunjukkan <strong>gangguan ventilasi restriktif tingkat moderate</strong> yang kemungkinan berhubungan dengan infeksi TB paru aktif. Penurunan FVC dan FEV1 menunjukkan penurunan compliance paru yang dapat disebabkan oleh infiltrat TB, fibrosis, atau efusi pleura.",
    recommendations: [
      "Lanjutkan terapi OAT (Obat Anti Tuberkulosis) sesuai protokol",
      "Monitor kepatuhan minum obat dan efek samping",
      "Evaluasi ulang spirometri setelah 2-3 bulan terapi untuk menilai perbaikan fungsi paru",
      "Foto thorax ulang untuk evaluasi lesi paru",
      "Edukasi pasien tentang pentingnya latihan pernapasan dan rehabilitasi paru",
      "Hindari paparan asap rokok dan polutan",
    ],
    notes:
      "Dengan terapi TB yang adekuat dan patuh, fungsi paru dapat membaik secara bertahap. Pemantauan rutin sangat penting untuk mengevaluasi respons terapi.",
  };
};
