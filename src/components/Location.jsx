
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

function Location() {
  return (
    <section className="py-16 md:py-20 px-4 bg-stone-950 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-playfair">
            Nossa Localização
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto mb-6"></div>
          <p className="text-emerald-100/80 text-base md:text-lg max-w-2xl mx-auto font-light">
            Venha nos visitar e conheça nosso espaço acolhedor
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl shadow-xl p-6 md:p-8 space-y-6 md:space-y-8"
          >
            {/* Address Block - Optimized for Mobile */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-900/50 border border-emerald-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-emerald-400 mt-1">
                <MapPin className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Endereço</h3>
                <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed break-words whitespace-normal">
                  Av. Nossa Sra. de Fátima, 1217<br/>
                  Loja 04<br/>
                  Balneário Agenor de Campos<br/>
                  Mongaguá - SP
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-900/50 border border-emerald-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-emerald-400 mt-1">
                <Phone className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Telefone</h3>
                <p className="text-gray-300 font-light text-sm md:text-base">
                  (13) 99655-8690<br />
                  WhatsApp disponível
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-900/50 border border-emerald-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-emerald-400 mt-1">
                <Clock className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Horário</h3>
                <p className="text-gray-300 font-light text-sm md:text-base">
                  Terça - Sexta<br/>
                  8h até 13h<br/><br/>
                  Sábado<br/>
                  9h até 18h
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-900/50 border border-emerald-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-emerald-400 mt-1">
                <Mail className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Email</h3>
                <p className="text-gray-300 font-light text-sm md:text-base break-all">
                  contatorapharamos@gmail.com
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl h-[300px] md:h-[500px] border border-white/10"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3644.276472481067!2d-46.68742272390198!3d-24.02131907908902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce1e0c2f8f8b1b%3A0x7f8f8b1b7f8f8b1b!2sAv.%20Nossa%20Sra.%20de%20F%C3%A1tima%2C%201217%20-%20Balne%C3%A1rio%20Agenor%20de%20Campos%2C%20Mongagu%C3%A1%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1690000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de localização do Rapha Ramos Salão de Beleza"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Location;
