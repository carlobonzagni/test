import { Student } from './types';

export const MOCK_STUDENTS: Student[] = [
  { id: '1', name: 'Alessandro Rossi', section: 'Sezione Gialla', avatarUrl: 'https://picsum.photos/seed/alex/100/100' },
  { id: '2', name: 'Sofia Bianchi', section: 'Sezione Gialla', avatarUrl: 'https://picsum.photos/seed/sofia/100/100' },
  { id: '3', name: 'Lorenzo Verdi', section: 'Sezione Gialla', avatarUrl: 'https://picsum.photos/seed/lorenzo/100/100' },
  { id: '4', name: 'Giulia Neri', section: 'Sezione Blu', avatarUrl: 'https://picsum.photos/seed/giulia/100/100' },
  { id: '5', name: 'Matteo Esposito', section: 'Sezione Blu', avatarUrl: 'https://picsum.photos/seed/matteo/100/100' },
  { id: '6', name: 'Chiara Romano', section: 'Sezione Blu', avatarUrl: 'https://picsum.photos/seed/chiara/100/100' },
];

export const STORAGE_KEY = 'school_register_data_v1';