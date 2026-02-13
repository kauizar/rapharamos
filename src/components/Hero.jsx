import React from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

// Custom TikTok Icon
const TikTokIcon = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

// Custom Google Icon
const GoogleIcon = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

// Official WhatsApp Icon
const WhatsAppIcon = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

function Hero() {
  const socialLinks = [
    { icon: WhatsAppIcon, label: 'WhatsApp', href: 'https://wa.me/5513996558690', color: 'bg-green-600 hover:bg-green-700 text-white' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/_rapharamos_/', color: 'bg-pink-600 hover:bg-pink-700 text-white' },
    { icon: TikTokIcon, label: 'TikTok', href: 'https://www.tiktok.com/@_rapharamos_', color: 'bg-black hover:bg-stone-900 text-white' },
    { icon: GoogleIcon, label: 'Google', href: 'https://g.page/r/CaUwn4yVbMwmEBM/review', color: 'bg-white hover:bg-gray-100' }
  ];

  return (
    // Adjusted height on mobile: removed pb-16 and py-20, using min-h-[300px] to make it more compact.
    // md:pb-0 remains for larger screens, ensuring proper spacing.
    <div className="relative h-auto min-h-[300px] md:min-h-[500px] overflow-hidden flex items-center justify-center bg-stone-950">
      {/* Admin Button - Top Right */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="absolute top-4 right-4 z-20"
      >
        <Link to="/admin">
          <Button 
            variant="ghost" 
            size="icon"
            className="text-white/40 hover:text-white hover:bg-white/10 transition-colors duration-200"
            aria-label="Admin Panel"
          >
            <Lock className="w-5 h-5" />
          </Button>
        </Link>
      </motion.div>

      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          alt="Ambiente de salão de beleza escuro e elegante com iluminação baixa e foco em cabelo"
         src="https://images.unsplash.com/photo-1577378187001-ed44409a0d44" />
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/70"></div>
        {/* Gradient at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-stone-950 to-transparent"></div>
      </div>

      {/* Content - Added pt-10 to create space above the title on all screens */}
      <div className="relative z-10 w-full max-w-4xl px-4 text-center flex flex-col items-center h-full pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          {/* Increased mb-6 to mb-8 for mobile, and md:mb-8 to md:mb-12 for desktop */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-8 md:mb-12 font-playfair drop-shadow-2xl tracking-wide">
            Rapha Ramos
          </h1>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12 w-full max-w-sm mx-auto sm:max-w-none">
            <Link to="/agendamento" className="w-full sm:w-auto">
              <Button className="w-full bg-emerald-600 text-white hover:bg-emerald-700 py-6 px-10 md:py-7 md:px-12 text-lg md:text-xl font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)] border border-emerald-500/30 backdrop-blur-sm transition-transform duration-200 hover:scale-105">
                AGENDE SEU HORÁRIO
              </Button>
            </Link>
          </div>

          {/* Social Media Buttons */}
          <div
            className="flex flex-wrap gap-8 justify-center items-center pb-1 md:pb-2"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${social.color} p-2 md:p-4 rounded-full shadow-lg border border-white/10 backdrop-blur-sm group transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-110 hover:shadow-xl`}
              >
                <social.icon className={`h-5 w-5 md:h-7 md:w-7`} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Hero;