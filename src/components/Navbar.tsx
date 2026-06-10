import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const InstagramIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const WhatsAppIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export { InstagramIcon, FacebookIcon, WhatsAppIcon };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-surface/95 backdrop-blur-md shadow-sm border-b border-warm-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-gold rounded-sm flex items-center justify-center group-hover:bg-gold/10 transition-colors">
              <span className="font-heading text-gold font-bold text-lg md:text-xl">P</span>
            </div>
            <span className="font-heading text-xl md:text-2xl font-semibold text-dark tracking-wide">
              Plexi<span className="text-gold">Class</span>
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('#catalogue')}
              className="font-body text-sm font-medium text-dark hover:text-gold transition-colors tracking-wider uppercase"
            >
              Catalogue
            </button>
            <button
              onClick={() => handleNavClick('#contact')}
              className="font-body text-sm font-medium text-dark hover:text-gold transition-colors tracking-wider uppercase"
            >
              Contact
            </button>
          </div>

          {/* Desktop Social Icons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all"
              aria-label="Instagram"
            >
              <InstagramIcon size={16} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all"
              aria-label="Facebook"
            >
              <FacebookIcon size={16} />
            </a>
            <a
              href="https://wa.me/212664222844"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={16} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-dark"
            aria-label="Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-surface/98 backdrop-blur-lg border-t border-warm-border px-6 py-6 space-y-1">
          <button
            onClick={() => handleNavClick('#catalogue')}
            className="block w-full text-left font-body text-base font-medium text-dark hover:text-gold transition-colors py-3 border-b border-warm-border/50"
          >
            Catalogue
          </button>
          <button
            onClick={() => handleNavClick('#contact')}
            className="block w-full text-left font-body text-base font-medium text-dark hover:text-gold transition-colors py-3 border-b border-warm-border/50"
          >
            Contact
          </button>
          <div className="flex items-center gap-3 pt-4">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all" aria-label="Instagram">
              <InstagramIcon size={18} />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all" aria-label="Facebook">
              <FacebookIcon size={18} />
            </a>
            <a href="https://wa.me/212664222844" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all" aria-label="WhatsApp">
              <WhatsAppIcon size={18} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
