import { projectExperience } from '../data/content';

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Project Experience</h2>
          <p className="text-lg text-gray max-w-3xl mx-auto">Notable industrial projects I've contributed to</p>
        </div>

        <div className="max-w-6xl mx-auto space-y-16">
          {projectExperience.map((project, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:bg-white/10 transition-colors">
              <div className="md:flex">
                {/* Project image placeholder */}
                <div className="md:w-1/3 bg-gradient-to-br from-navy to-dark-blue flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="w-24 h-24 bg-industrial-blue/20 rounded-full flex items-center justify-center mb-4">
                      <BuildIcon className="w-12 h-12 text-industrial-blue" />
                    </div>
                    <div className="text-white font-semibold">{project.year}</div>
                  </div>
                </div>

                {/* Project content */}
                <div className="p-8 md:w-2/3">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-xs font-bold px-3 py-1 bg-industrial-blue/20 text-industrial-blue rounded-full">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-industrial-blue font-medium mb-3">{project.client}</p>
                  <p className="text-gray mb-6">{project.description}</p>

                  <div className="text-sm text-gray/70 italic">
                    {project.imageLabel}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuildIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11V9l-2-2H4l-2 2v2m0 4h18l-2 2v2m-2 0H4l2-2H20" />
    </svg>
  );
}