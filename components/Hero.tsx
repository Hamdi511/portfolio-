
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-20">
      {/* Profile Image */}
      <div className="relative mb-8 group">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-white/10 overflow-hidden glass p-1">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop" 
            alt="Hamdi Dhifaoui" 
            className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>

      <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider">
        Junior IT Engineer
      </div>
      
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 tracking-tight leading-tight">
        <span className="text-white">Hamdi</span> <span className="gradient-text">Dhifaoui</span>
      </h1>
      
      <p className="max-w-3xl text-gray-400 text-lg md:text-xl mb-12 leading-relaxed font-light">
        Ingénieur(e) junior en informatique, passionné(e) par la <span className="text-white font-medium">data science</span> et <span className="text-white font-medium">l’intelligence artificielle</span>. 
        Solides compétences en machine learning et deep learning, avec une bonne maîtrise de Python. 
        Motivé(e) par la résolution de problèmes et la contribution à des projets concrets au sein d’un environnement professionnel stimulant.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <a
          href="#projects"
          className="px-8 py-4 bg-white text-black font-semibold rounded-2xl transition-all hover:bg-gray-200 hover:scale-105 active:scale-95 shadow-xl shadow-white/5"
        >
          Voir mes projets
        </a>
        <a
          href="#contact"
          className="px-8 py-4 glass text-white font-semibold rounded-2xl transition-all hover:bg-white/10 hover:scale-105 active:scale-95"
        >
          Me contacter
        </a>
      </div>
    </div>
  );
};

export default Hero;
