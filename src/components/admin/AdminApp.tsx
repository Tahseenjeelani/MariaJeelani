'use client';

import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
} from '@/lib/firebaseClient';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

function Frame({ children }: { children: ReactNode }) {
  return (
    <main id="main-content" className="admin-main">
      <div className="admin-shell">
        <header className="admin-brandbar">
          <Logo />
          <span className="admin-badge">ADMIN CONSOLE</span>
        </header>
        {children}
      </div>
    </main>
  );
}

function Login({
  pending,
  error,
  onSubmit,
}: {
  pending: boolean;
  error: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className="admin-login" aria-labelledby="admin-login-heading">
      <div className="admin-login-intro">
        <p className="eyebrow">PRIVATE WORKSPACE</p>
        <h1 id="admin-login-heading">Welcome back.</h1>
        <p>Sign in with the designated administrator account to manage enquiries and visits.</p>
      </div>
      <form className="admin-login-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            maxLength={256}
            required
          />
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="button button-primary"
          disabled={pending || !isFirebaseClientConfigured}
        >
          {pending ? (
            <>
              Signing in <LoaderCircle size={18} className="spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Sign in <ArrowRight size={18} aria-hidden="true" />
            </>
          )}
        </button>
        {!isFirebaseClientConfigured && (
          <p className="admin-config-note" role="status">
            Firebase client authentication is not configured. Add the public Firebase client
            environment variables before signing in.
          </p>
        )}
      </form>
    </section>
  );
}

export function AdminApp() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [authError, setAuthError] = useState('');
  const [loginPending, setLoginPending] = useState(false);

  useEffect(() => {
    if (!isFirebaseClientConfigured) {
      setUser(null);
      setAuthError('Administrator authentication is not configured.');
      return;
    }

    let unsubscribe: (() => void) | undefined;
    try {
      const auth = getFirebaseClientAuth();
      unsubscribe = onAuthStateChanged(
        auth,
        (nextUser) => {
          setUser(nextUser);
          // Keep an expired-session or authorization message visible after sign-out.
          if (nextUser) setAuthError('');
        },
        () => {
          setUser(null);
          setAuthError('Unable to verify the administrator session. Please try again.');
        },
      );
    } catch {
      setUser(null);
      setAuthError('Administrator authentication could not be initialized.');
    }
    return () => unsubscribe?.();
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loginPending || !isFirebaseClientConfigured) return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') || '').trim();
    const password = String(data.get('password') || '');
    if (!email || !password) {
      setAuthError('Enter your administrator email and password.');
      return;
    }

    setLoginPending(true);
    setAuthError('');
    try {
      await signInWithEmailAndPassword(getFirebaseClientAuth(), email, password);
    } catch {
      setAuthError('Invalid email or password. Please try again.');
    } finally {
      setLoginPending(false);
    }
  }

  const logout = useCallback(async () => {
    setAuthError('');
    try {
      await signOut(getFirebaseClientAuth());
    } catch {
      setAuthError('Unable to sign out. Please try again.');
    }
  }, []);

  const sessionExpired = useCallback(() => {
    setAuthError('Your session has expired. Please sign in again.');
    void signOut(getFirebaseClientAuth()).catch(() => undefined);
  }, []);

  let content: ReactNode;
  if (user === undefined) {
    content = (
      <div className="admin-loading" role="status">
        <LoaderCircle size={22} className="spin" aria-hidden="true" /> Checking administrator
        session…
      </div>
    );
  } else if (!user) {
    content = <Login pending={loginPending} error={authError} onSubmit={login} />;
  } else {
    content = (
      <AdminDashboard
        user={user}
        authError={authError}
        onLogout={() => void logout()}
        onSessionExpired={sessionExpired}
      />
    );
  }

  return <Frame>{content}</Frame>;
}
