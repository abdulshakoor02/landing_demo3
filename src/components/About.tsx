export default function About() {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Lead Immigration Attorney',
      experience: '15+ years',
      credentials: 'JD, LLM in Immigration Law',
      bio: 'Specializes in complex immigration cases with a focus on family reunification and asylum applications.',
    },
    {
      name: 'Michael Chen',
      role: 'Senior Immigration Consultant',
      experience: '12+ years',
      credentials: 'Certified Immigration Consultant',
      bio: 'Expert in employment-based visas and investment immigration programs.',
    },
    {
      name: 'Elena Rodriguez',
      role: 'Client Success Manager',
      experience: '8+ years',
      credentials: 'MA in International Relations',
      bio: 'Dedicated to ensuring smooth client experiences throughout the immigration process.',
    },
  ];

  const certifications = [
    'American Immigration Lawyers Association (AILA)',
    'State Bar Certified Immigration Specialist',
    'Department of Justice Accredited Representative',
    'National Association of Immigration Consultants',
  ];

  return (
    <section id="about" className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Our Immigration Expertise
          </h2>
          <p className="text-xl text-text-medium max-w-3xl mx-auto">
            Decades of experience helping families achieve their immigration goals
          </p>
        </div>

        {/* Company Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-text-dark mb-6">Our Mission</h3>
            <p className="text-lg text-text-medium mb-6">
              At ImmigrationPro, we believe that everyone deserves the opportunity to build 
              a better life through legal immigration. Our mission is to provide expert, 
              compassionate guidance through every step of the immigration process.
            </p>
            <p className="text-lg text-text-medium">
              With over 15 years of combined experience, we've helped hundreds of families 
              and individuals navigate the complex immigration system successfully. We pride 
              ourselves on our personalized approach and unwavering commitment to our clients' success.
            </p>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold text-text-dark mb-6">Why Choose Us?</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-primary text-white p-2 rounded-full mr-4">
                  <span className="text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">98% Success Rate</h4>
                  <p className="text-text-medium">Proven track record of successful applications</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-primary text-white p-2 rounded-full mr-4">
                  <span className="text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Personalized Service</h4>
                  <p className="text-text-medium">Dedicated case manager for each client</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-primary text-white p-2 rounded-full mr-4">
                  <span className="text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">24/7 Support</h4>
                  <p className="text-text-medium">Round-the-clock assistance for urgent matters</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-primary text-white p-2 rounded-full mr-4">
                  <span className="text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Transparent Pricing</h4>
                  <p className="text-text-medium">No hidden fees, clear cost breakdown</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-text-dark mb-8 text-center">
            Meet Our Expert Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-primary rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl">
                  {member.name.charAt(0)}
                </div>
                <h4 className="text-xl font-semibold text-text-dark mb-2">
                  {member.name}
                </h4>
                <p className="text-secondary font-medium mb-2">{member.role}</p>
                <p className="text-text-medium mb-2">{member.experience} Experience</p>
                <p className="text-sm text-text-medium mb-3">{member.credentials}</p>
                <p className="text-text-medium text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Memberships */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-text-dark mb-8">
            Professional Certifications & Memberships
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold">✓</span>
                </div>
                <p className="text-text-dark font-medium">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}