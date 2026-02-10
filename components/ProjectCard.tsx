
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  layout?: 'grid' | 'list';
  onBookmark: (id: string, e: React.MouseEvent) => void;
  onDetail: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, layout = 'grid', onBookmark, onDetail }) => {
  const isGrid = layout === 'grid';

  return (
    <article 
      onClick={() => onDetail(project)}
      className={`group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-border-light dark:border-slate-800 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 cursor-pointer flex ${isGrid ? 'flex-col' : 'flex-col sm:flex-row'}`}>
      <div className={`relative overflow-hidden ${isGrid ? 'aspect-[4/3] w-full' : 'aspect-video sm:aspect-auto w-full sm:w-2/5'}`}>
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-slate-800 dark:text-slate-200 border border-white/50 dark:border-slate-700 shadow-sm uppercase tracking-wider">
          {project.category}
        </div>
        {project.isAiRecommended && (
           <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-md text-white px-2 py-1 rounded text-[10px] font-bold shadow-sm uppercase">
            AI Recommended
          </div>
        )}
        <div 
          onClick={(e) => onBookmark(project.id, e)}
          className={`absolute bottom-3 right-3 rounded-full p-1.5 shadow-lg transition-all duration-300 ${project.isBookmarked ? 'bg-primary text-white opacity-100 translate-y-0' : 'bg-white dark:bg-slate-800 text-primary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0'}`}
        >
          <span className={`material-symbols-outlined text-sm block ${project.isBookmarked ? 'material-symbols-filled' : ''}`}>bookmark</span>
        </div>
      </div>

      <div className={`p-5 flex flex-col flex-1 gap-2 ${!isGrid && 'justify-center'}`}>
        <div className="flex items-center justify-between mb-1">
          {project.status && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
              project.status === 'Completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
              project.status === 'In Progress' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
            }`}>
              {project.status}
            </span>
          )}
          <div className="flex items-center gap-1 text-accent-yellow ml-auto">
            <span className="material-symbols-outlined text-sm material-symbols-filled">star</span>
            <span className="text-xs font-bold text-text-main dark:text-white">{project.rating}</span>
          </div>
        </div>

        <h3 className="text-text-main dark:text-white text-lg font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
          {project.title}
        </h3>
        <p className="text-text-secondary dark:text-slate-400 text-sm leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {project.author && (
          <div className="flex items-center gap-2 mt-2">
            <span className="material-symbols-outlined text-sm text-slate-500">account_circle</span>
            <span className="text-xs font-medium text-text-main dark:text-slate-300">{project.author}</span>
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-slate-50 dark:border-slate-800 flex items-center text-[11px] text-text-secondary dark:text-slate-400">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">schedule</span>
            {project.readTime}
          </span>
          <span className="ml-auto flex items-center gap-1 group-hover:text-primary transition-colors font-bold">
            Detaylar <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
