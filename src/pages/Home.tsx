import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Clock, Calendar, ChevronRight, Users, Heart, BookOpen, Music, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const sermonsRef = useRef<HTMLDivElement>(null);
  const eventsRef = useRef<HTMLDivElement>(null);
  const ministriesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animations
      gsap.from('.hero-eyebrow', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        delay: 0.8,
        ease: 'power3.out',
      });
      gsap.from('.hero-headline', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: 1,
        stagger: 0.15,
        ease: 'power3.out',
      });
      gsap.from('.hero-subheadline', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 1.4,
        ease: 'power3.out',
      });
      gsap.from('.hero-cta', {
        opacity: 0,
        scale: 0.9,
        duration: 0.5,
        delay: 1.6,
        stagger: 0.1,
        ease: 'back.out(1.7)',
      });
      gsap.from('.hero-service-card', {
        opacity: 0,
        x: 50,
        duration: 0.7,
        delay: 1.8,
        ease: 'power3.out',
      });

      // Scroll-triggered animations
      const sections = [
        { ref: welcomeRef, selector: '.welcome-animate' },
        { ref: statementRef, selector: '.statement-animate' },
        { ref: sermonsRef, selector: '.sermon-card' },
        { ref: eventsRef, selector: '.event-card' },
        { ref: ministriesRef, selector: '.ministry-card' },
        { ref: ctaRef, selector: '.cta-animate' },
      ];

      sections.forEach(({ ref, selector }) => {
        if (ref.current) {
          gsap.from(selector, {
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 40,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
          });
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const sermons = [
    {
      id: 1,
      title: 'Finding Peace in Uncertain Times',
      speaker: 'Pastor Michael Johnson',
      date: 'December 15, 2024',
      category: 'Faith',
      duration: '42 min',
      image: '/images/sermon-1.jpg',
    },
    {
      id: 2,
      title: 'The Power of Gratitude',
      speaker: 'Pastor Sarah Williams',
      date: 'December 8, 2024',
      category: 'Spiritual Growth',
      duration: '38 min',
      image: '/images/sermon-2.jpg',
    },
    {
      id: 3,
      title: 'Walking in Faith',
      speaker: 'Pastor Michael Johnson',
      date: 'December 1, 2024',
      category: 'Faith',
      duration: '45 min',
      image: '/images/sermon-3.jpg',
    },
  ];

  const events = [
    {
      id: 1,
      title: "New Year's Eve Worship Night",
      date: 'December 31, 2024',
      time: '7:00 PM - 12:00 AM',
      location: 'Main Sanctuary',
      image: '/images/event-1.jpg',
    },
    {
      id: 2,
      title: 'Youth Winter Retreat',
      date: 'January 10-12, 2025',
      time: 'Friday 5:00 PM',
      location: 'Mountain Camp',
      image: '/images/event-2.jpg',
    },
    {
      id: 3,
      title: 'Marriage Enrichment Seminar',
      date: 'January 18, 2025',
      time: '9:00 AM - 3:00 PM',
      location: 'Fellowship Hall',
      image: '/images/event-3.jpg',
    },
  ];

  const ministries = [
    {
      id: 1,
      name: 'Discovery for Youths',
      description: 'Building strong relationships with foundation in the word of God',
      image: '/images/ministry-youth.jpg',
      icon: Users,
    },
    {
      id: 2,
      name: 'Women Program',
      description: 'Empowering women in faith and community',
      image: '/images/ministry-children.jpg',
      icon: Heart,
    },
    {
      id: 3,
      name: 'Membership Classes',
      description: 'Growing through structured spiritual development (100, 200, 300)',
      image: '/images/ministry-smallgroups.jpg',
      icon: BookOpen,
    },
    {
      id: 4,
      name: 'Worship & Praise',
      description: 'Leading others into God\'s presence',
      image: '/images/ministry-worship.jpg',
      icon: Music,
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-worship.jpg"
            alt="Worship at HISDAYSPRING"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom pt-20">
          <div className="max-w-2xl">
            <span className="hero-eyebrow text-eyebrow text-white/80 mb-4 block">
              Welcome to HISDAYSPRING
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-white leading-tight mb-6">
              <span className="hero-headline block">Raising Holy,</span>
              <span className="hero-headline block">Healthy &</span>
              <span className="hero-headline block text-church-gold">Wealthy People</span>
            </h1>
            <p className="hero-subheadline text-lg md:text-xl text-white/80 font-body mb-8 max-w-lg">
              Committed to raising people with a sense of dominion and world evangelism 
              by the power of the Holy Spirit.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <Link to="/plan-your-visit" className="hero-cta btn-primary">
                Plan Your Visit
              </Link>
              <Link to="/sermons" className="hero-cta btn-secondary">
                Watch Sermons
              </Link>
            </div>

            {/* Service Times Card */}
            <div className="hero-service-card inline-flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-lg px-6 py-4 border border-white/20">
              <div className="w-12 h-12 rounded-full bg-church-gold flex items-center justify-center flex-shrink-0">
                <Clock size={24} className="text-white" />
              </div>
              <div>
                <p className="text-white font-body font-semibold">Sunday Services</p>
                <p className="text-white/70 font-body text-sm">9:00 AM & 11:00 AM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section ref={welcomeRef} className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text Content */}
            <div className="welcome-animate">
              <span className="text-eyebrow mb-4 block">Welcome Home</span>
              <h2 className="text-headline mb-6">
                A Place Where You <span className="text-church-blue">Belong</span>
              </h2>
              <p className="text-subheadline mb-8">
                At HISDAYSPRING, we believe everyone deserves a place to call home. 
                Whether you're exploring faith for the first time or looking for a 
                community to grow with, you'll find open arms and open hearts here.
              </p>

              {/* Mission Points */}
              <div className="space-y-4 mb-8">
                {[
                  'Authentic Worship Experiences',
                  'Life-Changing Teaching',
                  'Meaningful Relationships',
                  'Purposeful Service',
                ].map((point, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-church-blue/10 flex items-center justify-center flex-shrink-0">
                      <ChevronRight size={14} className="text-church-blue" />
                    </div>
                    <span className="font-body text-church-gray-dark">{point}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn-outline">
                Learn More About Us
              </Link>
            </div>

            {/* Image */}
            <div className="welcome-animate relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/welcome-community.jpg"
                  alt="Community at HISDAYSPRING"
                  className="w-full h-auto"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs hidden md:block">
                <p className="font-display text-lg text-church-gray-dark italic">
                  "For where two or three gather in my name, there am I with them."
                </p>
                <p className="font-body text-sm text-church-gray-medium mt-2">
                  — Matthew 18:20
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statement Section */}
      <section ref={statementRef} className="relative py-32 md:py-40">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/statement-prayer.jpg"
            alt="Prayer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-church-blue-dark/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom text-center">
          <h2 className="statement-animate text-3xl md:text-4xl lg:text-5xl font-display text-white leading-tight max-w-4xl mx-auto mb-6">
            Raising Holy, Healthy &{' '}
            <span className="text-church-gold">Wealthy People</span>
          </h2>
          <p className="statement-animate text-lg md:text-xl text-white/80 font-body mb-8 max-w-2xl mx-auto">
            With a sense of dominion and world evangelism by the power of the Holy Spirit.
          </p>
          <Link to="/ministries" className="statement-animate btn-primary bg-church-gold hover:bg-church-gold/90">
            Get Involved
          </Link>
        </div>
      </section>

      {/* Sermons Section */}
      <section ref={sermonsRef} className="section-padding bg-church-gray-light">
        <div className="container-custom">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-eyebrow mb-4 block">Recent Messages</span>
              <h2 className="text-headline">Sermons & Teachings</h2>
            </div>
            <Link to="/sermons" className="btn-outline self-start md:self-auto">
              View All Sermons
            </Link>
          </div>

          {/* Sermon Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sermons.map((sermon) => (
              <div
                key={sermon.id}
                className="sermon-card group bg-white rounded-xl overflow-hidden shadow-lg card-hover"
              >
                <div className="relative img-zoom aspect-video">
                  <img
                    src={sermon.image}
                    alt={sermon.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 hover:bg-church-blue hover:text-white">
                      <Play size={28} fill="currentColor" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 px-3 py-1 bg-church-blue text-white text-xs font-body font-semibold rounded">
                    {sermon.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-church-gray-dark mb-2 group-hover:text-church-blue transition-colors duration-300">
                    {sermon.title}
                  </h3>
                  <p className="font-body text-sm text-church-gray-medium mb-4">
                    {sermon.speaker}
                  </p>
                  <div className="flex items-center justify-between text-sm text-church-gray-medium">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      <span>{sermon.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} />
                      <span>{sermon.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section ref={eventsRef} className="section-padding bg-white">
        <div className="container-custom">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-eyebrow mb-4 block">Join Us</span>
              <h2 className="text-headline">Upcoming Events</h2>
            </div>
            <Link to="/events" className="btn-outline self-start md:self-auto">
              View All Events
            </Link>
          </div>

          {/* Event Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="event-card group bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 card-hover"
              >
                <div className="relative img-zoom aspect-video">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-4 py-2 bg-church-gold text-white text-sm font-body font-semibold rounded">
                    {event.date}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-church-gray-dark mb-3 group-hover:text-church-blue transition-colors duration-300">
                    {event.title}
                  </h3>
                  <div className="space-y-2 text-sm text-church-gray-medium">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-church-blue" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-church-blue" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <button className="mt-4 text-church-blue font-body font-semibold text-sm flex items-center gap-2 group/btn">
                    Learn More
                    <ChevronRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministries Section */}
      <section ref={ministriesRef} className="section-padding bg-church-gray-light">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-eyebrow mb-4 block">Get Involved</span>
            <h2 className="text-headline mb-4">Our Ministries</h2>
            <p className="text-subheadline">
              Find your place to serve and grow. There's a ministry for everyone at HISDAYSPRING.
            </p>
          </div>

          {/* Ministry Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ministries.map((ministry) => (
              <div
                key={ministry.id}
                className="ministry-card group relative rounded-xl overflow-hidden shadow-lg aspect-square cursor-pointer"
              >
                <img
                  src={ministry.image}
                  alt={ministry.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    <ministry.icon size={28} className="text-white" />
                  </div>
                  <h3 className="font-display text-xl text-white mb-2">
                    {ministry.name}
                  </h3>
                  <p className="font-body text-sm text-white/80 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {ministry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link to="/ministries" className="btn-outline">
              View All Ministries
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="relative py-24 md:py-32">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/cta-community.jpg"
            alt="Community"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-church-blue/85" />
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="cta-animate text-3xl md:text-4xl lg:text-5xl font-display text-white leading-tight mb-6">
              Ready to Take the Next Step?
            </h2>
            <p className="cta-animate text-lg md:text-xl text-white/80 font-body mb-8">
              Whether you're new to faith or looking for a church home, we'd love to 
              connect with you and help you grow in your relationship with God.
            </p>
            <div className="cta-animate flex flex-wrap justify-center gap-4">
              <Link to="/plan-your-visit" className="btn-primary bg-white text-church-blue hover:bg-church-gold hover:text-white">
                Plan Your Visit
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
            
            {/* Scripture Quote */}
            <div className="cta-animate mt-12 pt-8 border-t border-white/20">
              <p className="font-display text-lg md:text-xl text-white/90 italic">
                "For I know the plans I have for you"
              </p>
              <p className="font-body text-sm text-white/60 mt-2">
                — Jeremiah 29:11
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
