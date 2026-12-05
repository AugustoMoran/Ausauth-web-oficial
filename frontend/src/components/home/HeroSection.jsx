import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Rocket, Code, Laptop } from 'lucide-react';

const MotionLink = motion(Link);

const HeroSection = () => {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-[#090909] px-4 pt-16 text-white sm:px-6">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#F97316]/[0.07] blur-[128px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-white/[0.03] blur-[128px]"></div>
      </div>

      <div className="container mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#F97316] text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-50"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F97316]"></span>
            </span>
            Innovación en cada línea de código
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 sm:mb-8 leading-tight">
            Desarrollamos <span className="text-[#F97316] italic">software</span>, aplicaciones y experiencias digitales.
          </h1>
          
          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-zinc-400 mb-8 sm:mb-10 leading-relaxed">
            Construimos páginas web, ecommerce, sistemas de gestión y aplicaciones personalizadas para empresas y emprendedores que buscan liderar el futuro digital.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MotionLink
              to="/proyectos"
              whileHover={{ y: -2, boxShadow: '0 10px 28px rgba(249, 115, 22, 0.2)' }}
              whileTap={{ scale: 0.97 }}
              className="min-h-12 px-7 py-3 bg-[#F97316] text-black font-semibold rounded-full hover:bg-[#fb923c] transition-all flex items-center justify-center gap-2 group"
            >
              Ver Proyectos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </MotionLink>
            <MotionLink
              to="/presupuesto"
              whileHover={{ y: -2, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.97 }}
              className="min-h-12 px-7 py-3 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:border-white/20 transition-all flex items-center justify-center gap-2"
            >
              Solicitar Presupuesto
              <ArrowUpRight className="w-4 h-4" />
            </MotionLink>
          </div>
        </motion.div>

        {/* Floating Icons/Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-10 opacity-20 hidden lg:block"
          >
            <Code className="w-16 h-16 text-[#F97316]" />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 right-10 opacity-20 hidden lg:block"
          >
            <Rocket className="w-20 h-20 text-zinc-300" />
          </motion.div>
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-20 opacity-10 hidden lg:block"
          >
            <Laptop className="w-32 h-32 text-[#F97316]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
