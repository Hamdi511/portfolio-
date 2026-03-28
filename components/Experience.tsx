
import React from 'react';

interface Job {
  company: string;
  role: string;
  period: string;
  description: string[];
  color: string;
}

const jobs: Job[] = [
  {
    company: 'LearnyGeeks | Monastir',
    role: 'Stagiaire (PFE) - Chatbot multifonctionnel intelligent',
    period: 'Projet de Fin d’Études',
    description: [
      'Conception et développement d’un chatbot intelligent capable de gérer plusieurs domaines (développement web, marketing, design).',
      'Intégration d’un modèle IA fine-tuné (LoRA/QLoRA) pour la génération de code et de contenu.',
      'Mise en place d’un système RAG basé sur LangChain et Qdrant.',
      'Architecture technique : Frontend Next.js, Backend NestJS + FastAPI, Base de données MongoDB.'
    ],
    color: 'from-blue-600 to-indigo-600'
  },
  {
    company: 'Tradrly | Mahdia',
    role: 'Stagiaire - Chatbot Avocat',
    period: 'Stage technique',
    description: [
      'Développement d’un assistant virtuel juridique alimenté par l’intelligence artificielle pour l’aide aux utilisateurs.',
      'Utilisation de NLTK et spaCy pour le traitement du langage naturel (NLP).',
      'Mise en œuvre de modèles via la bibliothèque Transformers de Hugging Face.'
    ],
    color: 'from-purple-600 to-pink-600'
  },
  {
    company: 'Flesk Consulting | Monastir',
    role: 'Stagiaire - Développeur Web',
    period: 'Stage technique',
    description: [
      'Conception et développement de l’application web SmartFace, basée sur l’IA.',
      'Maîtrise du framework MEAN (MongoDB, Express, Angular, Node.js) et intégration de OpenCV.',
      'Rôle complémentaire de Community Manager : gestion des réseaux sociaux de l’entreprise.'
    ],
    color: 'from-cyan-600 to-teal-600'
  }
];

const Experience: React.FC = () => {
  return (
    <div>
      <div className="mb-16">
        <h2 className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-2">Mon Parcours</h2>
        <h3 className="text-4xl md:text-5xl font-bold">Expériences Professionnelles</h3>
      </div>

      <div className="relative border-l border-white/10 ml-4 md:ml-12 space-y-12 pb-8">
        {jobs.map((job, index) => (
          <div key={index} className="relative pl-10 md:pl-16 group">
            {/* Timeline Dot */}
            <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-gray-950 border-2 border-white/20 transition-all duration-300 group-hover:scale-150 group-hover:border-white`}></div>
            
            <div className="glass p-8 rounded-[2rem] transition-all duration-500 group-hover:translate-x-2 border-white/5 hover:border-white/20">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="text-2xl font-bold text-white mb-1">{job.role}</h4>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-medium text-gray-400">{job.company}</span>
                  </div>
                </div>
                <div className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${job.color} text-white text-xs font-bold whitespace-nowrap`}>
                  {job.period}
                </div>
              </div>
              
              <ul className="space-y-3">
                {job.description.map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-400 leading-relaxed">
                    <span className="text-blue-500 mt-1.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
