import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Lock, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../components/common/AuthLayout';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';
import { isValidEmail, isValidPhone, passwordStrength } from '../lib/validators';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const strengthColors = ['bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-lime-400', 'bg-green-400'];

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const strength = passwordStrength(form.password);

  function validate(): Errors {
    const next: Errors = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    else if (!isValidPhone(form.phone)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!form.password) next.password = 'Password is required.';
    else if (form.password.length < 8) next.password = 'Use at least 8 characters.';
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.';
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Demo-only signup: no backend is wired up yet. Swap this for a real API call.
    localStorage.setItem(
      'tss_demo_user',
      JSON.stringify({ fullName: form.fullName, email: form.email, phone: form.phone })
    );
    setSubmitted(true);
    window.setTimeout(() => navigate('/signin'), 1400);
  }

  return (
    <AuthLayout
      eyebrow="Join Us"
      title="Create your account"
      subtitle="Sign up to order faster and save your details."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/signin" className="font-semibold text-ember hover:text-ember-dark">
            Sign in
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
            <p className="font-display text-lg text-cream">Account created!</p>
            <p className="text-sm text-cream/60">Taking you to sign in…</p>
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
              label="Full Name"
              icon={User}
              autoComplete="name"
              placeholder="Priya Ramesh"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              error={errors.fullName}
            />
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
              label="Phone Number"
              icon={Phone}
              type="tel"
              autoComplete="tel"
              placeholder="98765 43210"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              error={errors.phone}
            />
            <div>
              <FormField
                label="Password"
                icon={Lock}
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                error={errors.password}
              />
              {form.password && (
                <div className="mt-2">
                  <div className="flex gap-1">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                          i < strength.score ? strengthColors[strength.score] : 'bg-cream/15'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-cream/50">{strength.label}</p>
                </div>
              )}
            </div>
            <FormField
              label="Confirm Password"
              icon={Lock}
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              error={errors.confirmPassword}
            />

            <Button type="submit" variant="primary" className="w-full">
              Create Account
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
