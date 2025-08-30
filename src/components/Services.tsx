'use client';

import { useState } from 'react';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');

  const serviceCategories = [
    { id: 'all', name: 'All Services' },
    { id: 'work', name: 'Work Visas' },
    { id: 'family', name: 'Family-Based' },
    { id: 'citizenship', name: 'Citizenship' },
    { id: 'student', name: 'Student Visas' },
    { id: 'investment', name: 'Investment' },
    { id: 'asylum', name: 'Asylum & Refugee' },
  ];

  const services = [
    {
      id: 1,
      category: 'work',
      title: 'Visa Applications',
      description: 'Professional assistance with all types of visa applications including H-1B, L-1, O-1, and TN visas.',
      processingTime: '3-6 months',
      icon: '📋',
    },
    {
      id: 2,
      category: 'citizenship',
      title: 'Citizenship Processing',
      description: 'Complete guidance through the naturalization process and citizenship applications.',
      processingTime: '6-12 months',
      icon: '🇺🇸',
    },
    {
      id: 3,
      category: 'family',
      title: 'Family Reunification',
      description: 'Help families reunite through spouse visas, family-based petitions, and K-1 fiancé visas.',
      processingTime: '12-24 months',
      icon: '👨‍👩‍👧‍👦',
    },
    {
      id: 4,
      category: 'work',
      title: 'Work Permits',
      description: 'Assistance with employment authorization documents and work permit renewals.',
      processingTime: '3-5 months',
      icon: '💼',
    },
    {
      id: 5,
      category: 'student',
      title: 'Student Visas',
      description: 'Guidance for F-1, J-1, and M-1 visa applications for educational opportunities.',
      processingTime: '2-4 months',
      icon: '🎓',
    },
    {
      id: 6,
      category: 'work',
      title: 'Legal Representation',
      description: 'Professional legal representation for immigration hearings and complex cases.',
      processingTime: 'Varies',
      icon: '⚖️',
    },
    {
      id: 7,
      category: 'investment',
      title: 'Investment Visas',
      description: 'EB-5 investment-based immigration options and business visa assistance.',
      processingTime: '18-24 months',
      icon: '💰',
    },
    {
      id: 8,
      category: 'asylum',
      title: 'Asylum Applications',
      description: 'Compassionate assistance for asylum seekers and refugee status applications.',
      processingTime: 'Varies',
      icon: '🛡️',
    },
    {
      id: 9,
      category: 'work',
      title: 'Visa Extensions',
      description: 'Help with visa extension applications and status maintenance.',
      processingTime: '2-4 months',
      icon: '⏰',
    },
    {
      id: 10,
      category: 'citizenship',
      title: 'Green Card Processing',
      description: 'Complete assistance with permanent residency and green card applications.',
      processingTime: '12-18 months',
      icon: '🟩',
    },
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(service => service.category === activeCategory);

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Our Immigration Services
          </h2>
          <p className="text-xl text-text-medium max-w-3xl mx-auto">
            Comprehensive solutions for all your immigration needs
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-light-bg text-text-dark hover:bg-primary hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-light-bg rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-text-dark mb-3">
                {service.title}
              </h3>
              <p className="text-text-medium mb-4">
                {service.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-medium">
                  Processing: {service.processingTime}
                </span>
                <button className="text-primary hover:text-secondary font-medium">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="bg-primary text-white px-8 py-4 rounded-lg hover:bg-opacity-90 transition-colors font-medium text-lg inline-block"
          >
            Schedule Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}