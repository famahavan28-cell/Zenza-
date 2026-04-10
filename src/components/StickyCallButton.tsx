import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

interface StickyCallButtonProps {
  phone: string;
}

export default function StickyCallButton({ phone }: StickyCallButtonProps) {
  return (
    <motion.a
      href={`tel:${phone}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-16 h-16 bg-white text-black rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] animate-pulse-glow"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <Phone className="w-8 h-8" />
      </motion.div>
    </motion.a>
  );
}
