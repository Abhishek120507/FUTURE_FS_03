import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../components/common/AuthLayout';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';
import { isValidEmail } from '../lib/validators';

interface Errors {
  email?: string;
  password?: string;
}

export default function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Demo-only auth: no backend is wired up yet. Swap this for a real API call.
    localStorage.setItem('tss_demo_user', JSON.stringify({ email: form.email, remember: form.remember }));
    setSubmitted(true);
    window.setTimeout(() => navigate('/'), 1200);
  }

  return (
    <AuthLayout
      eyebrow="Welcome Back"
      title="Sign in to your account"
      subtitle="Track your orders and save your favourite items."
      footer={
        <>
          New here?{' '}
          <Link to="/signup" className="font-semibold text-ember hover:text-ember-dark">
            Create an account
          </Link>
        </>
      }
    >
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3 py-6 text-center"
          >
            <CheckCircle2 className="text-ember" size={40} />
            <p className="font-display text-lg text-cream">Signed in — welcome back!</p>
            <p className="text-sm text-cream/60">Taking you to the homepage…</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            <FormField
              label="Email"
              icon={Mail}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />
            <FormField
              label="Password"
              icon={Lock}
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-cream/70">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                  className="h-4 w-4 rounded border-cream/30 bg-cream/10 accent-ember"
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="font-semibold text-ember hover:text-ember-dark">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" variant="primary" className="w-full">
              Sign In
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
