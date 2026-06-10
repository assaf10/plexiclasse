import { useState, useEffect, useCallback } from 'react';
import { Search, ArrowRight, ArrowLeft, ChevronRight } from 'lucide-react';
import { categories, Category, Product } from '../data/products';

interface CatalogueProps {
  onOpenModal: (product: Product) => void;
}

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll('.fade-up').forEach((el) => {
        observer.observe(el);
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);
}

export default function Catalogue({ onOpenModal }: CatalogueProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  useScrollReveal();

  // Re-trigger animations when category changes
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('.fade-up:not(.visible)').forEach((el) => {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08 }
        );
        observer.observe(el);
      });
    }, 50);
    return () => clearTimeout(timer);
  }, [selectedCategory]);

  const filteredCategories = categories.filter((cat) => {
    const matchesSearch =
      searchTerm === '' ||
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'all' || cat.id === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const handleCategoryClick = useCallback((cat: Category) => {
    setSelectedCategory(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = useCallback(() => {
    setSelectedCategory(null);
    // Scroll to catalogue section
    setTimeout(() => {
      document.querySelector('#catalogue')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  return (
    <section id="catalogue" className="py-20 md:py-28 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-3 fade-up">
            Nos créations
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-dark mb-4 fade-up">
            Catalogue
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6 fade-up">
            <div className="w-12 h-px bg-gold/40" />
            <div className="w-2 h-2 rounded-full bg-gold" />
            <div className="w-12 h-px bg-gold/40" />
          </div>
          <p className="font-body text-muted max-w-xl mx-auto fade-up">
            Explorez notre gamme complète de produits en plexiglass, 
            conçus avec passion et savoir-faire artisanal.
          </p>
        </div>

        {/* Product Grid View (when category selected) */}
        {selectedCategory ? (
          <div>
            {/* Back Button & Category Header */}
            <div className="mb-10 fade-up">
              <button
                onClick={handleBack}
                className="inline-flex items-center gap-2 text-muted hover:text-gold transition-colors font-body text-sm mb-6 group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Retour au catalogue
              </button>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h3 className="font-heading text-3xl md:text-4xl font-light text-dark">
                    {selectedCategory.name}
                  </h3>
                  <p className="font-body text-muted mt-2 max-w-lg">
                    {selectedCategory.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-4 py-2 bg-gold/10 text-gold font-body text-sm font-medium rounded-full">
                  {selectedCategory.products.length} produit{selectedCategory.products.length > 1 ? 's' : ''}
                </span>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {selectedCategory.products.map((product, idx) => (
                <div
                  key={product.id}
                  className={`fade-up stagger-${Math.min(idx + 1, 11)} group bg-surface rounded-lg overflow-hidden border border-warm-border hover:border-gold/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5`}
                >
                  {/* Product Image */}
                  <div className="relative aspect-square overflow-hidden bg-warm-border/30">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* Product Info */}
                  <div className="p-5 md:p-6">
                    <h4 className="font-heading text-lg md:text-xl font-medium text-dark mb-2 group-hover:text-gold transition-colors">
                      {product.name}
                    </h4>
                    <p className="font-body text-sm text-muted leading-relaxed mb-5">
                      {product.description}
                    </p>
                    <button
                      onClick={() => onOpenModal(product)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold/10 text-gold font-body text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-gold hover:text-white transition-all duration-300 group/btn"
                    >
                      Demander Info / Devis
                      <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {/* Filter Bar */}
            <div className="mb-10 space-y-4 fade-up">
              {/* Search */}
              <div className="relative max-w-md mx-auto">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  placeholder="Rechercher une catégorie..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface border border-warm-border rounded-lg font-body text-sm text-dark placeholder:text-muted/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
                />
              </div>
              
              {/* Filter Pills */}
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-4 py-2 rounded-full font-body text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                    activeFilter === 'all'
                      ? 'bg-gold text-white shadow-sm'
                      : 'bg-surface border border-warm-border text-muted hover:border-gold hover:text-gold'
                  }`}
                >
                  Toutes
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveFilter(cat.id)}
                    className={`px-4 py-2 rounded-full font-body text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                      activeFilter === cat.id
                        ? 'bg-gold text-white shadow-sm'
                        : 'bg-surface border border-warm-border text-muted hover:border-gold hover:text-gold'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredCategories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className={`fade-up stagger-${Math.min(idx + 1, 11)} group cursor-pointer bg-surface rounded-lg overflow-hidden border border-warm-border hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/8`}
                  onClick={() => handleCategoryClick(cat)}
                >
                  {/* Category Thumbnail */}
                  <div className="relative h-48 md:h-56 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-dark/10 to-transparent" />
                    
                    {/* Product Count Badge */}
                    <span className="absolute top-4 right-4 px-3 py-1 bg-gold text-white font-body text-xs font-semibold rounded-full shadow-lg">
                      {cat.products.length}
                    </span>
                    
                    {/* Hover Arrow */}
                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <ChevronRight size={18} className="text-gold" />
                    </div>
                  </div>
                  
                  {/* Category Info */}
                  <div className="p-5 md:p-6">
                    <h3 className="font-heading text-xl md:text-2xl font-medium text-dark mb-2 group-hover:text-gold transition-colors">
                      {cat.name}
                    </h3>
                    <p className="font-body text-sm text-muted leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-gold font-body text-xs font-medium tracking-wider uppercase">
                      Explorer
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredCategories.length === 0 && (
              <div className="text-center py-16">
                <p className="font-heading text-2xl text-muted mb-2">Aucune catégorie trouvée</p>
                <p className="font-body text-sm text-muted">
                  Essayez un autre terme de recherche ou réinitialisez les filtres.
                </p>
                <button
                  onClick={() => { setSearchTerm(''); setActiveFilter('all'); }}
                  className="mt-4 px-6 py-2 border border-gold text-gold font-body text-sm rounded-sm hover:bg-gold hover:text-white transition-all"
                >
                  Réinitialiser
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
