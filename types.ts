
export interface User {
  phone: string;
  name: string;
  isKycVerified: boolean;
  activeLoan?: Loan;
  role?: 'User' | 'Admin';
}

export interface Loan {
  id: string;
  amount: number;
  term: number; // months
  purpose: string;
  status: 'Pending' | 'Approved' | 'Disbursed' | 'Repaid';
  monthlyInstallment: number;
  nextPaymentDate: string;
}

export interface AgriNews {
  id: string;
  title: string;
  summary: string;
  date: string;
  imageUrl: string;
}

export enum Page {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  KYC = 'KYC',
  DASHBOARD = 'DASHBOARD',
  CALCULATOR = 'CALCULATOR',
  APPLY = 'APPLY',
  REPAY = 'REPAY',
  SUPPORT = 'SUPPORT',
  NEWS = 'NEWS',
  ADMIN = 'ADMIN'
}
