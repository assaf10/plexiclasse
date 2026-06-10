import { useState } from 'react';
import { X } from 'lucide-react';
import { Product } from '../data/products';
import { WhatsAppIcon } from './Navbar';

interface WhatsAppModalProps {
  product: Product;
  onClose: () => void;
}

export default function WhatsAppModal({ product, onClose }: WhatsAppModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');

  const handleWhatsAppSend = () => {
    const lines = [
      `Bonjour PlexiClass,`,
      `Je souhaite des informations sur : ${product.name}`,
      '',
      `Nom : ${name || 'Non renseigné'}`,
      `Contact : ${contact || 'Non renseigné'}`,
    ];
    if (message.trim()) {
      lines.push(`Message : ${message}`);
    }
    const text = lines.join('\n');
    const url = `https://wa.me/212664222844?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content bg-surface rounded-xl shadow-2xl w-full max-w-lg border border-warm-border overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-warm-border">
          <div>
            <h3 className="font-heading text-xl font-semibold text-dark">Demande d'information</h3>
            <p className="font-body text-sm text-muted mt-1">{product.name}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-warm-border flex items-center justify-center text-muted hover:text-dark hover:border-dark transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          {/* Product Preview */}
          <div className="flex items-center gap-4 p-3 bg-warm rounded-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-16 h-16 rounded-md object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-heading font-medium text-dark truncate">{product.name}</p>
              <p className="font-body text-xs text-muted line-clamp-1">{product.description}</p>
            </div>
          </div>

          {/* Form Fields */}
          <div>
            <label className="block font-body text-sm font-medium text-dark mb-1.5">
              Nom complet
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom"
              className="w-full px-4 py-3 bg-warm border border-warm-border rounded-lg font-body text-sm text-dark placeholder:text-muted/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium text-dark mb-1.5">
              Téléphone ou Email
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Votre numéro ou email"
              className="w-full px-4 py-3 bg-warm border border-warm-border rounded-lg font-body text-sm text-dark placeholder:text-muted/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium text-dark mb-1.5">
              Message <span className="text-muted font-normal">(optionnel)</span>
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Précisez votre demande (quantité, dimensions, personnalisation...)"
              rows={3}
              className="w-full px-4 py-3 bg-warm border border-warm-border rounded-lg font-body text-sm text-dark placeholder:text-muted/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all resize-none"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-warm-border bg-warm/50">
          <button
            onClick={handleWhatsAppSend}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] text-white font-body font-medium text-sm rounded-lg hover:bg-[#20bd5a] transition-all duration-300 hover:shadow-lg"
          >
            <WhatsAppIcon size={20} />
            Envoyer via WhatsApp
          </button>
          <p className="font-body text-xs text-muted text-center mt-3">
            Vous serez redirigé vers WhatsApp pour envoyer votre message
          </p>
        </div>
      </div>
    </div>
  );
}
