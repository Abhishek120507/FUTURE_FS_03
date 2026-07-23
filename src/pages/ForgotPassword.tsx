import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../components/common/AuthLayout';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';
import { isValidEmail } from '../lib/validators';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return setError('Email is required.');
    if (!isValidEmail(email)) return setError('Enter a valid email address.');
    setError('');
    setSent(true);
  }

  return (
    <AuthLayout
      eyebrow="Reset Password"
      title="Forgot your password?"
      subtitle="Enter your email and we'll send a reset link."
      footer={
        <Link to="/signin" className="font-semibold text-ember hover:text-ember-dark">
          Back to sign in
        </Link>
      }
    >
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3 py-6 text-center"
          >
            <CheckCircle2 className="text-ember" size={40} />
            <p className="font-display text-lg text-cream">Check your inbox</p>
            <p className="text-sm text-cream/60">If an account exists for {email}, a reset link is on its way.</p>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} noValidate className="space-y-5">
            <FormField
              label="Email"
              icon={Mail}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
            />
            <Button type="submit" variant="primary" className="w-full">
              Send Reset Link
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
