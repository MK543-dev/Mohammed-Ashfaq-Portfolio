import { education } from '../data/content';

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Education</h2>
          <p className="text-lg text-gray max-w-3xl mx-auto">Academic foundation and qualifications</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">{education.degree}</h3>
                <p className="text-lg text-industrial-blue font-medium">{education.institution}</p>
              </div>
              <div className="mt-4 md:mt-0">
                <span className="text-sm text-gray px-3 py-1 bg-navy rounded-full">
                  {education.period}
                </span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="text-gray">
                Specialized mechanical engineering education with focus on practical application in industrial settings.
                Completed rigorous technical curriculum including welding technology, materials science, and quality assurance principles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}