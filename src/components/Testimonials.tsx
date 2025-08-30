export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Maria Rodriguez",
      location: "Miami, FL",
      rating: 5,
      story: "After years of struggling with my visa application, ImmigrationPro helped me get my green card approved in just 8 months. Their team was incredibly professional and supportive throughout the entire process.",
      result: "Green Card Approved",
      timeline: "8 months",
    },
    {
      id: 2,
      name: "James Chen",
      location: "San Francisco, CA",
      rating: 5,
      story: "The investment visa process seemed overwhelming, but Michael made it simple and straightforward. We got our EB-5 approval faster than expected and are now permanent residents.",
      result: "EB-5 Visa Approved",
      timeline: "16 months",
    },
    {
      id: 3,
      name: "Sophia Williams",
      location: "Chicago, IL",
      rating: 5,
      story: "Sarah helped reunite our family after 3 years of separation. Her expertise in family-based immigration was invaluable. We're finally together thanks to ImmigrationPro!",
      result: "Family Reunited",
      timeline: "14 months",
    },
    {
      id: 4,
      name: "Ahmed Hassan",
      location: "Houston, TX",
      rating: 5,
      story: "As an international student, the visa process was confusing. The team guided me through every step and helped me secure my F-1 visa with no issues. Highly recommended!",
      result: "Student Visa Approved",
      timeline: "3 months",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Success Stories from Our Clients
          </h2>
          <p className="text-xl text-text-medium max-w-3xl mx-auto">
            Real people, real results in their immigration journey
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-light-bg rounded-lg p-8 hover:shadow-lg transition-shadow"
            >
              {/* Rating Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-lg text-text-dark italic mb-6">
                "{testimonial.story}"
              </p>

              {/* Result Badge */}
              <div className="bg-accent text-white px-4 py-2 rounded-full inline-block mb-4">
                <span className="font-medium">{testimonial.result}</span>
                <span className="ml-2">• {testimonial.timeline}</span>
              </div>

              {/* Client Info */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">{testimonial.name}</h4>
                  <p className="text-text-medium">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
            <p className="text-text-medium">Happy Clients</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
            <p className="text-text-medium">Success Rate</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">15+</div>
            <p className="text-text-medium">Years Experience</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
            <p className="text-text-medium">Client Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}