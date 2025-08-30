'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    goal: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', country: '', goal: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Start Your Immigration Journey Today
          </h2>
          <p className="text-xl text-text-medium max-w-3xl mx-auto">
            Schedule a free consultation to discuss your specific needs
          </p>
          <p className="text-text-medium mt-4">
            We respond to all inquiries within 24 hours. Your information is completely confidential.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-dark mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-dark mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text-dark mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Country of Interest */}
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-text-dark mb-2">
                  Country of Interest *
                </label>
                <select
                  id="country"
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select a country</option>
                  <option value="usa">United States</option>
                  <option value="canada">Canada</option>
                  <option value="uk">United Kingdom</option>
                  <option value="australia">Australia</option>
                  <option value="germany">Germany</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Immigration Goal */}
              <div>
                <label htmlFor="goal" className="block text-sm font-medium text-text-dark mb-2">
                  Immigration Goal *
                </label>
                <select
                  id="goal"
                  name="goal"
                  required
                  value={formData.goal}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select your goal</option>
                  <option value="work">Work Visa</option>
                  <option value="family">Family Reunification</option>
                  <option value="citizenship">Citizenship</option>
                  <option value="student">Student Visa</option>
                  <option value="investment">Investment Visa</option>
                  <option value="asylum">Asylum/Refugee</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-dark mb-2">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Tell us about your situation and goals..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-primary text-white py-4 px-6 rounded-lg hover:bg-opacity-90 transition-colors font-medium text-lg"
              >
                Schedule Free Consultation
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-text-dark mb-6">Contact Information</h3>
              
              {/* Phone */}
              <div className="flex items-start mb-6">
                <div className="bg-primary text-white p-3 rounded-full mr-4">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Phone</h4>
                  <p className="text-text-medium">+1 (555) 123-4567</p>
                  <p className="text-sm text-text-medium">24/7 availability for urgent matters</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start mb-6">
                <div className="bg-primary text-white p-3 rounded-full mr-4">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Email</h4>
                  <p className="text-text-medium">info@immigrationpro.com</p>
                  <p className="text-sm text-text-medium">Response within 24 hours</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start mb-6">
                <div className="bg-primary text-white p-3 rounded-full mr-4">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Office</h4>
                  <p className="text-text-medium">123 Immigration Avenue</p>
                  <p className="text-text-medium">New York, NY 10001</p>
                  <p className="text-sm text-text-medium">By appointment only</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start">
                <div className="bg-primary text-white p-3 rounded-full mr-4">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Business Hours</h4>
                  <p className="text-text-medium">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="text-text-medium">Saturday: 10:00 AM - 4:00 PM</p>
                  <p className="text-text-medium">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-lg p-8 text-center">
              <div className="text-4xl mb-4">🗺️</div>
              <h4 className="font-semibold text-text-dark mb-2">Office Location</h4>
              <p className="text-text-medium">Interactive map showing our office location</p>
              <p className="text-sm text-text-medium mt-2">(Google Maps integration would go here)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}