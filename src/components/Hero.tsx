import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-warm">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large gold circles */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-gold/[0.08]" />
        <div className="absolute -top-16 -right-16 w-[350px] h-[350px] rounded-full border border-gold/[0.06]" />
        <div className="absolute bottom-[-100px] -left-[100px] w-[400px] h-[400px] rounded-full border border-gold/[0.06]" />
        
        {/* Teal accent */}
        <div className="absolute top-1/3 right-[10%] w-[200px] h-[200px] rounded-full border border-teal/[0.05]" />
        
        {/* Diagonal lines */}
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold/[0.06] to-transparent" />
        
        {/* Corner accents */}
        <div className="absolute top-24 left-8 md:left-16 w-16 h-16 border-l-2 border-t-2 border-gold/20" />
        <div className="absolute bottom-8 right-8 md:right-16 w-16 h-16 border-r-2 border-b-2 border-gold/20" />
        
        {/* Subtle dots pattern */}
        <div className="absolute top-[20%] left-[15%] w-2 h-2 rounded-full bg-gold/10" />
        <div className="absolute top-[30%] left-[20%] w-1.5 h-1.5 rounded-full bg-gold/15" />
        <div className="absolute bottom-[25%] right-[20%] w-2 h-2 rounded-full bg-gold/10" />
        <div className="absolute bottom-[35%] right-[15%] w-1.5 h-1.5 rounded-full bg-teal/10" />
        
        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-warm to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-20">
        {/* Subtitle */}
        <p className="font-body text-sm md:text-base tracking-[0.3em] uppercase text-muted mb-6 fade-up">
          Fabricant marocain • Qualité premium
        </p>
        
        {/* Main Heading */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-dark leading-[1.1] mb-4 fade-up">
          L'art du{' '}
          <span className="shimmer-text font-medium italic">Plexiglass</span>
        </h1>
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-dark leading-[1.1] mb-8 fade-up">
          sur mesure
        </h2>
        
        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-8 fade-up">
          <div className="w-12 h-px bg-gold/40" />
          <div className="w-2 h-2 rounded-full bg-gold" />
          <div className="w-12 h-px bg-gold/40" />
        </div>
        
        {/* Description */}
        <p className="font-body text-base md:text-lg text-muted max-w-2xl mx-auto mb-12 leading-relaxed fade-up">
          Découvrez notre collection exclusive de produits en plexiglass. 
          Du présentoir élégant à la boîte cadeau raffinée, chaque pièce est 
          fabriquée avec soin dans notre atelier au Maroc.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center fade-up">
          <a
            href="#catalogue"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-white font-body font-medium text-sm tracking-wider uppercase rounded-sm hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
          >
            Découvrir le Catalogue
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-dark text-dark font-body font-medium text-sm tracking-wider uppercase rounded-sm hover:border-gold hover:text-gold transition-all duration-300"
          >
            <MessageCircle size={16} />
            Nous Contacter
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-body text-xs tracking-widest uppercase text-muted">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gold/40 to-transparent" />
      </div>
    </section>
  );
}
