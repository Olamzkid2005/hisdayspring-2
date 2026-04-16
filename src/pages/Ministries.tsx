import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { Users, Music, BookOpen, Globe, HandHeart, Baby, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const Ministries = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ministries-animate', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, []);

  const ministries = [
    {
      id: 'discovery',
      name: 'Discovery for Youths',
      description: 'Building strong relationships with foundation in the Word of God, empowering young people to discover their identity in Christ.',
      image: '/images/ministry-youth.jpg',
      icon: Users,
      schedule: 'Weekly Meetings',
      ages: 'Youths & Young Adults',
      features: [
        'Biblical foundation teaching',
        'Strong relationship building',
        'Youth empowerment programs',
        'Singles and young couples outreach',
      ],
    },
    {
      id: 'women',
      name: 'Women Program',
      description: 'Empowering women in faith and community, providing spiritual growth and meaningful connections.',
      image: '/images/ministry-children.jpg',
      icon: HandHeart,
      schedule: 'Regular Meetings',
      ages: 'All Women',
      features: [
        'Spiritual growth sessions',
        'Community empowerment',
        'Faith-based fellowship',
        'Mentorship programs',
      ],
    },
    {
      id: 'membership',
      name: 'Membership Classes',
      description: 'Growing through structured spiritual development through our comprehensive membership classes.',
      image: '/images/ministry-smallgroups.jpg',
      icon: BookOpen,
      schedule: 'Scheduled Sessions',
      ages: 'All Ages',
      features: [
        'Class 100: Foundations',
        'Class 200: Spiritual Growth',
        'Class 300: Leadership Development',
        'Structured spiritual development',
      ],
    },
    {
      id: 'worship',
      name: 'Worship & Praise',
      description: 'Leading others into God\'s presence through passionate worship and excellence in praise.',
      image: '/images/ministry-worship.jpg',
      icon: Music,
      schedule: 'During Services & Rehearsals',
      ages: 'All Ages Welcome',
      features: [
        'Praise and worship team',
        'Leading congregation into God\'s presence',
        'Musical excellence',
        'Spirit-filled worship experiences',
      ],
    },
  ];

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-church-blue-dark">
        <div className="container-custom text-center">
          <span className="ministries-animate text-eyebrow text-church-gold mb-4 block">Get Connected</span>
          <h1 className="ministries-animate text-4xl md:text-5xl lg:text-6xl font-display text-white leading-tight max-w-4xl mx-auto mb-6">
            Our Ministries
          </h1>
          <p className="ministries-animate text-lg md:text-xl text-white/80 font-body max-w-2xl mx-auto">
            Discover your place to grow, serve, and connect. There's a ministry for everyone at HISDAYSPRING.
          </p>
        </div>
      </section>

      {/* Ministries Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="ministries-animate text-eyebrow mb-4 block">Find Your Place</span>
            <h2 className="ministries-animate text-headline mb-4">Something for Everyone</h2>
            <p className="ministries-animate text-subheadline">
              Whether you're looking to grow in your faith, serve others, or build meaningful 
              relationships, we have a ministry that's right for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ministries.map((ministry) => (
              <div
                key={ministry.id}
                className="ministries-animate group relative rounded-xl overflow-hidden shadow-lg aspect-[4/5] cursor-pointer"
              >
                <img
                  src={ministry.image}
                  alt={ministry.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    <ministry.icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-display text-xl text-white mb-2">
                    {ministry.name}
                  </h3>
                  <p className="font-body text-sm text-white/70 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {ministry.description}
                  </p>
                  <div className="flex items-center gap-2 text-church-gold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                    <span className="font-body text-sm font-semibold">Learn More</span>
                    <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Ministry Sections */}
      {ministries.map((ministry, index) => (
        <section
          key={ministry.id}
          className={`section-padding ${index % 2 === 0 ? 'bg-church-gray-light' : 'bg-white'}`}
        >
          <div className="container-custom">
            <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Image */}
              <div className={`ministries-animate ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={ministry.image}
                    alt={ministry.name}
                    className="w-full h-auto"
                  />
                  <div className="absolute top-6 left-6 w-16 h-16 rounded-full bg-church-blue flex items-center justify-center">
                    <ministry.icon size={32} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`ministries-animate ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-eyebrow mb-4 block">{ministry.schedule}</span>
                <h2 className="text-headline mb-6">{ministry.name}</h2>
                <p className="text-subheadline mb-8">
                  {ministry.description}
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-church-blue/10 flex items-center justify-center">
                      <Users size={16} className="text-church-blue" />
                    </div>
                    <span className="font-body text-church-gray-dark">
                      <strong>Ages:</strong> {ministry.ages}
                    </span>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-display text-lg text-church-gray-dark mb-4">What to Expect</h4>
                  <div className="space-y-3">
                    {ministry.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-church-gold/20 flex items-center justify-center flex-shrink-0">
                          <ChevronRight size={12} className="text-church-gold" />
                        </div>
                        <span className="font-body text-church-gray-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button className="bg-church-blue hover:bg-church-blue-dark text-white font-body">
                    Get Involved
                  </Button>
                  <Button variant="outline" className="border-church-blue text-church-blue hover:bg-church-blue hover:text-white font-body">
                    Contact Leader
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="section-padding bg-church-blue">
        <div className="container-custom text-center">
          <h2 className="ministries-animate text-3xl md:text-4xl font-display text-white mb-6">
            Ready to Get Connected?
          </h2>
          <p className="ministries-animate text-lg text-white/80 font-body mb-8 max-w-2xl mx-auto">
            We'd love to help you find the perfect ministry to match your gifts and passions. 
            Reach out and let's explore together!
          </p>
          <div className="ministries-animate flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 bg-white text-church-blue font-body font-semibold text-sm tracking-wider uppercase rounded hover:bg-church-gold hover:text-white transition-all duration-300"
            >
              Contact Us
            </Link>
            <Link
              to="/plan-your-visit"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-body font-semibold text-sm tracking-wider uppercase rounded hover:bg-white hover:text-church-blue transition-all duration-300"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ministries;
