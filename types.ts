export enum AttendanceStatus {
  NOT_SET = 'NON_INSERITO',
  PRESENT = 'PRESENTE',
  ABSENT = 'ASSENTE',
  EXITED = 'USCITO'
}

export interface Student {
  id: string;
  name: string;
  section: string;
  avatarUrl: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // ISO Date string YYYY-MM-DD
  status: AttendanceStatus;
  entryTime?: string;
  exitTime?: string;
  parentSignature?: string; // base64 data url
  teacherSignature?: string; // base64 data url
  notes?: string;
  aiSummary?: string;
}

export interface DayStats {
  present: number;
  absent: number;
  exited: number;
  total: number;
}