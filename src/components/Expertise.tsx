import { technicalExpertise } from '../data/content';

const categoryLabels = {
  weldingInspection: 'Welding Inspection',
  pipingInspection: 'Piping Inspection',
  qualityControl: 'Quality Control',
  technicalDocumentation: 'Technical Documentation',
  ndtTesting: 'NDT & Testing',
};

export default function Expertise() {
  return (
    <section id="expertise" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-blue/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Expertise</h2>
          <p className="text-lg text-gray max-w-3xl mx-auto">Comprehensive skill set for industrial quality assurance</p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(technicalExpertise).map(([category, skills]) => (
            <div key={category} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
              <h3 className="text-lg font-bold text-industrial-blue mb-4 flex items-center">
                <CodeIcon className="w-5 h-5 mr-2" />
                {categoryLabels[category as keyof typeof categoryLabels]}
              </h3>
              <ul className="space-y-3">
                {skills.map((skill, index) => (
                  <li key={index} className="flex items-start">
                    <CheckIcon className="w-4 h-4 text-industrial-blue mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-gray text-sm">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CodeIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
      <rect x="4" y="9" width="16" height="6" rx="2" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}