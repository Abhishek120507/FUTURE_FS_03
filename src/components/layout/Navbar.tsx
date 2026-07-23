import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Coffee } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-cream/80 shadow-[0_1px_0_rgba(62,39,35,0.08)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Tea & Snacks Spot home">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-500 ${
              scrolled ? 'bg-espresso text-cream' : 'bg-cream/95 text-espresso'
            }`}
          >
            <Coffee size={19} strokeWidth={2} />
          </span>
          <span
            className={`font-display text-lg font-semibold leading-tight transition-colors duration-500 ${
              scrolled ? 'text-espresso' : 'text-espresso'
            }`}
          >
            Tea &amp; Snacks
            <span className="block -mt-1 text-[11px] font-body font-semibold uppercase tracking-[0.3em] text-ember">
              Spot
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  isActive ? 'text-ember-dark' : 'text-espresso/80 hover:text-espresso'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-ember"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/signin" className="px-4 py-2 text-sm font-semibold text-espresso/80 transition-colors hover:text-espresso">
            Sign In
          </Link>
          <Link to="/menu">
            <Button variant="primary" className="px-5 py-2.5 text-xs">
              View Menu
            </Button>
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-espresso lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-espresso/10 bg-cream/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-semibold ${
                      isActive ? 'bg-beige text-ember-dark' : 'text-espresso/80'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center gap-3 border-t border-espresso/10 pt-4">
                <Link to="/signin" className="flex-1 rounded-full border-2 border-espresso/20 py-2.5 text-center text-sm font-semibold text-espresso">
                  Sign In
                </Link>
                <Link to="/signup" className="flex-1 rounded-full bg-espresso py-2.5 text-center text-sm font-semibold text-cream">
                  Sign Up
                </Link>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
