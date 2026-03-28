
import React from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'TreeHealth - Détection des maladies agricoles',
    description: 'Application web pour l’agriculture utilisant l’IA pour détecter automatiquement les maladies des cultures à partir d\'images.',
    tags: ['TensorFlow', 'YOLO', 'Faster R-CNN', 'Computer Vision'],
    imageUrl: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=800&auto=format&fit=crop',
    link: '#',
  },
  {
    id: '2',
    title: 'Segmentation de Tumeurs Cérébrales',
    description: 'Modèle de segmentation d’IRM 3D utilisant l’architecture MASK R-CNN pour améliorer la précision du diagnostic clinique.',
    tags: ['TensorFlow/Keras', 'MONAI', 'Deep Learning', 'Imagerie Médicale'],
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800&auto=format&fit=crop',
    link: '#',
  },
  {
    id: '3',
    title: 'Pipeline de Classification ML & API',
    description: 'Modèles hybrides (Neural Network, Random Forest, Gradient Boosting) déployés via une API FastAPI asynchrone avec monitoring Swagger.',
    tags: ['Scikit-learn', 'FastAPI', 'AsyncIO', 'REST API'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    link: '#',
  },
];

const Projects: React.FC = () => {
  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h2 className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-2">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-bold">Projets Phares</h3>
        </div>
        <p className="max-w-md text-gray-400 text-right">
          Une sélection de mes travaux techniques en intelligence artificielle et développement de modèles de machine learning.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group relative overflow-hidden rounded-3xl bg-gray-900 border border-white/5 transition-all hover:border-blue-500/30">
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60 group-hover:opacity-100"
              />
            </div>
            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-gray-300 uppercase">
                    {tag}
                  </span>
                ))}
              </div>
              <h4 className="text-xl font-bold mb-3 transition-colors group-hover:text-blue-400">{project.title}</h4>
              <p className="text-gray-400 text-sm mb-6 line-clamp-3">{project.description}</p>
              <a href={project.link} className="inline-flex items-center text-sm font-bold text-white group/link">
                En savoir plus 
                <svg className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
