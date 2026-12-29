export type FocusAreaId = 
  | 'biodiversity-restoration' 
  | 'women-cooperatives' 
  | 'sustainable-tourism' 
  | 'community-education';

export interface FocusArea {
  id: FocusAreaId;
  title: string;
  shortDescription: string;
  longDescription: string;
  secondaryImage: string;
  icon: string;
  image: string;
  metrics: { label: string; value: string }[];
  projects: string[];
  stories: { author: string; role: string; quote: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  description: string;
  website?: string;
}

// --- Admin / backend data models ---
// These map 1:1 to Firestore documents. Keep them free of anything sensitive:
// scoreAttempts in particular must never carry a name or email (see firestore.rules).

export type SubmissionStatus = 'pending' | 'confirmed' | 'declined';

export interface Booking {
  id: string;
  tourTitle: string;
  bookingDate: string;
  name: string;
  email: string;
  status: SubmissionStatus;
  createdAt: number | null;
  // The guide the traveler asked for - defaults to whoever is attached to
  // the safari, but they can pick a different one.
  guideId: string | null;
  guideName: string | null;
  // Set only when the traveler was signed in at booking time - lets them see
  // their own bookings on their profile. Absent for guest bookings.
  userId: string | null;
  // Set only for bookings made from the Tourism page.
  packageId: string | null;
  travelers: number | null;
}

export interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  skillField: string;
  bio: string;
  status: SubmissionStatus;
  createdAt: number | null;
}

export type FlightDuration = 'short' | 'medium' | 'long';
export type TravelClass = 'economy' | 'business';

export interface ScoreAttempt {
  id: string;
  flightDuration: FlightDuration;
  travelClass: TravelClass;
  passengerCount: number;
  calculatedCo2: number;
  treesNeeded: number;
  createdAt: number | null;
  // Same opt-in identity link as Booking.userId - never a name or email.
  userId: string | null;
}

// A guide's public identity - just the name, readable by anyone so the
// booking page can offer a guide picker. Contacts deliberately live apart
// in GuideContact so a public read can never expose them.
export interface Guide {
  id: string;
  name: string;
  createdAt: number | null;
}

// Admin-only contact details, stored in `guideContacts` under the same
// document id as the guide it belongs to.
export interface GuideContact {
  id: string;
  phone: string;
  email: string;
}

export interface Safari {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: number;
  guideId: string | null;
  guideName: string | null;
  createdAt: number | null;
}

// An admin-managed tourism package listed on the public /tourism page.
// Booking one writes a regular `bookings` doc tagged with packageId.
export interface TourismPackage {
  id: string;
  title: string;
  location: string;
  duration: string;
  price: number;
  maxTravelers: number;
  description: string;
  highlights: string[];
  imageUrl: string | null;
  guideId: string | null;
  guideName: string | null;
  createdAt: number | null;
}

// An admin-added project shown under a Focus Area's "Active Projects" list,
// on top of the site's static ones. Creating one is what triggers the
// opt-in "new project" notification on signed-in users' profiles.
export interface Project {
  id: string;
  title: string;
  description: string;
  focusAreaId: FocusAreaId;
  createdAt: number | null;
}
