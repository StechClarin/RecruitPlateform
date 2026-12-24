export type UserRole = "CANDIDATE" | "EMPLOYER" | "ADMIN";

export type ContractType =
  | "CDI"
  | "CDD"
  | "INTERIM"
  | "ALTERNANCE"
  | "STAGE"
  | "CDDI";

export type JobStatus =
  | "DRAFT"
  | "PENDING"
  | "PUBLISHED"
  | "CHANGES_REQUESTED"
  | "REJECTED"
  | "ARCHIVED";

export type ApplicationStatus =
  | "SUBMITTED"
  | "REVIEWING"
  | "INTERVIEW"
  | "ACCEPTED"
  | "REJECTED";

export interface CandidateExperience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface CandidateEducation {
  id: string;
  title: string;
  institution: string;
  year: string;
  level: string;
  description: string;
}

export interface CandidateProfile {
  photoUrl?: string;
  phone: string;
  city: string;
  headline: string;
  targetRoles: string[];
  bio: string;
  skills: string[];
  languages: string[];
  preferredContracts: ContractType[];
  experienceLevel: string;
  availability: string;
  mobility: string;
  drivingLicense: string;
  experiences: CandidateExperience[];
  educations: CandidateEducation[];
  cvFileName?: string;
  adminNotes?: string;
}

export interface EmployerProfile {
  companyName: string;
  siret: string;
  sector: string;
  city: string;
  description: string;
  verified: boolean;
  suspended?: boolean;
}

export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  roles: UserRole[];
  createdAt: string;
  candidateProfile?: CandidateProfile;
  employerProfile?: EmployerProfile;
}

export interface JobOffer {
  id: string;
  title: string;
  companyName: string;
  employerId: string;
  contractType: ContractType;
  sector: string;
  location: string;
  salary: string;
  workSchedule: string;
  description: string;
  requirements: string;
  noDiplomaRequired: boolean;
  urgent: boolean;
  status: JobStatus;
  adminFeedback?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  message: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface EmployerPromo {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  tone: "amber" | "dark" | "gold";
  active: boolean;
  createdAt: string;
}

export interface DailyVisitStat {
  date: string;
  label: string;
  visits: number;
  uniqueVisitors: number;
}

export interface Database {
  users: User[];
  jobs: JobOffer[];
  applications: Application[];
  employerPromos: EmployerPromo[];
  siteVisits: DailyVisitStat[];
}

export type PublicUser = Omit<User, "password">;

