export type UserRole = 'patient' | 'doctor' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
  headDoctor: string;
}

export interface Doctor {
  id: string;
  name: string;
  departmentId: string;
  departmentName: string;
  specialty: string;
  qualification: string;
  experienceYears: number;
  rating: number;
  consultationFee: number;
  availability: string;
  imageUrl: string;
  bio: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  doctorId: string;
  doctorName: string;
  departmentId: string;
  date: string;
  timeSlot: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  reason: string;
  notes?: string;
  createdAt: string;
}

export interface MedicalReport {
  id: string;
  patientId: string;
  patientName: string;
  title: string;
  fileUrl: string;
  fileType: string;
  uploadDate: string;
  doctorNotes?: string;
}
