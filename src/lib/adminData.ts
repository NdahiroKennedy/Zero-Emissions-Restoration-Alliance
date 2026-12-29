import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
  type QueryDocumentSnapshot,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';
import type {
  Booking,
  FlightDuration,
  Guide,
  GuideContact,
  Project,
  Safari,
  ScoreAttempt,
  SubmissionStatus,
  TourismPackage,
  TravelClass,
  VolunteerApplication,
} from '../types';

// Bound how much a single admin listener can pull down at once. These are
// low-traffic collections for a small nonprofit site, so a flat cap keeps
// reads predictable without needing pagination yet.
const LIST_LIMIT = 500;

const toMillis = (data: DocumentData): number | null => {
  const ts = data.createdAt;
  return typeof ts?.toMillis === 'function' ? ts.toMillis() : null;
};

// --- Public writes (called from the site's own forms, no auth required) ---

export async function createBooking(input: {
  tourTitle: string;
  bookingDate: string;
  name: string;
  email: string;
  guideId?: string | null;
  guideName?: string | null;
  userId?: string | null;
  packageId?: string | null;
  travelers?: number | null;
}): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  const { userId, guideId, guideName, packageId, travelers, ...rest } = input;
  await addDoc(collection(db, 'bookings'), {
    ...rest,
    ...(userId ? { userId } : {}),
    ...(guideId ? { guideId, guideName: guideName ?? null } : {}),
    ...(packageId ? { packageId } : {}),
    ...(travelers ? { travelers } : {}),
    status: 'pending' satisfies SubmissionStatus,
    createdAt: serverTimestamp(),
  });
}

export async function createVolunteerApplication(input: {
  name: string;
  email: string;
  skillField: string;
  bio: string;
}): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await addDoc(collection(db, 'volunteers'), {
    ...input,
    status: 'pending' satisfies SubmissionStatus,
    createdAt: serverTimestamp(),
  });
}

// Anonymous by design: never pass a name or email in here. Firestore rules
// also reject the write outright if either field is present. userId is the
// one exception - it's opt-in (only set when the visitor is signed in) and
// lets that person alone see their own attempts on their profile.
export async function logScoreAttempt(input: {
  flightDuration: FlightDuration;
  travelClass: TravelClass;
  passengerCount: number;
  calculatedCo2: number;
  treesNeeded: number;
  userId?: string | null;
}): Promise<void> {
  if (!db) return;
  try {
    const { userId, ...rest } = input;
    await addDoc(collection(db, 'scoreAttempts'), {
      ...rest,
      ...(userId ? { userId } : {}),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    // Non-critical: a visitor's calculator experience should never break
    // because analytics logging failed (e.g. Firestore rules, offline).
    console.warn('Could not log score attempt', err);
  }
}

// --- Admin reads/writes (require the caller to already pass the admins/{email} rule) ---

export function subscribeToBookings(onData: (rows: Booking[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'), limit(LIST_LIMIT));
  return onSnapshot(q, (snap) => {
    onData(snap.docs.map((d: QueryDocumentSnapshot) => mapBooking(d)));
  });
}

export function subscribeToVolunteers(onData: (rows: VolunteerApplication[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'volunteers'), orderBy('createdAt', 'desc'), limit(LIST_LIMIT));
  return onSnapshot(q, (snap) => {
    onData(snap.docs.map((d: QueryDocumentSnapshot) => mapVolunteer(d)));
  });
}

export function subscribeToScoreAttempts(onData: (rows: ScoreAttempt[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'scoreAttempts'), orderBy('createdAt', 'desc'), limit(LIST_LIMIT));
  return onSnapshot(q, (snap) => {
    onData(snap.docs.map((d: QueryDocumentSnapshot) => mapScoreAttempt(d)));
  });
}

export async function updateBookingStatus(id: string, status: SubmissionStatus): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await updateDoc(doc(db, 'bookings', id), { status });
}

export async function updateVolunteerStatus(id: string, status: SubmissionStatus): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await updateDoc(doc(db, 'volunteers', id), { status });
}

// --- A signed-in visitor's own data (profile page) ---
// Firestore rules only let a user read bookings/scoreAttempts whose userId
// matches their own uid, so these are safe for any signed-in caller.

// Both queries below need the composite indexes declared in
// firestore.indexes.json (userId ASC, createdAt DESC) - deployed via
// `npm run deploy:firestore`. Until that's deployed Firestore rejects the
// query, so failures are logged rather than left as an unhandled rejection.

export function subscribeToUserBookings(userId: string, onData: (rows: Booking[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'bookings'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d: QueryDocumentSnapshot) => mapBooking(d))),
    (err) => console.warn('Could not load your bookings (has `npm run deploy:firestore` been run?)', err)
  );
}

export function subscribeToUserScoreAttempts(userId: string, onData: (rows: ScoreAttempt[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'scoreAttempts'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d: QueryDocumentSnapshot) => mapScoreAttempt(d))),
    (err) => console.warn('Could not load your scores (has `npm run deploy:firestore` been run?)', err)
  );
}

// --- Guides ---
// Split across two collections on purpose: `guides` holds only the name and
// is world-readable (the booking page's guide picker needs it), while
// `guideContacts` holds phone/email under the same document id and is
// admin-only. A public read can therefore never surface a guide's contacts.

export function subscribeToGuides(onData: (rows: Guide[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'guides'), orderBy('createdAt', 'desc'), limit(LIST_LIMIT));
  return onSnapshot(q, (snap) => {
    onData(snap.docs.map((d: QueryDocumentSnapshot) => mapGuide(d)));
  });
}

// Admin-only companion to subscribeToGuides - keyed by guide id for joining.
export function subscribeToGuideContacts(onData: (byGuideId: Record<string, GuideContact>) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'guideContacts'), limit(LIST_LIMIT));
  return onSnapshot(
    q,
    (snap) => {
      const byId: Record<string, GuideContact> = {};
      snap.docs.forEach((d) => {
        const data = d.data();
        byId[d.id] = { id: d.id, phone: data.phone ?? '', email: data.email ?? '' };
      });
      onData(byId);
    },
    (err) => console.warn('Could not load guide contacts', err)
  );
}

export async function createGuide(input: { name: string; phone: string; email: string }): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  const ref = await addDoc(collection(db, 'guides'), { name: input.name, createdAt: serverTimestamp() });
  await setDoc(doc(db, 'guideContacts', ref.id), { phone: input.phone, email: input.email });
}

export async function updateGuide(id: string, input: { name: string; phone: string; email: string }): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await updateDoc(doc(db, 'guides', id), { name: input.name });
  await setDoc(doc(db, 'guideContacts', id), { phone: input.phone, email: input.email }, { merge: true });
}

export async function deleteGuide(id: string): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await deleteDoc(doc(db, 'guides', id));
  await deleteDoc(doc(db, 'guideContacts', id));
}

// --- Safaris (public read, admin write) ---

export function subscribeToSafaris(onData: (rows: Safari[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'safaris'), orderBy('createdAt', 'desc'), limit(LIST_LIMIT));
  return onSnapshot(q, (snap) => {
    onData(snap.docs.map((d: QueryDocumentSnapshot) => mapSafari(d)));
  });
}

export interface SafariInput {
  title: string;
  description: string;
  duration: string;
  price: number;
  guideId: string | null;
  guideName: string | null;
}

export async function createSafari(input: SafariInput): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await addDoc(collection(db, 'safaris'), { ...input, createdAt: serverTimestamp() });
}

export async function updateSafari(id: string, input: SafariInput): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await updateDoc(doc(db, 'safaris', id), { ...input });
}

export async function deleteSafari(id: string): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await deleteDoc(doc(db, 'safaris', id));
}

// --- Tourism packages (public read, admin write) ---

export function subscribeToTourismPackages(onData: (rows: TourismPackage[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'tourismPackages'), orderBy('createdAt', 'desc'), limit(LIST_LIMIT));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d: QueryDocumentSnapshot) => mapTourismPackage(d))),
    (err) => console.warn('Could not load tourism packages (have the Firestore rules been deployed?)', err)
  );
}

export type TourismPackageInput = Omit<TourismPackage, 'id' | 'createdAt'>;

export async function createTourismPackage(input: TourismPackageInput): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await addDoc(collection(db, 'tourismPackages'), { ...input, createdAt: serverTimestamp() });
}

export async function updateTourismPackage(id: string, input: TourismPackageInput): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await updateDoc(doc(db, 'tourismPackages', id), { ...input });
}

export async function deleteTourismPackage(id: string): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await deleteDoc(doc(db, 'tourismPackages', id));
}

// --- Projects (public read, admin write - drives the profile notification feed) ---

export function subscribeToProjects(onData: (rows: Project[]) => void): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(LIST_LIMIT));
  return onSnapshot(q, (snap) => {
    onData(snap.docs.map((d: QueryDocumentSnapshot) => mapProject(d)));
  });
}

export interface ProjectInput {
  title: string;
  description: string;
  focusAreaId: Project['focusAreaId'];
}

export async function createProject(input: ProjectInput): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await addDoc(collection(db, 'projects'), { ...input, createdAt: serverTimestamp() });
}

export async function updateProject(id: string, input: ProjectInput): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await updateDoc(doc(db, 'projects', id), { ...input });
}

export async function deleteProject(id: string): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.');
  await deleteDoc(doc(db, 'projects', id));
}

// --- Mappers ---

function mapBooking(d: QueryDocumentSnapshot): Booking {
  const data = d.data();
  return {
    id: d.id,
    tourTitle: data.tourTitle ?? '',
    bookingDate: data.bookingDate ?? '',
    name: data.name ?? '',
    email: data.email ?? '',
    status: (data.status as SubmissionStatus) ?? 'pending',
    createdAt: toMillis(data),
    guideId: data.guideId ?? null,
    guideName: data.guideName ?? null,
    userId: data.userId ?? null,
    packageId: data.packageId ?? null,
    travelers: typeof data.travelers === 'number' ? data.travelers : null,
  };
}

function mapTourismPackage(d: QueryDocumentSnapshot): TourismPackage {
  const data = d.data();
  return {
    id: d.id,
    title: data.title ?? '',
    location: data.location ?? '',
    duration: data.duration ?? '',
    price: Number(data.price) || 0,
    maxTravelers: Number(data.maxTravelers) || 1,
    description: data.description ?? '',
    highlights: Array.isArray(data.highlights) ? data.highlights.filter((h: unknown) => typeof h === 'string') : [],
    imageUrl: data.imageUrl || null,
    guideId: data.guideId ?? null,
    guideName: data.guideName ?? null,
    createdAt: toMillis(data),
  };
}

function mapVolunteer(d: QueryDocumentSnapshot): VolunteerApplication {
  const data = d.data();
  return {
    id: d.id,
    name: data.name ?? '',
    email: data.email ?? '',
    skillField: data.skillField ?? '',
    bio: data.bio ?? '',
    status: (data.status as SubmissionStatus) ?? 'pending',
    createdAt: toMillis(data),
  };
}

function mapScoreAttempt(d: QueryDocumentSnapshot): ScoreAttempt {
  const data = d.data();
  return {
    id: d.id,
    flightDuration: (data.flightDuration as FlightDuration) ?? 'medium',
    travelClass: (data.travelClass as TravelClass) ?? 'economy',
    passengerCount: Number(data.passengerCount) || 1,
    calculatedCo2: Number(data.calculatedCo2) || 0,
    treesNeeded: Number(data.treesNeeded) || 0,
    createdAt: toMillis(data),
    userId: data.userId ?? null,
  };
}

function mapGuide(d: QueryDocumentSnapshot): Guide {
  const data = d.data();
  return {
    id: d.id,
    name: data.name ?? '',
    createdAt: toMillis(data),
  };
}

function mapSafari(d: QueryDocumentSnapshot): Safari {
  const data = d.data();
  return {
    id: d.id,
    title: data.title ?? '',
    description: data.description ?? '',
    duration: data.duration ?? '',
    price: Number(data.price) || 0,
    guideId: data.guideId ?? null,
    guideName: data.guideName ?? null,
    createdAt: toMillis(data),
  };
}

function mapProject(d: QueryDocumentSnapshot): Project {
  const data = d.data();
  return {
    id: d.id,
    title: data.title ?? '',
    description: data.description ?? '',
    focusAreaId: data.focusAreaId ?? 'biodiversity-restoration',
    createdAt: toMillis(data),
  };
}
