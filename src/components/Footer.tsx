export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Disclaimer', href: '/disclaimer' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'Facebook', href: '#', icon: '📘' },
    { name: 'Twitter', href: '#', icon: '🐦' },
  ];

  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">ImmigrationPro</h3>
            <p className="text-blue-100 mb-4">
              Expert immigration consulting services helping individuals and families 
              navigate the complex immigration process with confidence.
            </p>
            <div className="space-y-2">
              <p className="text-blue-100">+1 (555) 123-4567</p>
              <p className="text-blue-100">info@immigrationpro.com</p>
              <p className="text-blue-100">123 Immigration Avenue, New York, NY 10001</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-blue-100 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-blue-100 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media & Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                  aria-label={social.name}
                >
                  <span className="text-sm">{social.icon}</span>
                </a>
              ))}
            </div>
            
            {/* Newsletter Signup */}
            <div>
              <h5 className="font-semibold mb-2">Stay Updated</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-blue-600 border border-blue-500 rounded-l-lg text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button className="bg-accent px-4 py-2 rounded-r-lg hover:bg-yellow-500 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-100 text-sm">
            © {currentYear} ImmigrationPro. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-blue-100 text-sm">Licensed Immigration Consultants</span>
            <span className="text-blue-100 text-sm">AILA Members</span>
          </div>
        </div>

        {/* Accreditation Badges */}
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <div className="bg-blue-600 px-4 py-2 rounded-lg text-sm">
            🏆 Certified Immigration Specialists
          </div>
          <div className="bg-blue-600 px-4 py-2 rounded-lg text-sm">
            ⭐ 98% Success Rate
          </div>
          <div className="bg-blue-600 px-4 py-2 rounded-lg text-sm">
            🔒 100% Confidential
          </div>
        </div>
      </div>
    </footer>
  );
}