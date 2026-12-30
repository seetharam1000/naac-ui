export type Role = 'ADMIN' | 'USER';
export type Gender = 'Male' | 'Female' | 'Transgender';

export interface Account {
  username: string;
  enrollId: string | null;
  department: string | null;
  departmentId?: string | null;
  category: string | null;
  designation: string | null;
  dob: string | null;
  doj: string | null;
  doe: string | null;
  createdDate: string | null;
  updatedDate: string | null;
  profileImage: string | null;
  emailId?: string | null;
  primaryMobileNumber?: string | null;
  secondaryMobileNumber?: string | null;
  gender: Gender | null;
  role: Role;
  status: boolean;
  message: string;
}

export interface LoginPayload extends Omit<Account, 'username' | 'role'> {
  username: string | null;
  role: Role | null;
  token: string | null;
}

export interface UserInput {
  username: string;
  password: string;
  enrollId: string;
  department: string;
  category: string;
  designation: string;
  dob: string;
  doj: string;
  profileImage: string | null;
  emailId: string | null;
  primaryMobileNumber: string | null;
  secondaryMobileNumber: string | null;
  gender: Gender | null;
  role: Role;
  status: boolean;
}

export interface RecordItem {
  id: string;
  module: string;
  institutionId: string;
  academicYear: string;
  title: string;
  description: string | null;
  status: string;
  evidenceUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RecordInput {
  module: string;
  institutionId: string;
  academicYear: string;
  title: string;
  description: string | null;
  status: string;
  evidenceUrl: string | null;
}
