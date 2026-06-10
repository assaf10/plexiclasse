import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalogue from './components/Catalogue';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppModal from './components/WhatsAppModal';
import { Product } from './data/products';

export default function App() {
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  // Global scroll reveal for initial sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll('.fade-up').forEach((el) => {
        observer.observe(el);
      });
    }, 200);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (modalProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalProduct]);

  return (
    <div className="min-h-screen bg-warm">
      <Navbar />
      <Hero />
      <Catalogue onOpenModal={setModalProduct} />
      <Contact />
      <Footer />

      {/* WhatsApp Inquiry Modal */}
      {modalProduct && (
        <WhatsAppModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}
    </div>
  );
}
