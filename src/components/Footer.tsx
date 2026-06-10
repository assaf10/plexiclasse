import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './Navbar';

export default function Footer() {
  return (
    <footer className="bg-dark py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 border-2 border-gold rounded-sm flex items-center justify-center">
              <span className="font-heading text-gold font-bold text-lg">P</span>
            </div>
            <span className="font-heading text-xl font-semibold text-white tracking-wide">
              Plexi<span className="text-gold">Class</span>
            </span>
          </div>

          <p className="font-body text-sm text-white/40 mb-6 max-w-md">
            Fabricant marocain de produits en plexiglass de luxe. 
            Design élégant, qualité irréprochable.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 mb-8">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-all"
              aria-label="Instagram"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-all"
              aria-label="Facebook"
            >
              <FacebookIcon size={18} />
            </a>
            <a
              href="https://wa.me/212664222844"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-all"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={18} />
            </a>
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-white/10 mb-6" />

          {/* Copyright */}
          <p className="font-body text-xs text-white/30">
            © {new Date().getFullYear()} PlexiClass. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
