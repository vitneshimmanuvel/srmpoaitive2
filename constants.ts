
import { Branch, BranchType, RoleMapping, ManpowerStandard, ApprovalProcess, EmployeeRecord, EmployeeCategory } from './types';

export const COMPANIES = [
  "SRM Sweets",
  "SRM Sweets & Cakes (PAN 1)",
  "SRM Sweets & Cakes (PAN 2)",
  "SRM Sweets & Cakes Unit 1",
  "KAS (Kotanasammy & Co Trust)",
  "PPM - JV",
  "KPM - JV",
  "Salem JV",
  "Rasipuram JV"
];

export const BRANCHES: Branch[] = [
  { id: 'FAC01', name: 'Veerappanpalayam Factory', type: BranchType.OWN, cluster: 'Erode', district: 'Erode', connectedFactory: 'SELF', registeredCompany: 'SRM Sweets', payrollSource: 'KAS (Production Pool)' },
  { id: '1', name: 'Kulam', type: BranchType.OWN, cluster: 'Erode', district: 'Erode', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets', payrollSource: 'KAS' },
  { id: '2', name: 'RKV Road', type: BranchType.OWN, cluster: 'Erode', district: 'Erode', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets', payrollSource: 'KAS' },
  { id: '3', name: 'TNC', type: BranchType.OWN, cluster: 'Erode', district: 'Erode', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets', payrollSource: 'KAS' },
  { id: '4', name: 'Brough Road', type: BranchType.OWN, cluster: 'Erode', district: 'Erode', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets', payrollSource: 'KAS' },
  { id: '5', name: 'Municipal Colony', type: BranchType.OWN, cluster: 'Erode', district: 'Erode', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets', payrollSource: 'KAS' },
  { id: '6', name: 'Tiruchengode 1', type: BranchType.OWN, cluster: 'Namakkal', district: 'Namakkal', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets & Cakes (PAN 1)', payrollSource: 'KAS' },
  { id: '7', name: 'Tiruchengode 2', type: BranchType.OWN, cluster: 'Namakkal', district: 'Namakkal', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets & Cakes (PAN 1)', payrollSource: 'KAS' },
  { id: '8', name: 'Tirupur 1', type: BranchType.OWN, cluster: 'Tirupur', district: 'Tirupur', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets & Cakes (PAN 2)', payrollSource: 'KAS' },
  { id: '9', name: 'Tirupur 2', type: BranchType.OWN, cluster: 'Tirupur', district: 'Tirupur', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets & Cakes (PAN 2)', payrollSource: 'KAS' },
  { id: '10', name: 'Tirupur 3', type: BranchType.OWN, cluster: 'Tirupur', district: 'Tirupur', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets & Cakes (PAN 2)', payrollSource: 'KAS' },
  { id: '11', name: 'Avanashi 1', type: BranchType.OWN, cluster: 'Tirupur', district: 'Tirupur', connectedFactory: 'Veerappanpalayam', registeredCompany: 'SRM Sweets & Cakes (PAN 2)', payrollSource: 'KAS' },
  { id: '12', name: 'Salem JV 1', type: BranchType.JV, cluster: 'Salem', district: 'Salem', connectedFactory: 'Veerappanpalayam', registeredCompany: 'Salem JV', payrollSource: 'JV Entity' },
  { id: '13', name: 'Rasipuram 1', type: BranchType.JV, cluster: 'Rasipuram', district: 'Namakkal', connectedFactory: 'Veerappanpalayam', registeredCompany: 'Rasipuram JV', payrollSource: 'JV Entity' },
  { id: '14', name: 'Gobi 1', type: BranchType.FRANCHISE, cluster: 'Gobi', district: 'Erode', connectedFactory: 'Veerappanpalayam', registeredCompany: 'Franchise Partner', payrollSource: 'Franchise Owner' },
];

export const POLICY_NOTES = {
  leave: {
    monthly_allowance: "2 Days (1 Casual + 1 Sick)",
    permissions: "2 Permissions / Month (Max 1 Hour duration each)",
    cut_off: "Must apply 24h prior via Supervisor",
    emergency: "Spot approval by Branch Manager for max 1 day"
  },
  advance: {
    limits: "Tier 1: Upto 5k (CFO) | Tier 2: >5k (MD Approval)",
    frequency: "Once in 3 months",
    payout: "Centralized at Municipal Colony Office (Strictly)",
    notes: "No factory or shop holds cash for staff advances."
  },
  compliance: {
    pf_rule: "Monthly/Cluster Spec only. Weekly & Part-time are Non-PF Wage Basis.",
    verification: "PF verification required for KAS Core List."
  }
};

export const SALARY_MATRIX: RoleMapping[] = [
  { designation: 'Managing Director', grade: 'G1', salaryType: 'Monthly', payrollSource: 'Respective Company', pfEligible: true },
  { designation: 'Group CEO', grade: 'G2', salaryType: 'Monthly', payrollSource: 'Respective Company', pfEligible: true },
  { designation: 'Group COO', grade: 'G2', salaryType: 'Monthly', payrollSource: 'Respective Company', pfEligible: true },
  { designation: 'Group CFO', grade: 'G2', salaryType: 'Monthly', payrollSource: 'Respective Company', pfEligible: true },
  { designation: 'Factory Head', grade: 'G3', salaryType: 'Monthly', payrollSource: 'Respective Company', pfEligible: true },
  { designation: 'Cluster Manager', grade: 'G4', salaryType: 'Monthly', payrollSource: 'Respective Company', pfEligible: true },
  { designation: 'Inter-Unit Specialist', grade: 'G5', salaryType: 'Monthly', payrollSource: 'KAS', pfEligible: true },
  { designation: 'Branch Manager', grade: 'G5', salaryType: 'Monthly', payrollSource: 'Respective Company', pfEligible: true },
  { designation: 'Sweet Supervisor', grade: 'G6', salaryType: 'Monthly', payrollSource: 'KAS', pfEligible: true },
  { designation: 'Sweet Maker', grade: 'G7', salaryType: 'Weekly', payrollSource: 'KAS', pfEligible: false },
  { designation: 'Karam Operator', grade: 'G7', salaryType: 'Weekly', payrollSource: 'KAS', pfEligible: false },
  { designation: 'Bakery Assistant', grade: 'G7', salaryType: 'Weekly', payrollSource: 'KAS', pfEligible: false },
  { designation: 'Cattle Care Attendant', grade: 'G8', salaryType: 'Weekly', payrollSource: 'KAS', pfEligible: false },
  { designation: 'Auxiliary Support', grade: 'G8', salaryType: 'Weekly', payrollSource: 'KAS', pfEligible: false },
  { designation: 'Security Guard', grade: 'G8', salaryType: 'Weekly', payrollSource: 'KAS', pfEligible: false },
];

export const MANPOWER_STANDARDS: ManpowerStandard[] = [
  { size: 'Small', roles: { BM: 1, Sweet: 1, Karam: 1, Bakery: 1, Billing: 1, HK: 1, Sec: 1 } },
  { size: 'Medium', roles: { BM: 1, Sweet: 2, Karam: 1, Bakery: 2, Billing: 2, HK: 1, Sec: 1 } },
  { size: 'Large', roles: { BM: 1, Sweet: 3, Karam: 2, Bakery: 3, Billing: 3, HK: 2, Sec: 2 } },
  { size: 'Factory', roles: { Head: 1, SweetSupervisor: 4, KaramSupervisor: 4, BakeryMaster: 2, CattleFeed: 3, Drivers: 5, MNC: 3 } },
];

export const APPROVAL_MATRIX: ApprovalProcess[] = [
  { process: 'Leave/Permission', initiator: 'Staff', l1: 'Supervisor', l2: 'Branch Manager', final: 'HR Assistant (Records)' },
  { process: 'Standard Advance', initiator: 'Staff', l1: 'Supervisor', l2: 'Branch Manager', final: 'Group CFO (CFO Approved)' },
  { process: 'Large Advance (>5k)', initiator: 'Staff', l1: 'Branch Manager', l2: 'Group CFO', final: 'Managing Director' },
  { process: 'Recruitment/Hiring', initiator: 'Branch Manager', l1: 'HR Team (Sourcing)', l2: 'Group COO (Ops)', final: 'Managing Director' },
  { process: 'Stock Capex', initiator: 'Factory Head', l1: 'Group COO', l2: 'Group CFO', final: 'Managing Director' },
];

export const HRMS_MOCK_DATA: EmployeeRecord[] = [
  { id: 'SRM001', name: 'Ravi Kumar', designation: 'Branch Manager', category: EmployeeCategory.MONTHLY, branch: 'Brough Road', cluster: 'Erode', company: 'SRM Sweets', pfVerified: true, payroll: 'SRM Sweets', reportingManager: 'Cluster Manager', status: 'Active' },
  { id: 'SRM002', name: 'Mani S.', designation: 'Sweet Maker', category: EmployeeCategory.WEEKLY, branch: 'Factory', cluster: 'Erode', company: 'SRM Sweets', pfVerified: false, payroll: 'KAS', reportingManager: 'Factory Head', status: 'Active' },
  { id: 'SRM003', name: 'Kumar V.', designation: 'Inter-Unit Specialist', category: EmployeeCategory.CLUSTER_SPEC, branch: 'Multi-Branch', cluster: 'Global', company: 'KAS Trust', pfVerified: true, payroll: 'KAS', reportingManager: 'COO', status: 'Active' },
];
