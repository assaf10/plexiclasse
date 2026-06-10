import { Mail, Phone } from 'lucide-react';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './Navbar';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-surface border-t border-warm-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-3 fade-up">
            Restons en contact
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-dark mb-4 fade-up">
            Contactez-nous
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6 fade-up">
            <div className="w-12 h-px bg-gold/40" />
            <div className="w-2 h-2 rounded-full bg-gold" />
            <div className="w-12 h-px bg-gold/40" />
          </div>
          <p className="font-body text-muted max-w-lg mx-auto fade-up">
            Une question, un projet sur mesure ou une demande de devis ? 
            Notre équipe est à votre disposition.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
          {/* Email Card */}
          <div className="fade-up stagger-1 group text-center p-8 bg-warm rounded-xl border border-warm-border hover:border-gold/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5">
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors">
              <Mail size={24} className="text-gold" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-dark mb-3">Email</h3>
            <a
              href="mailto:Plexi.classe404@gmail.com"
              className="font-body text-sm text-muted hover:text-gold transition-colors break-all"
            >
              Plexi.classe404@gmail.com
            </a>
          </div>

          {/* WhatsApp Card */}
          <div className="fade-up stagger-2 group text-center p-8 bg-warm rounded-xl border border-warm-border hover:border-gold/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5">
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors">
              <Phone size={24} className="text-gold" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-dark mb-3">WhatsApp</h3>
            <div className="space-y-2">
              <a
                href="https://wa.me/212664222844"
                target="_blank"
                rel="noopener noreferrer"
                className="block font-body text-sm text-muted hover:text-gold transition-colors"
              >
                +212 664 222 844
              </a>
              <a
                href="https://wa.me/212684155007"
                target="_blank"
                rel="noopener noreferrer"
                className="block font-body text-sm text-muted hover:text-gold transition-colors"
              >
                +212 684 155 007
              </a>
            </div>
          </div>

          {/* Social Card */}
          <div className="fade-up stagger-3 group text-center p-8 bg-warm rounded-xl border border-warm-border hover:border-gold/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5">
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors">
              <InstagramIcon size={24} className="text-gold" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-dark mb-4">Réseaux Sociaux</h3>
            <div className="flex items-center justify-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon size={20} />
              </a>
              <a
                href="https://wa.me/212664222844"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* WhatsApp CTA Banner */}
        <div className="mt-14 fade-up">
          <div className="max-w-2xl mx-auto text-center p-8 md:p-10 bg-gradient-to-r from-gold/5 via-gold/10 to-gold/5 rounded-xl border border-gold/20">
            <h3 className="font-heading text-2xl font-medium text-dark mb-3">
              Besoin d'un devis rapide ?
            </h3>
            <p className="font-body text-sm text-muted mb-6">
              Contactez-nous directement sur WhatsApp pour une réponse express
            </p>
            <a
              href="https://wa.me/212664222844?text=Bonjour%20PlexiClass%2C%20je%20souhaite%20obtenir%20un%20devis."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#25D366] text-white font-body font-medium text-sm rounded-lg hover:bg-[#20bd5a] transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/20"
            >
              <WhatsAppIcon size={20} />
              Écrivez-nous sur WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
