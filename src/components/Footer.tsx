import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Sermons', path: '/sermons' },
    { name: 'Events', path: '/events' },
    { name: 'Ministries', path: '/ministries' },
    { name: 'Give', path: '/give' },
  ];

  const resourceLinks = [
    { name: 'Prayer Request', path: '/contact' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Plan Your Visit', path: '/plan-your-visit' },
    { name: 'FAQs', path: '/plan-your-visit' },
  ];

  const serviceTimes = [
    { day: 'Sunday (Ipaja)', time: '8:00 AM & 10:00 AM' },
    { day: 'Tuesday', time: 'Hour of Revelation 7:00 AM' },
    { day: 'Wednesday', time: 'Word & Communion 6:30 PM' },
  ];

  return (
    <footer className="bg-gradient-to-b from-church-blue-dark to-black text-white">
      {/* Main Footer */}
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1: About */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="font-display text-2xl font-semibold tracking-wide text-white">
                HISDAYSPRING
              </span>
            </Link>
            <p className="text-white/70 font-body text-sm leading-relaxed mb-6">
              Raising holy, healthy and wealthy people with a sense of dominion and world 
              evangelism by the power of the Holy Spirit.
            </p>
            
            {/* Service Times */}
            <div className="space-y-2">
              <h4 className="font-body font-semibold text-sm tracking-wider uppercase text-church-gold mb-3">
                Service Times
              </h4>
              {serviceTimes.map((service) => (
                <div key={service.day} className="flex justify-between text-sm">
                  <span className="text-white/60">{service.day}</span>
                  <span className="text-white/90">{service.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-wider uppercase text-church-gold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center text-white/70 hover:text-white transition-colors duration-300"
                  >
                    <ChevronRight size={14} className="mr-2 text-church-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="font-body text-sm">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-wider uppercase text-church-gold mb-6">
              Resources
            </h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center text-white/70 hover:text-white transition-colors duration-300"
                  >
                    <ChevronRight size={14} className="mr-2 text-church-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="font-body text-sm">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-wider uppercase text-church-gold mb-6">
              Connect With Us
            </h4>
            
            {/* Contact Info */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-church-gold mt-0.5 flex-shrink-0" />
                <span className="text-white/70 font-body text-sm">
                  Plot 200, 21 Road Beside Faith Academy<br />
                  Gate B/stop, Gowon Estate, Ipaja, Lagos
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-church-gold flex-shrink-0" />
                <a href="tel:+2349066192155" className="text-white/70 hover:text-white font-body text-sm transition-colors duration-300">
                  +234 906 619 2155
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-church-gold flex-shrink-0" />
                <a href="mailto:hello@hisdayspring.org" className="text-white/70 hover:text-white font-body text-sm transition-colors duration-300">
                  hello@hisdayspring.org
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com/hisdayspring"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-church-gold hover:text-white transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com/hisdayspring"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-church-gold hover:text-white transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://youtube.com/hisdayspring"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-church-gold hover:text-white transition-all duration-300"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 font-body text-sm text-center md:text-left">
              © {new Date().getFullYear()} HISDAYSPRING Evangelical Ministries International. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/" className="text-white/50 hover:text-white font-body text-sm transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/" className="text-white/50 hover:text-white font-body text-sm transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
