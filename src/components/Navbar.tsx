import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, Instagram, Youtube } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Sermons', path: '/sermons' },
    { name: 'Ministries', path: '/ministries' },
    { name: 'Events', path: '/events' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-custom shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span
                className={`font-display text-xl md:text-2xl font-semibold tracking-wide transition-colors duration-300 ${
                  isScrolled ? 'text-church-blue' : 'text-white'
                }`}
              >
                HISDAYSPRING
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative font-body text-sm font-medium tracking-wider uppercase transition-colors duration-300 link-underline ${
                    isScrolled
                      ? isActive(link.path)
                        ? 'text-church-blue'
                        : 'text-church-gray-dark hover:text-church-blue'
                      : isActive(link.path)
                      ? 'text-church-gold'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right Section */}
            <div className="hidden lg:flex items-center gap-6">
              {/* Social Icons */}
              <div className="flex items-center gap-3">
                <a
                  href="https://facebook.com/hisdayspring"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors duration-300 ${
                    isScrolled
                      ? 'text-church-gray-dark hover:text-church-blue'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://instagram.com/hisdayspring"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors duration-300 ${
                    isScrolled
                      ? 'text-church-gray-dark hover:text-church-blue'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://youtube.com/hisdayspring"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors duration-300 ${
                    isScrolled
                      ? 'text-church-gray-dark hover:text-church-blue'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Youtube size={18} />
                </a>
              </div>

              {/* CTA Button */}
              <Link
                to="/give"
                className={`px-6 py-2.5 font-body text-sm font-semibold tracking-wider uppercase rounded transition-all duration-300 ${
                  isScrolled
                    ? 'bg-church-blue text-white hover:bg-church-blue-dark hover:shadow-glow'
                    : 'bg-white text-church-blue hover:bg-church-gold hover:text-white'
                }`}
              >
                Give
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors duration-300 ${
                isScrolled ? 'text-church-gray-dark' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full pt-20 pb-8 px-6">
            {/* Mobile Nav Links */}
            <div className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`py-3 px-4 font-body text-lg font-medium rounded transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-church-blue text-white'
                      : 'text-church-gray-dark hover:bg-church-gray-light hover:text-church-blue'
                  }`}
                  style={{
                    animationDelay: `${index * 80}ms`,
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile CTA */}
            <div className="mt-8">
              <Link
                to="/give"
                className="block w-full py-4 bg-church-blue text-white text-center font-body font-semibold tracking-wider uppercase rounded hover:bg-church-blue-dark transition-colors duration-300"
              >
                Give
              </Link>
            </div>

            {/* Mobile Social */}
            <div className="mt-auto flex items-center justify-center gap-6">
              <a
                href="https://facebook.com/hisdayspring"
                target="_blank"
                rel="noopener noreferrer"
                className="text-church-gray-medium hover:text-church-blue transition-colors duration-300"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://instagram.com/hisdayspring"
                target="_blank"
                rel="noopener noreferrer"
                className="text-church-gray-medium hover:text-church-blue transition-colors duration-300"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://youtube.com/hisdayspring"
                target="_blank"
                rel="noopener noreferrer"
                className="text-church-gray-medium hover:text-church-blue transition-colors duration-300"
              >
                <Youtube size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
