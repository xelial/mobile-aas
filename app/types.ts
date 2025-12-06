export type UserRole = 'student' | 'counselor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  studentId?: string;
  employeeId?: string;
}

export interface Booking {
  id: string;
  studentId: string;
  studentName: string;
  counselorId: string;
  counselorName: string;
  date: string;
  time: string;
  location: string;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  reason: string;
  notes?: string;
}

export interface CounselingSession {
  id: string;
  bookingId: string;
  studentId: string;
  counselorId: string;
  date: string;
  duration: number;
  summary?: string;
}