import { useState, type ReactNode, type MouseEvent } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';

interface RippleType {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'className'> {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-ember text-espresso-dark hover:bg-ember-dark shadow-lg shadow-ember/30 hover:shadow-xl hover:shadow-ember/40',
  secondary: 'bg-espresso text-cream hover:bg-espresso-dark shadow-lg shadow-espresso/30',
  outline: 'border-2 border-cream/70 text-cream hover:bg-cream/10 backdrop-blur-sm',
  ghost: 'text-espresso hover:bg-beige',
};

export default function Button({
  children,
  variant = 'primary',
  icon,
  iconPosition = 'right',
  className = '',
  onClick,
  ...props
}: ButtonProps) {
  const [ripples, setRipples] = useState<RippleType[]>([]);

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const newRipple: RippleType = {
      id: Date.now(),
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
      size,
    };
    setRipples((prev) => [...prev, newRipple]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 650);
    onClick?.(e);
  }

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleClick}
      className={`relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/40"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            animation: 'cafe-ripple 650ms ease-out forwards',
          }}
        />
      ))}
    </motion.button>
  );
}
