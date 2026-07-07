export type UserRole = "parent" | "mentor" | "admin";

export type VerificationStatus = 
  | "Pending Verification" 
  | "Waiting for Verification"
  | "Verified" 
  | "Finding Mentor" 
  | "Mentor Assigned" 
  | "Completed" 
  | "Rejected";

export interface User {
  id: string;
  phone: string;
  role: UserRole;
  status: VerificationStatus;
  profileData: any;
  createdAt: string;
}
