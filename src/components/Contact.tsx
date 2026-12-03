import { professionalInfo } from '../data/content';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Let's Connect Professionally</h2>
          <p className="text-lg text-gray max-w-3xl mx-auto">Reach out for project inquiries, collaboration opportunities, or questions about my experience</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MailIcon className="w-6 h-6 text-industrial-blue mr-4" />
                    <div>
                      <p className="text-sm text-gray/70">Email</p>
                      <a href={`mailto:${professionalInfo.email}`} className="text-white hover:text-industrial-blue transition-colors break-all">
                        {professionalInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <PhoneIcon className="w-6 h-6 text-industrial-blue mr-4" />
                    <div>
                      <p className="text-sm text-gray/70">Phone</p>
                      <a href={`tel:${professionalInfo.phone}`} className="text-white hover:text-industrial-blue transition-colors">
                        {professionalInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <LocationIcon className="w-6 h-6 text-industrial-blue mr-4" />
                    <div>
                      <p className="text-sm text-gray/70">Location</p>
                      <p className="text-white">{professionalInfo.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <a
                    href="/resume/Resume.pdf"
                    download="Mohammed_Ashfaq_Resume.pdf"
                    className="flex items-center text-white hover:text-industrial-blue transition-colors"
                  >
                    <FileTextIcon className="w-5 h-5 mr-3" />
                    Download Full Resume (PDF)
                  </a>
                  <a
                    href="mailto:ashfaq.m2994@gmail.com?subject=Portfolio Inquiry"
                    className="flex items-center text-white hover:text-industrial-blue transition-colors"
                  >
                    <MailIcon className="w-5 h-5 mr-3" />
                    Email Me Directly
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form - mailto alternative */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>
              <p className="text-gray text-sm mb-4">
                For professional inquiries, you can email me directly at{' '}
                <a href={`mailto:${professionalInfo.email}?subject=Portfolio%20Inquiry`} className="text-industrial-blue hover:underline break-all">
                  {professionalInfo.email}
                </a>
              </p>

              <div className="bg-navy/30 rounded-lg p-4 text-center">
                <p className="text-gray text-sm mb-2">Pre-filled email subject:</p>
                <code className="bg-white/10 px-3 py-2 rounded text-industrial-blue">
                  Portfolio Inquiry
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-4-3 19.42 19.42 0 0 1-4 3 19.79 19.79 0 0 1-8.63 3.07a2 2 0 0 1-2.18-2v-3c0-1.25.5-2.46 1.28-3.41A19.42 19.42 0 0 1 2 8.36a19.79 19.79 0 0 1 3.07-8.63A2 2 0 0 1 15.09 2a19.42 19.42 0 0 1 3 1.28 19.79 19.79 0 0 1 3.07 3.07A19.42 19.42 0 0 1 22 8.36a19.79 19.79 0 0 1-3.07 8.63A19.42 19.42 0 0 1 15.09 18z" />
    </svg>
  );
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0-4.41-3.59-8-8-8S5 5.59 5 10c0 3.27 2.22 6.07 5.26 8.26L11 19l4-1.74C16.78 16.07 19 13.27 19 10z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function FileTextIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}