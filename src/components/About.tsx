export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-blue/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-lg text-gray max-w-3xl mx-auto">A brief introduction to my professional journey</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Professional Overview</h3>

            <p className="text-gray leading-relaxed mb-6">
              I am a dedicated Mechanical Engineering professional with over six years of specialized experience
              in welding and piping quality control within the demanding environments of Oil & Gas and Petrochemical industries.
              My career spans critical industrial construction projects, shutdowns, and turnarounds across Saudi Arabia.
            </p>

            <p className="text-gray leading-relaxed mb-6">
              My expertise covers comprehensive quality assurance including weld joint inspection, piping fit-up
              verification, Non-Destructive Testing (NDT) coordination, and quality documentation management.
              I am proficient in inspection test reports, Non-Conformance Reports (NCR), and quality dossier preparation
              for major industrial projects.
            </p>

            <p className="text-gray leading-relaxed">
              I hold CSWIP 3.1 certification as a Certified Welding Inspector and NDT Level II certification
              across multiple testing methods (RT, UT, MT, PT, VT), ensuring compliance with international quality
              standards for critical industrial applications.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}