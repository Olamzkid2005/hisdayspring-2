import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Eye, Heart, BookOpen, Users, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-animate', {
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

  const beliefs = [
    {
      title: 'The Bible',
      description: 'We believe the Bible is the inspired Word of God, without error and the authority for our lives.',
      icon: BookOpen,
    },
    {
      title: 'The Trinity',
      description: 'We believe in one God, eternally existent in three persons: Father, Son, and Holy Spirit.',
      icon: Heart,
    },
    {
      title: 'Salvation',
      description: 'We believe salvation is by grace through faith in Jesus Christ alone.',
      icon: Target,
    },
    {
      title: 'The Church',
      description: 'We believe the Church is the body of Christ, called to worship, fellowship, and serve.',
      icon: Users,
    },
  ];

  const leaders = [
    {
      name: 'Pastor Blessing Olamijulo',
      role: 'Senior Pastor',
      image: '/images/leader-1.jpg',
      bio: 'Pastor Blessing Olamijulo is the senior pastor of Dayspring Ministries International which has branches in Ipaja and Ikeja area of Lagos State. He is the host pastor for \'Discovery For Singles\', a special outreach to singles and young couples which he started eighteen years ago.',
    },
  ];

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-church-blue-dark">
        <div className="container-custom text-center">
          <span className="about-animate text-eyebrow text-church-gold mb-4 block">About Us</span>
          <h1 className="about-animate text-4xl md:text-5xl lg:text-6xl font-display text-white leading-tight max-w-4xl mx-auto mb-6">
            Our Story, Our Mission, Our Faith
          </h1>
          <p className="about-animate text-lg md:text-xl text-white/80 font-body max-w-2xl mx-auto">
            Discover the heart behind HISDAYSPRING and what drives us to serve our community.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="about-animate">
              <span className="text-eyebrow mb-4 block">Our History</span>
              <h2 className="text-headline mb-6">
                A Legacy of <span className="text-church-blue">Faith</span> & Service
              </h2>
              <div className="space-y-4 text-church-gray-dark font-body leading-relaxed">
                <p>
                  HISDAYSPRING Church was founded in 1985 by a small group of families 
                  with a vision to create a welcoming community where people could 
                  experience God's love and grow in their faith journey.
                </p>
                <p>
                  What started as a gathering of just 20 people in a local community 
                  center has grown into a vibrant congregation of over 2,000 members, 
                  serving our local community and beyond through various outreach programs 
                  and mission initiatives.
                </p>
                <p>
                  Throughout our history, we have remained committed to our core values 
                  of authentic worship, biblical teaching, and compassionate service. 
                  Our church has been a beacon of hope in our community, helping countless 
                  individuals and families find purpose and belonging.
                </p>
              </div>
            </div>
            <div className="about-animate">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="bg-church-blue/10 rounded-xl p-6 text-center">
                      <p className="text-4xl font-display text-church-blue mb-2">18+</p>
                      <p className="font-body text-sm text-church-gray-medium">Years of Ministry</p>
                    </div>
                    <div className="bg-church-gold/10 rounded-xl p-6 text-center">
                      <p className="text-4xl font-display text-church-gold mb-2">6</p>
                      <p className="font-body text-sm text-church-gray-medium">Branches</p>
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="bg-church-blue-light/10 rounded-xl p-6 text-center">
                      <p className="text-4xl font-display text-church-blue-light mb-2">3</p>
                      <p className="font-body text-sm text-church-gray-medium">Membership Classes</p>
                    </div>
                    <div className="bg-church-blue-dark/10 rounded-xl p-6 text-center">
                      <p className="text-4xl font-display text-church-blue-dark mb-2">NG</p>
                      <p className="font-body text-sm text-church-gray-medium">Based in Nigeria</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-church-gray-light">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="about-animate bg-white rounded-2xl p-8 md:p-12 shadow-lg">
              <div className="w-16 h-16 rounded-full bg-church-blue/10 flex items-center justify-center mb-6">
                <Target size={32} className="text-church-blue" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-church-gray-dark mb-4">
                Our Mission
              </h3>
              <p className="font-body text-church-gray-medium leading-relaxed">
                To lead people into a growing relationship with Jesus Christ through 
                authentic worship, biblical teaching, and compassionate service. We exist 
                to help everyone experience God's love and discover their purpose in life.
              </p>
            </div>

            {/* Vision */}
            <div className="about-animate bg-white rounded-2xl p-8 md:p-12 shadow-lg">
              <div className="w-16 h-16 rounded-full bg-church-gold/10 flex items-center justify-center mb-6">
                <Eye size={32} className="text-church-gold" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-church-gray-dark mb-4">
                Our Vision
              </h3>
              <p className="font-body text-church-gray-medium leading-relaxed">
                To be a thriving community of faith that raises people with dominion, 
                impacting our cities and reaching the world with the message of hope through 
                world evangelism by the power of the Holy Spirit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-eyebrow mb-4 block">What We Believe</span>
            <h2 className="text-headline mb-4">Our Core Values</h2>
            <p className="text-subheadline">
              These principles guide everything we do at HISDAYSPRING.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Authentic Worship', description: 'We worship God with sincerity and passion.', icon: Heart },
              { title: 'Biblical Truth', description: 'We base our teachings on the Word of God.', icon: BookOpen },
              { title: 'Loving Community', description: 'We build genuine relationships that last.', icon: Users },
              { title: 'Global Impact', description: 'We reach beyond our walls to serve the world.', icon: Globe },
            ].map((value, index) => (
              <div
                key={index}
                className="about-animate text-center p-6 rounded-xl bg-church-gray-light hover:bg-church-blue/5 transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-church-blue/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon size={24} className="text-church-blue" />
                </div>
                <h3 className="font-display text-lg text-church-gray-dark mb-2">
                  {value.title}
                </h3>
                <p className="font-body text-sm text-church-gray-medium">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statement of Faith Section */}
      <section className="section-padding bg-church-blue-dark">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-eyebrow text-church-gold mb-4 block">Our Beliefs</span>
            <h2 className="text-headline text-white mb-4">Statement of Faith</h2>
            <p className="text-white/70 font-body">
              These are the foundational beliefs that guide our teaching and practice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {beliefs.map((belief, index) => (
              <div
                key={index}
                className="about-animate flex gap-6 p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-church-gold/20 flex items-center justify-center flex-shrink-0">
                  <belief.icon size={24} className="text-church-gold" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-white mb-2">
                    {belief.title}
                  </h3>
                  <p className="font-body text-white/70 leading-relaxed">
                    {belief.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-eyebrow mb-4 block">Our Team</span>
            <h2 className="text-headline mb-4">Meet Our Leadership</h2>
            <p className="text-subheadline">
              Dedicated servants committed to shepherding our congregation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={index}
                className="about-animate group"
              >
                <div className="relative rounded-xl overflow-hidden mb-4 aspect-[3/4]">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-display text-lg text-church-gray-dark mb-1">
                  {leader.name}
                </h3>
                <p className="font-body text-sm text-church-blue mb-2">
                  {leader.role}
                </p>
                <p className="font-body text-sm text-church-gray-medium">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
