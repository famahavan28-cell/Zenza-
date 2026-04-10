import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { Phone } from 'lucide-react';

interface AnimatedButtonProps {
  phone: string;
  label: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export default function AnimatedButton({ phone, label, className, variant = 'primary' }: AnimatedButtonProps) {
  const variants = {
    primary: 'bg-white text-black hover:bg-zinc-200',
    secondary: 'bg-zinc-800 text-white hover:bg-zinc-700',
    outline: 'border border-white text-white hover:bg-white hover:text-black',
  };

  return (
    <motion.a
      href={`tel:${phone}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'group relative flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-lg overflow-hidden',
        variants[variant],
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform" />
      <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform relative z-10" />
      <span className="relative z-10">{label}</span>
      <div className="absolute inset-0 rounded-full bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.a>
  );
}
