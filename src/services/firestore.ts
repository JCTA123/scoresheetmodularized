// Firebase init and helpers
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  doc,
  onSnapshot,
  updateDoc,
  setDoc,
  collection,
  getDocs,
  query,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBtzd0B3fIDJ8XRM1ESKx3klnGZRtVy0Dg',
  authDomain: 'digital-scoresheet-by-jcta.firebaseapp.com',
  projectId: 'digital-scoresheet-by-jcta',
  storageBucket: 'digital-scoresheet-by-jcta.firebasestorage.app',
  messagingSenderId: '911278880062',
  appId: '1:911278880062:web:7ae070f8bdc8e9bbe8686f',
  measurementId: 'G-C31DHJ8EXT',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const firestore = getFirestore(app);

// appConfig helpers
export const appConfigDocRef = () => doc(firestore, 'appConfig', 'meta');

export async function readAppConfig(onChange: (data: any) => void) {
  return onSnapshot(appConfigDocRef(), (snap) => onChange(snap.data()));
}

export async function writeAppConfig(data: any) {
  await setDoc(appConfigDocRef(), data, { merge: true });
}

export async function updateAppConfig(partial: any) {
  await updateDoc(appConfigDocRef(), partial);
}
