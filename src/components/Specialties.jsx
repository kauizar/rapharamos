
import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Paintbrush, Wind, Droplets, Star, Crown } from 'lucide-react';

const specialties = [
  { icon: Scissors, title: 'Cortes Modernos' },
  { icon: Paintbrush, title: 'Coloração' },
  { icon: Wind, title: 'Escova Profissional' },
  { icon: Droplets, title: 'Hidratação' },
  { icon: Sparkles, title: 'Progressiva' },
  { icon: Star, title: 'Botox Capilar' },
  { icon: Crown, title: 'Sobrancelha' }
];

function Specialties() {
  return (
    <section className="py-16 md:py-20 px-4 bg-stone-950 text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600/30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal-600/30 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-playfair">
            Nossas Especialidades
          </h2>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {specialties.map((specialty, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderColor: 'rgba(16, 185, 129, 0.5)'
              }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center justify-center gap-3 border border-white/10 cursor-pointer transition-all duration-300 group min-h-[120px] md:min-h-[140px]"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-emerald-900/30 group-hover:bg-emerald-500/20 flex items-center justify-center transition-colors duration-300 border border-emerald-500/20">
                <specialty.icon className="h-5 w-5 md:h-6 md:w-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
              </div>
              <h3 className="text-sm md:text-base font-medium text-gray-200 group-hover:text-white text-center transition-colors">
                {specialty.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specialties;
