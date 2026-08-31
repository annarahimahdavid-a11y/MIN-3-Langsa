export interface StatItem {
  id: string;
  value: string;
  label: string;
  description?: string;
  iconName?: string;
}

export interface ProgramUnggulan {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  highlights: string[];
}

export interface FasilitasItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  capacity?: string;
}

export interface RegistrationFormData {
  fullName: string;
  nik: string;
  gender: 'Laki-laki' | 'Perempuan';
  birthPlace: string;
  birthDate: string;
  parentName: string;
  phoneNumber: string;
  email: string;
  address: string;
  track: 'Reguler' | 'Prestasi' | 'Tahfidz Al-Qur\'an';
  previousSchool: string;
}
