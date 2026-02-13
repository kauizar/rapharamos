import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Star } from 'lucide-react';

function HairTherapy() {
  return (
    // Set top padding to 0 for mobile to remove space, and kept md:pt-0 for consistency
    <section id="terapia" className="pt-0 pb-12 md:pb-20 px-4 bg-gradient-to-b from-stone-950 to-emerald-950/30 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-16 mt-4 md:mt-0"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-playfair">
            Terapia Capilar
          </h2>
          <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto mb-4 md:mb-6"></div>
          <p className="text-emerald-100/80 text-sm md:text-lg max-w-xl mx-auto font-light leading-relaxed">
            Tratamento exclusivo para recuperação e revitalização dos seus cabelos
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-1 lg:order-1"
          >
            <div className="absolute -inset-2 md:-inset-4 bg-gradient-to-r from-emerald-500/20 to-teal-400/20 rounded-3xl opacity-30 blur-xl"></div>
            
            {/* Wrapper div to handle the dark overlay for lower exposure/brightness */}
            <div className="relative rounded-xl md:rounded-2xl shadow-2xl overflow-hidden border border-white/10 w-full h-[250px] sm:h-[350px] md:h-[500px]">
              <img
                src="https://horizons-cdn.hostinger.com/616b29e3-fe59-4702-b909-ef283fc9b777/6a5172c814161ac22029beb2296c7889.jpg"
                alt="Terapia capilar profissional"
                className="w-full h-full object-cover"
              />
              {/* Dark overlay to reduce "exposure"/brightness as requested */}
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 order-2 lg:order-2"
          >
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-start gap-3 md:gap-4 bg-white/5 p-3 rounded-lg md:bg-transparent md:p-0">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 border border-emerald-500/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-1 md:mb-2">Diagnóstico</h3>
                  <p className="text-gray-300 font-light text-sm md:text-base leading-snug">
                    Análise profunda do couro cabeludo e fios para identificar necessidades.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4 bg-white/5 p-3 rounded-lg md:bg-transparent md:p-0">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 border border-emerald-500/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="h-5 w-5 md:h-6 md:w-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-1 md:mb-2">Produtos Premium</h3>
                  <p className="text-gray-300 font-light text-sm md:text-base leading-snug">
                    Ativos poderosos que promovem a recuperação intensiva.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4 bg-white/5 p-3 rounded-lg md:bg-transparent md:p-0">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 border border-emerald-500/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <Star className="h-5 w-5 md:h-6 md:w-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-1 md:mb-2">Resultados</h3>
                  <p className="text-gray-300 font-light text-sm md:text-base leading-snug">
                    Brilho, maciez e força renovados desde a primeira sessão.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-xl p-5 md:p-6 text-white mt-4 md:mt-6">
              <h3 className="text-xl md:text-2xl font-bold mb-2 font-playfair text-emerald-400">Tratamento Completo</h3>
              <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed">
                Ideal para cabelos danificados, ressecados ou com química. Inclui limpeza profunda, hidratação e reconstrução.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HairTherapy;