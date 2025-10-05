import React from 'react';
import Image from 'next/image';

export function ProjectCard({ project }: { project: any }) {
  return (
    <div className="bg-primary-default/10 rounded-xl group hover:bg-primary-default transition-all duration-300 overflow-hidden">
      {/* Imagen */}
      <div className="w-full h-[320px] flex justify-center items-center overflow-hidden">
        <Image
          className="w-full h-full object-cover"
          src={project.image}
          alt={project.imageAlt}
          priority
          width={700}
          height={640}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
      </div>
      
      {/* Contenido */}
      <div className="p-6 h-[160px] flex flex-col justify-center items-center text-center">
        <h3 className="text-primary-default group-hover:text-white font-semibold uppercase text-lg tracking-[5px] mb-4">
          {project.title}
        </h3>
        <p className="text-black group-hover:text-white text-sm leading-relaxed max-w-[250px]">
          {project.description}
        </p>
        {project.link && (
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary-default group-hover:text-white font-medium underline hover:no-underline transition-all duration-300 mt-3"
          >
            Ver sitio web
          </a>
        )}
      </div>
    </div>
  );
}
