export interface Experience {
  id: string;
  company: string;
  position: string;
  employmentType: string | null;
  location: string | null;
  companyLogo: string | null;
  description: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string | null;
  location: string | null;
  institutionLogo: string | null;
  description: string | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuingOrganization: string;
  credentialId: string | null;
  credentialUrl: string | null;
  certificateImage: string | null;
  issueDate: string | null;
  expiryDate: string | null;
  doesNotExpire: boolean;
  description: string | null;
}
