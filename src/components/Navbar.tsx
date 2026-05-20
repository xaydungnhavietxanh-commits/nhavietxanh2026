import { motion } from 'motion/react';
import { Phone, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500',
        isScrolled 
          ? 'bg-luxury-cream/95 backdrop-blur-md py-4 shadow-sm border-b gold-border' 
          : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col items-start">
          <span className={cn(
            'heading-serif text-2xl font-bold tracking-wider',
            isScrolled ? 'text-luxury-green' : 'text-white'
          )}>
            NHÀ VIỆT XANH
          </span>
          <span className={cn(
            'text-[10px] uppercase tracking-[0.3em] font-medium transition-colors',
            isScrolled ? 'text-luxury-gold' : 'text-luxury-gold/90'
          )}>
            Architecture & Construction
          </span>
        </div>

        {/* Desktop Menu */}
        <div className={cn(
          'hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium',
          isScrolled ? 'text-luxury-green' : 'text-white'
        )}>
          {['Portfolio', 'Dịch vụ', 'Quy trình', 'Về chúng tôi'].map((item) => (
            <a 
              key={item} 
              href={`#${item}`} 
              className="hover:text-luxury-gold transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxury-gold transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex flex-col items-end mr-4">
            <span className={cn(
              'text-[10px] uppercase tracking-widest opacity-70',
              isScrolled ? 'text-luxury-green' : 'text-white'
            )}>
              Hotline tư vấn 24/7
            </span>
            <a 
              href="tel:0918630555" 
              className={cn(
                'font-bold tracking-wide',
                isScrolled ? 'text-luxury-green' : 'text-white'
              )}
            >
              0918 630 555
            </a>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              'hidden md:block px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors border',
              isScrolled 
                ? 'bg-luxury-green text-white border-luxury-green' 
                : 'bg-white text-luxury-green border-white'
            )}
          >
            Nhận báo giá
          </motion.button>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={isScrolled ? 'text-luxury-green' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-luxury-green' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-luxury-cream border-b gold-border p-6 flex flex-col gap-6 md:hidden"
        >
          {['Portfolio', 'Dịch vụ', 'Quy trình', 'Về chúng tôi'].map((item) => (
            <a 
              key={item} 
              href={`#${item}`} 
              className="text-luxury-green text-lg font-medium tracking-wide uppercase hover:text-luxury-gold transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="tel:0918630555"
            className="flex items-center gap-3 text-luxury-green bg-luxury-gold/10 p-4 rounded-lg"
          >
            <Phone size={20} className="text-luxury-gold" />
            <span className="font-bold">0918 630 555</span>
          </a>
        </motion.div>
      )}
    </nav>
  );
}
