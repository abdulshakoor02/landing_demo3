'use client';

import { useState } from 'react';

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState('all');

  const caseStudies = [
    {
      id: 1,
      category: 'family',
      title: 'Family Reunification Success',
      client: 'The Martinez Family',
      situation: 'Separated for 3 years due to immigration issues',
      challenge: 'Complex documentation requirements and lengthy processing times',
      approach: 'Comprehensive document preparation and expedited processing strategy',
      timeline: '14 months (vs. typical 24+ months)',
      result: 'Family reunited with permanent residency',
      metrics: '67% faster processing than average',
      testimonial: 'ImmigrationPro made our family whole again. Their expertise cut through the red tape that had kept us apart for years.',
      image: '👨‍👩‍👧‍👦',
    },
    {
      id: 2,
      category: 'work',
      title: 'H-1B Visa Approval',
      client: 'Software Engineer',
      situation: 'Tech professional seeking work visa sponsorship',
      challenge: 'Highly competitive lottery system and strict requirements',
      approach: 'Strategic application timing and comprehensive supporting documentation',
      timeline: '5 months (including lottery wait)',
      result: 'H-1B visa approved on first attempt',
      metrics: '100% success rate in lottery selection',
      testimonial: 'The team navigated the complex H-1B process seamlessly. I got my visa while many colleagues were rejected.',
      image: '💻',
    },
    {
      id: 3,
      category: 'investment',
      title: 'EB-5 Investment Visa',
      client: 'Business Investor',
      situation: 'High-net-worth individual seeking permanent residency through investment',
      challenge: 'Stringent investment requirements and extensive documentation',
      approach: 'Complete investment structuring and compliance management',
      timeline: '18 months (vs. typical 24+ months)',
      result: 'Permanent residency granted through EB-5 program',
      metrics: '25% faster processing than average',
      testimonial: 'The EB-5 process is complex, but ImmigrationPro made it manageable. Their expertise was worth every penny.',
      image: '💰',
    },
    {
      id: 4,
      category: 'asylum',
      title: 'Asylum Case Victory',
      client: 'Refugee Client',
      situation: 'Individual fleeing persecution seeking protection',
      challenge: 'Complex legal requirements and emotional case preparation',
      approach: 'Comprehensive evidence gathering and compassionate legal representation',
      timeline: '12 months',
      result: 'Asylum granted with work authorization',
      metrics: 'Successful against 75% denial rate for similar cases',
      testimonial: 'They gave me hope when I had none. Their dedication to my case saved my life.',
      image: '🛡️',
    },
  ];

  const categories = [
    { id: 'all', name: 'All Cases' },
    { id: 'family', name: 'Family-Based' },
    { id: 'work', name: 'Work Visas' },
    { id: 'investment', name: 'Investment' },
    { id: 'asylum', name: 'Asylum' },
  ];

  const filteredCases = activeFilter === 'all' 
    ? caseStudies 
    : caseStudies.filter(caseStudy => caseStudy.category === activeFilter);

  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Immigration Success Stories
          </h2>
          <p className="text-xl text-text-medium max-w-3xl mx-auto">
            Detailed examples of how we've helped clients achieve their immigration goals
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                activeFilter === category.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-text-dark hover:bg-primary hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCases.map((caseStudy) => (
            <div
              key={caseStudy.id}
              className="bg-white rounded-lg p-6 hover:shadow-xl transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="text-4xl">{caseStudy.image}</div>
                <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                  {caseStudy.category.toUpperCase()}
                </span>
              </div>

              {/* Title and Client */}
              <h3 className="text-xl font-semibold text-text-dark mb-2">
                {caseStudy.title}
              </h3>
              <p className="text-secondary font-medium mb-4">{caseStudy.client}</p>

              {/* Situation */}
              <div className="mb-4">
                <h4 className="font-semibold text-text-dark mb-2">Situation:</h4>
                <p className="text-text-medium">{caseStudy.situation}</p>
              </div>

              {/* Challenge */}
              <div className="mb-4">
                <h4 className="font-semibold text-text-dark mb-2">Challenge:</h4>
                <p className="text-text-medium">{caseStudy.challenge}</p>
              </div>

              {/* Results */}
              <div className="bg-primary bg-opacity-10 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-primary mb-2">Results Achieved:</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-bold text-primary">{caseStudy.timeline}</div>
                    <p className="text-sm text-text-medium">Processing Time</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">{caseStudy.metrics}</div>
                    <p className="text-sm text-text-medium">Success Metric</p>
                  </div>
                </div>
                <p className="text-primary font-semibold mt-2">{caseStudy.result}</p>
              </div>

              {/* Testimonial */}
              <div className="border-t pt-4">
                <p className="text-text-medium italic">"{caseStudy.testimonial}"</p>
              </div>

              {/* CTA */}
              <button className="w-full mt-4 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors">
                Read Full Story
              </button>
            </div>
          ))}
        </div>

        {/* Statistics Summary */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-text-dark mb-8">Our Track Record</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-text-medium">Cases Handled</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
              <p className="text-text-medium">Success Rate</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">67%</div>
              <p className="text-text-medium">Faster Processing</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-text-medium">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}