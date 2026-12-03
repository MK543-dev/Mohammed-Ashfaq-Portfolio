import { certifications } from '../data/content';
import { CheckCircle } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-navy">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Certifications</h2>
          <p className="text-lg text-gray max-w-3xl mx-auto">Industry-recognized credentials and qualifications</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* CSWIP 3.1 Certificate */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 mb-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              {/* Certificate placeholder */}
              <div className="w-full md:w-1/3">
                <div className="bg-gradient-to-br from-dark-blue to-navy rounded-lg p-6 text-center">
                  <div className="text-white mb-4">
                    <CertificateIcon className="w-12 h-12 mx-auto mb-2" />
                    <h3 className="text-xl font-bold mb-2">CSWIP 3.1</h3>
                    <p className="text-gray text-sm">Certified Welding Inspector</p>
                  </div>
                  <div className="bg-white/10 rounded p-3">
                    <p className="text-xs text-gray/50 mb-1">Certificate</p>
                    <p className="text-white font-mono text-sm">671034</p>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {certifications[0].name}
                </h3>
                <p className="text-lg text-industrial-blue font-medium mb-4">
                  {certifications[0].issuer}
                </p>
                <p className="text-gray mb-4">{certifications[0].licenseNumber && `License Number: ${certifications[0].licenseNumber}`}</p>

                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-gray text-sm">
                    International certification for welding inspection, welding procedures, qualification of welders, and product qualification.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* NDT Level II Certificate */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">NDT Level II Certification</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="text-industrial-blue font-medium mb-3">Certification Areas:</h4>
                <ul className="space-y-2">
                  {certifications[1].certifications?.map((cert, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-industrial-blue mr-2" />
                      <span className="text-gray">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="text-industrial-blue font-medium mb-3">Standard</h4>
                <p className="text-gray text-sm">{certifications[1].note}</p>
                <p className="text-gray text-sm mt-2">
                  Authorized to operate equipment, interpret results, prepare written reports, and direct NDT activities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CertificateIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <line x1="2" y1="8" x2="22" y2="8" />
      <circle cx="12" cy="16" r="2" />
    </svg>
  );
}