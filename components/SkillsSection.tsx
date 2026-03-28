
import React from 'react';
import { Skill } from '../types';

const skills: Skill[] = [
  { name: 'Python (ML/DL)', level: 92, category: 'AI' },
  { name: 'Machine Learning', level: 88, category: 'AI' },
  { name: 'Deep Learning', level: 85, category: 'AI' },
  { name: 'NLP & LLMs', level: 80, category: 'AI' },
  { name: 'Next.js / React', level: 75, category: 'Frontend' },
  { name: 'NestJS / FastAPI', level: 70, category: 'Backend' },
  { name: 'MongoDB / Qdrant', level: 78, category: 'Tools' },
  { name: 'LangChain', level: 75, category: 'Tools' },
];

const SkillsSection: React.FC = () => {
  const categories = ['AI', 'Frontend', 'Backend', 'Tools'] as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-2">Expertise</h2>
        <h3 className="text-4xl md:text-5xl font-bold mb-6">Compétences Techniques</h3>
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          Je me concentre sur l'intersection du développement logiciel et de l'intelligence artificielle, 
          avec une expertise particulière dans le traitement du langage naturel et les systèmes de recommandation.
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="p-6 glass rounded-2xl flex-1 min-w-[150px]">
            <div className="text-3xl font-bold text-white mb-1">3+</div>
            <div className="text-sm text-gray-500 uppercase font-bold tracking-tighter">Stages Clés</div>
          </div>
          <div className="p-6 glass rounded-2xl flex-1 min-w-[150px]">
            <div className="text-3xl font-bold text-white mb-1">IA</div>
            <div className="text-sm text-gray-500 uppercase font-bold tracking-tighter">Spécialisation</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {categories.map((category) => (
          <div key={category}>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">{category}</h4>
            <div className="space-y-4">
              {skills
                .filter((s) => s.category === category)
                .map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsSection;
