import { professionalExperience } from '../data/content';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Professional Experience</h2>
          <p className="text-lg text-gray max-w-3xl mx-auto">Chronological career timeline</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {professionalExperience.map((job, index) => (
            <div key={index} className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-12 w-px h-full bg-steel-blue/30"></div>

              {/* Timeline dot */}
              <div className="absolute left-6 top-10 w-4 h-4 bg-industrial-blue rounded-full border-2 border-navy shadow-lg"></div>

              {/* Content */}
              <div className="ml-24 bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{job.company} - {job.project}</h3>
                    <p className="text-industrial-blue font-medium">{job.position}</p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="text-sm text-gray px-3 py-1 bg-navy rounded-full">
                      {job.period}
                    </span>
                  </div>
                </div>

                <div className="text-gray text-sm mb-2">
                  <span className="text-gray/70">Client: </span>
                  <span className="text-white">{job.client}</span>
                </div>

                <ul className="list-disc list-inside text-gray space-y-2">
                  {job.roles.map((role, roleIndex) => (
                    <li key={roleIndex} className="text-gray/90">{role}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}