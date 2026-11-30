import type { Profile } from "@/types";

// Shown only if the backend has no profile yet or cannot be reached.
export const fallbackProfile: Profile = {
  id: "fallback",
  fullName: "Portfolio",
  title: "Profile details are not available right now.",
  shortBio: null,
  about: null,
  email: null,
  phone: null,
  location: null,
  profileImage: null,
  coverImage: null,
  resumeUrl: null,
  yearsExperience: 0,
  isAvailable: false,
};
