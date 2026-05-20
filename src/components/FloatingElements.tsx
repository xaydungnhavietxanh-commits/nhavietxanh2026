import { motion } from 'motion/react';
import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingElements() {
  return (
    <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
      {/* Zalo Button (Placeholder for MessageCircle) */}
      <motion.a
        href="https://zalo.me/0918630555"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-blue-600/40 transition-shadow"
      >
        <MessageCircle size={28} fill="currentColor" />
        <span className="absolute right-full mr-4 bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-bold shadow-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Chat Zalo
        </span>
      </motion.a>

      {/* Hotline Button */}
      <motion.a
        href="tel:0918630555"
        whileHover={{ scale: 1.1, rotate: -5 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-luxury-gold text-luxury-green rounded-full flex items-center justify-center shadow-lg hover:shadow-luxury-gold/40 transition-shadow group relative"
      >
        <Phone size={28} />
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-luxury-gold/20 -z-10"
        />
        <span className="absolute right-full mr-4 bg-luxury-green text-luxury-gold px-3 py-1 rounded-md text-sm font-bold shadow-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Gọi 0918 630 555
        </span>
      </motion.a>
    </div>
  );
}
