import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Validate connection on startup per Firebase SDK guidelines
export async function testFirestoreConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testFirestoreConnection();

export type RoomId = 'deluxe-room' | 'executive-room' | 'premier-suite';
export type RoomDisplayName = 'Deluxe Room' | 'Executive Room' | 'Premier Suite';

export interface SavedBookingRecord {
  id: string;
  userId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomId: RoomId;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  roomsCount: number;
  pricePerNightPkr: number;
  estimatedTotalPkr: number;
  specialRequests: string;
  status: 'demo_request' | 'cancelled';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface SavedInquiryRecord {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'received';
  createdAt?: Timestamp;
}

export interface SavedReviewRecord {
  id: string;
  userId: string;
  authorName: string;
  authorOrigin: string;
  stayRoom: RoomDisplayName;
  rating: number;
  quote: string;
  createdAt?: Timestamp;
}

const DATE_PATTERN = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const clampText = (value: string, maxLen: number): string =>
  value.trim().slice(0, maxLen);

export async function signInWithGooglePopup(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

export async function syncGuestProfile(user: User): Promise<void> {
  const path = `users/${user.uid}`;
  try {
    const userRef = doc(db, 'users', user.uid);
    let exists = false;
    try {
      const snap = await getDocFromServer(userRef);
      exists = snap.exists();
    } catch {
      exists = false;
    }

    const payload = {
      uid: user.uid,
      displayName: clampText(user.displayName || 'Serene Guest', 100),
      email: clampText(user.email || 'guest@example.com', 150),
      ...(user.photoURL ? { photoURL: clampText(user.photoURL, 500) } : {}),
      updatedAt: serverTimestamp(),
    };

    if (exists) {
      await updateDoc(userRef, payload);
    } else {
      await setDoc(userRef, {
        ...payload,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface CreateBookingInput {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomId: RoomId;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  roomsCount: number;
  pricePerNightPkr: number;
  estimatedTotalPkr: number;
  specialRequests: string;
}

export async function createDemoBooking(
  userId: string,
  input: CreateBookingInput
): Promise<string> {
  const path = 'bookings';
  if (!DATE_PATTERN.test(input.checkIn) || !DATE_PATTERN.test(input.checkOut)) {
    throw new Error('Invalid date format. Expected YYYY-MM-DD.');
  }
  const nights = Math.min(30, Math.max(1, Math.round(input.nights)));
  const guests = Math.min(12, Math.max(1, Math.round(input.guests)));
  const roomsCount = Math.min(5, Math.max(1, Math.round(input.roomsCount)));
  const pricePerNightPkr = Math.min(
    500000,
    Math.max(1000, Math.round(input.pricePerNightPkr))
  );
  const estimatedTotalPkr = Math.min(
    25000000,
    Math.max(1000, Math.round(input.estimatedTotalPkr))
  );

  try {
    const docRef = await addDoc(collection(db, path), {
      userId,
      guestName: clampText(input.guestName, 100),
      guestEmail: clampText(input.guestEmail, 150),
      guestPhone: clampText(input.guestPhone, 30),
      roomId: input.roomId,
      roomName: clampText(input.roomName, 80),
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      nights,
      guests,
      roomsCount,
      pricePerNightPkr,
      estimatedTotalPkr,
      specialRequests: clampText(input.specialRequests || '', 500),
      status: 'demo_request',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function cancelDemoBooking(bookingId: string): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateDemoBookingNotes(
  bookingId: string,
  specialRequests: string
): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      specialRequests: clampText(specialRequests, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteDemoBooking(bookingId: string): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await deleteDoc(doc(db, 'bookings', bookingId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeUserBookings(
  userId: string,
  onData: (items: SavedBookingRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'bookings';
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(
    q,
    (snapshot) => {
      const records: SavedBookingRecord[] = snapshot.docs
        .map((d) => ({
          id: d.id,
          ...(d.data() as Omit<SavedBookingRecord, 'id'>),
        }))
        .sort(
          (a, b) =>
            (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
        );
      onData(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export interface CreateInquiryInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export async function createConciergeInquiry(
  userId: string,
  input: CreateInquiryInput
): Promise<string> {
  const path = 'inquiries';
  try {
    const docRef = await addDoc(collection(db, path), {
      userId,
      name: clampText(input.name, 100),
      email: clampText(input.email, 150),
      phone: clampText(input.phone || '', 30),
      subject: clampText(input.subject, 120),
      message: clampText(input.message, 1000),
      status: 'received',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeUserInquiries(
  userId: string,
  onData: (items: SavedInquiryRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'inquiries';
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(
    q,
    (snapshot) => {
      const records: SavedInquiryRecord[] = snapshot.docs
        .map((d) => ({
          id: d.id,
          ...(d.data() as Omit<SavedInquiryRecord, 'id'>),
        }))
        .sort(
          (a, b) =>
            (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
        );
      onData(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export interface CreateReviewInput {
  authorName: string;
  authorOrigin: string;
  stayRoom: RoomDisplayName;
  rating: number;
  quote: string;
}

export async function createGuestReview(
  userId: string,
  input: CreateReviewInput
): Promise<string> {
  const path = 'reviews';
  const rating = Math.min(5, Math.max(1, Math.round(input.rating)));
  try {
    const docRef = await addDoc(collection(db, path), {
      userId,
      authorName: clampText(input.authorName, 80),
      authorOrigin: clampText(input.authorOrigin, 80),
      stayRoom: input.stayRoom,
      rating,
      quote: clampText(input.quote, 500),
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteGuestReview(reviewId: string): Promise<void> {
  const path = `reviews/${reviewId}`;
  try {
    await deleteDoc(doc(db, 'reviews', reviewId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeGuestReviews(
  onData: (items: SavedReviewRecord[]) => void
): Unsubscribe {
  const path = 'reviews';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const records: SavedReviewRecord[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<SavedReviewRecord, 'id'>),
      }));
      onData(records);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}
