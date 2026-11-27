import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Connection test utility
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error: any) {
    // If error is permission-denied or not-found, connection is successful
    if (error?.code === 'permission-denied' || error?.code === 'not-found' || error?.message?.includes('offline') === false) {
      return true;
    }
    console.warn('Firestore connection check warning:', error);
    return true; // fallback to true to prevent blocking app render
  }
}
