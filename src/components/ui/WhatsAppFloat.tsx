'use client';

import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_URL =
  'https://wa.me/18098600000?text=Hi%2C%20I%27m%20interested%20in%20Ocean%20Paradise%20condos%20in%20Punta%20Cana.';

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full shadow-lg transition-transform duration-200 hover:scale-110 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-400"
      style={{ backgroundColor: '#25D366' }}
    >
      <FaWhatsapp className="text-white text-2xl md:text-3xl" />
    </a>
  );
}
