
export enum BranchType {
  OWN = 'OWN',
  JV = 'Joint Venture',
  FRANCHISE = 'Franchise'
}

export enum EmployeeCategory {
  MONTHLY = 'Monthly Salaried',
  WEEKLY = 'Weekly Wage Force',
  PART_TIME = 'Auxiliary Support',
  SEASONAL = 'Peak-Season Support',
  CLUSTER_SPEC = 'Inter-Unit Specialist'
}

export interface Branch {
  id: string;
  name: string;
  type: BranchType;
  cluster: string;
  district: string;
  connectedFactory: string;
  registeredCompany: string;
  payrollSource: string;
}

export interface RoleMapping {
  designation: string;
  grade: string;
  salaryType: 'Weekly' | 'Monthly' | 'Seasonal';
  payrollSource: string;
  pfEligible: boolean;
}

export interface ManpowerStandard {
  size: 'Small' | 'Medium' | 'Large' | 'Factory';
  roles: { [key: string]: number };
}

export interface ApprovalProcess {
  process: string;
  initiator: string;
  l1: string;
  l2: string;
  final: string;
  notes?: string;
}

export interface EmployeeRecord {
  id: string;
  name: string;
  designation: string;
  category: EmployeeCategory;
  branch: string;
  cluster: string;
  company: string;
  pfVerified: boolean;
  payroll: string;
  reportingManager: string;
  status: 'Active' | 'Inactive';
}
