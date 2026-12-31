import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

let initializedApp;

function serviceAccountFromEnvironment() {
  const encoded = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64?.trim();
  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.trim();

  if (encoded) {
    let account;
    try {
      account = JSON.parse(Buffer.from(encoded, 'base64').toString('utf8'));
    } catch {
      throw new Error('Invalid Firebase service account configuration.');
    }
    if (!account?.project_id || !account?.client_email || !account?.private_key) {
      throw new Error('Incomplete Firebase service account configuration.');
    }
    return {
      credential: cert({
        projectId: account.project_id,
        clientEmail: account.client_email,
        privateKey: account.private_key.replace(/\\n/g, '\n'),
      }),
      projectId: account.project_id,
    };
  }

  if (projectId && clientEmail && privateKey) {
    return {
      credential: cert({
        projectId,
        clientEmail,
        privateKey: privateKey.replace(/\\n/g, '\n'),
      }),
      projectId,
    };
  }

  throw new Error('Firebase Admin credentials are not configured.');
}

export function getFirebaseApp() {
  const existing = getApps()[0];
  if (existing) return existing;
  if (initializedApp) return initializedApp;

  const { credential, projectId } = serviceAccountFromEnvironment();
  initializedApp = initializeApp({ credential, projectId });
  return initializedApp;
}

export function getDb() {
  return getFirestore(getFirebaseApp());
}

export function getAdminAuth() {
  return getAuth(getFirebaseApp());
}
