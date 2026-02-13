import React from 'react';
import { Instagram, MessageCircle, Video, MapPin, Heart } from 'lucide-react';
function Footer() {
  const currentYear = new Date().getFullYear();
  const socialLinks = [{
    icon: MessageCircle,
    label: 'WhatsApp',
    href: 'https://wa.me/5513996558690'
  }, {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://www.instagram.com/_rapharamos_/'
  }, {
    icon: Video,
    label: 'TikTok',
    href: 'https://www.tiktok.com/@_rapharamos_'
  }, {
    icon: MapPin,
    label: 'Google',
    href: 'https://g.page/r/CaUwn4yVbMwmEBM/review'
  }];
  return <footer className="bg-black text-white py-12 px-4 border-t border-emerald-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <span className="text-3xl font-bold font-playfair block mb-4 text-white">Rapha Ramos</span>
            <p className="text-gray-400 mb-4 font-light">Salão de beleza especializado em tratamentos capilares e serviços de embelezamento.</p>
          </div>

          <div>
            <span className="text-xl font-semibold block mb-4 text-emerald-400">Horário</span>
            <p className="text-gray-400 font-light">
              Segunda à Sábado<br />
              08h às 19h
            </p>
          </div>

          <div>
            <span className="text-xl font-semibold block mb-4 text-emerald-400">Contato</span>
            <p className="text-gray-400 mb-2 font-light">(13) 99655-8690</p>
            <p className="text-gray-400 mb-4 font-light">contatorapharamos@gmail.com</p>
            <div className="flex gap-3">
              {socialLinks.map(social => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 hover:bg-emerald-600 rounded-full flex items-center justify-center transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-110" aria-label={social.label}>
                  <social.icon className="h-5 w-5" />
                </a>)}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
            © {currentYear} Rapha Ramos. Feito com <Heart className="h-4 w-4 text-emerald-500 fill-emerald-500" /> para você
          </p>
        </div>
      </div>
    </footer>;
}
export default Footer;