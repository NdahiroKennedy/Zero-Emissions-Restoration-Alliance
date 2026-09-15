import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FirebaseError } from 'firebase/app';
import { LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const errorMessage = (error: unknown) => {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'Email or password is incorrect.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/invalid-email':
        return 'Enter a valid email address.';
      case 'auth/popup-closed-by-user':
        return 'Google sign-in was cancelled.';
      case 'auth/operation-not-allowed':
        return 'This sign-in method is not enabled in the Firebase console yet.';
      default:
        return error.message;
    }
  }
  if (error instanceof Error) return error.message;
  return 'Something went wrong. Please try again.';
};

const LoginPage: React.FC = () => {
  const { signIn, signUp, signInWithGoogle, configured, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || '/';
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, navigate, redirectTo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'signin') {
        await signIn(email, password);
      } else {
        await signUp(email, password);
      }
      navigate(redirectTo);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setSubmitting(true);
    try {
      await signInWithGoogle();
      navigate(redirectTo);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="login-page" className="min-h-screen pt-28 pb-20 bg-deep-green text-soft-beige px-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage mb-8">
          <Link to="/" className="hover:text-sand transition-colors">Home</Link>
          <span>/</span>
          <span className="text-sand">Account</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
          {mode === 'signin' ? 'Welcome back' : 'Create an account'}
        </h1>
        <p className="text-sm text-soft-beige/70 mt-3 leading-relaxed font-light">
          Sign in to save your carbon offsets, tour bookings, and volunteer applications.
        </p>

        {!configured && (
          <div className="mt-6 border border-sand/40 bg-sand/10 p-4 text-xs text-sand leading-relaxed">
            Firebase keys are not loaded yet. Copy <code className="font-mono">.env.example</code> to
            {' '}<code className="font-mono">.env.local</code> and paste the web app config from the Firebase console.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 bg-forest border border-muted-green p-8">
          <div className="flex bg-charcoal-dark border border-muted-green p-1">
            <button
              type="button"
              onClick={() => setMode('signin')}
              className={`flex-1 py-2 text-[10px] font-semibold uppercase tracking-widest ${
                mode === 'signin' ? 'bg-muted-green text-sand border border-sand/30' : 'text-sage hover:text-soft-beige'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 text-[10px] font-semibold uppercase tracking-widest ${
                mode === 'signup' ? 'bg-muted-green text-sand border border-sand/30' : 'text-sage hover:text-soft-beige'
              }`}
            >
              Create account
            </button>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sage">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs text-soft-beige focus:outline-none"
              required
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sage">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs text-soft-beige focus:outline-none"
              required
            />
          </label>

          {error && (
            <p className="text-xs text-terracotta leading-relaxed">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting || !configured}
            className="mt-2 w-full py-3.5 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {mode === 'signin' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            {submitting ? 'Please wait...' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>

          <button
            type="button"
            onClick={handleGoogle}
            disabled={submitting || !configured}
            className="w-full py-3.5 border border-muted-green bg-charcoal-dark hover:border-sand text-soft-beige text-xs font-bold uppercase tracking-wider disabled:opacity-50"
          >
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
