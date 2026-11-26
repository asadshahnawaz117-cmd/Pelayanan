export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  rating: number;
  reviewsCount: number;
  experience: string;
  education: string;
  schedule: string[];
  photo: string;
  availableToday: boolean;
  strNumber: string;
}

export interface Service {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  photo: string;
  iconName: string;
  features: string[];
  operationalHours: string;
}

export interface Facility {
  id: string;
  name: string;
  desc: string;
  photo: string;
  features: string[];
  capacity: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  date: string;
  readTime: string;
  photo: string;
  author: string;
  snippet: string;
  content: string[];
}

export interface Appointment {
  id: string;
  appointmentCode: string;
  patientName: string;
  patientPhone: string;
  patientNik: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  department: string;
  date: string;
  timeSlot: string;
  paymentMethod: 'BPJS' | 'Asuransi Swasta' | 'Umum / Mandiri';
  queueNumber: string;
  status: 'Terkonfirmasi' | 'Menunggu' | 'Selesai';
  notes?: string;
}
