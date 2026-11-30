export interface Profile {
  id: string;
  fullName: string;
  title: string;
  shortBio: string | null;
  about: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  profileImage: string | null;
  coverImage: string | null;
  resumeUrl: string | null;
  yearsExperience: number;
  isAvailable: boolean;
}

export interface Resume {
  id: string;
  title: string;
  fileUrl: string;
  fileName: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string | null;
  url: string;
  icon: string | null;
}
