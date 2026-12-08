import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
} from 'firebase/auth';
import {
  disableNetwork,
  doc,
  enableNetwork,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

function createFirestoreInstance() {
  try {
    return initializeFirestore(
      app,
      {
        experimentalAutoDetectLongPolling: true,
        ignoreUndefinedProperties: true,
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

function createAuthInstance() {
  try {
    return initializeAuth(app, {
      persistence: [
        indexedDBLocalPersistence,
        browserLocalPersistence,
        browserSessionPersistence,
      ],
    });
  } catch {
    return getAuth(app);
  }
}

export const db = createFirestoreInstance();
export const auth = createAuthInstance();
export const firebaseProjectId = firebaseConfig.projectId;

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
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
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

let networkDisabled = false;
let connectionVerified = false;

export async function syncFirestoreNetworkState(isOnline: boolean): Promise<void> {
  try {
    if (!isOnline && !networkDisabled) {
      networkDisabled = true;
      await disableNetwork(db);
    } else if (isOnline && networkDisabled) {
      networkDisabled = false;
      await enableNetwork(db);
    }
  } catch {
    // Ignore transient network state toggle errors
  }
}

async function testConnection() {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return;
  }
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    connectionVerified = true;
  } catch {
    connectionVerified = false;
  }
}

if (typeof window !== 'undefined') {
  if (!navigator.onLine) {
    void syncFirestoreNetworkState(false);
  } else {
    void testConnection();
  }

  window.addEventListener('offline', () => {
    void syncFirestoreNetworkState(false);
  });

  window.addEventListener('online', () => {
    void syncFirestoreNetworkState(true).then(() => {
      if (!connectionVerified) {
        void testConnection();
      }
    });
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason as { code?: unknown; name?: unknown } | undefined;
    if (
      reason &&
      typeof reason === 'object' &&
      reason.code === 'auth/network-request-failed'
    ) {
      event.preventDefault();
    }
  });
}
