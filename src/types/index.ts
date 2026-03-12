export interface PatientData {
  id: string;
  nama: string;
  nomorPasien: string;
  tanggalLahir: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  tinggiBadan: number;
  beratBadan: number;
  tanggalPemeriksaan: string;
  umur: number;
  timestamp: string;
}

export interface SpirometryResult {
  parameter: string;
  fullName: string;
  hasil: number;
  prediksi: number;
  persentase: number;
  status: "Normal" | "Mild" | "Moderate" | "Severe";
  unit: string;
}

export type SeverityLevel = "Normal" | "Mild" | "Moderate" | "Severe";

export interface InterpretationData {
  diagnosis: string;
  findings: string[];
  conclusion: string;
  recommendations: string[];
  notes: string;
}
