export default function Hero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-dark mb-6">
            Navigate Immigration
            <span className="block text-primary">Complexities with Confidence</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-text-medium mb-8 max-w-3xl mx-auto">
            Expert guidance for visa applications, citizenship, and relocation services
          </p>
          
          {/* Body Text */}
          <p className="text-lg text-text-medium mb-10 max-w-2xl mx-auto">
            Our experienced team provides personalized immigration solutions with 
            a 98% success rate. Let us handle the complexities while you focus on 
            your new beginning.
          </p>
          
          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Primary CTA */}
            <a
              href="#contact"
              className="bg-primary text-white px-8 py-4 rounded-lg hover:bg-opacity-90 transition-colors font-medium text-lg shadow-lg hover:shadow-xl"
            >
              Schedule Free Consultation
            </a>
            
            {/* Secondary CTA */}
            <a
              href="#services"
              className="border-2 border-primary text-primary px-8 py-4 rounded-lg hover:bg-primary hover:text-white transition-colors font-medium text-lg"
            >
              Learn More About Services
            </a>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">98%</div>
              <p className="text-text-medium">Success Rate</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <p className="text-text-medium">Clients Served</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <p className="text-text-medium">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}