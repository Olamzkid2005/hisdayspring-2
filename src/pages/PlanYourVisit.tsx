import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, MapPin, Users, Shirt, Baby, Car, Coffee, ChevronDown, CheckCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

const PlanYourVisit = () => {
  const { toast } = useToast();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '',
    children: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.visit-animate', {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Thank you!',
      description: 'We look forward to seeing you soon. A team member will reach out to confirm your visit.',
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      guests: '',
      children: '',
      message: '',
    });
  };

  const whatToExpect = [
    {
      icon: Clock,
      title: 'Service Duration',
      description: 'Our services typically last about 75-90 minutes, including worship and teaching.',
    },
    {
      icon: Coffee,
      title: 'Coffee & Connection',
      description: 'Arrive 15 minutes early to grab a free coffee and meet some friendly faces.',
    },
    {
      icon: Users,
      title: 'Welcoming Atmosphere',
      description: 'You\'ll be greeted at the door and our team is happy to answer any questions.',
    },
    {
      icon: Baby,
      title: 'Kids Welcome',
      description: 'We offer safe, fun, and age-appropriate programs for children of all ages.',
    },
  ];

  const faqs = [
    {
      question: 'What time are your services?',
      answer: 'Ipaja Centre: Sunday services at 8:00 AM and 10:00 AM. Tuesday Hour of Revelation at 7:00 AM. Wednesday Word and Communion at 6:30 PM. Other centres have varying schedules.',
    },
    {
      question: 'What should I wear?',
      answer: 'Come as you are! You\'ll find everything from casual to business casual attire. We believe it\'s what\'s in your heart that matters most.',
    },
    {
      question: 'Is there childcare available?',
      answer: 'Yes! We offer nursery care for infants and engaging programs for children up to 5th grade during all services. Our youth group meets on Wednesday evenings.',
    },
    {
      question: 'Where do I park?',
      answer: 'We have plenty of free parking available. Look for visitor parking spots near the main entrance, and our parking team will be happy to direct you.',
    },
    {
      question: 'What happens during a service?',
      answer: 'Each service includes contemporary worship music, relevant teaching from the Bible, and an opportunity to connect with others.',
    },
    {
      question: 'Will I be asked to give money?',
      answer: 'As our guest, we don\'t expect you to give. Our offering is for those who call HISDAYSPRING their church home.',
    },
  ];

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-church-blue">
        <div className="container-custom text-center">
          <span className="visit-animate text-eyebrow text-church-gold mb-4 block">First Time?</span>
          <h1 className="visit-animate text-4xl md:text-5xl lg:text-6xl font-display text-white leading-tight max-w-4xl mx-auto mb-6">
            Plan Your Visit
          </h1>
          <p className="visit-animate text-lg md:text-xl text-white/80 font-body max-w-2xl mx-auto">
            We're so excited to meet you! Here's everything you need to know 
            for your first visit to HISDAYSPRING.
          </p>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="visit-animate text-eyebrow mb-4 block">What to Expect</span>
            <h2 className="visit-animate text-headline mb-4">Your First Visit</h2>
            <p className="visit-animate text-subheadline">
              We want you to feel at home from the moment you arrive.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whatToExpect.map((item, index) => (
              <div
                key={index}
                className="visit-animate text-center p-6 rounded-xl bg-church-gray-light hover:bg-church-blue/5 transition-colors duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-church-blue/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={28} className="text-church-blue" />
                </div>
                <h3 className="font-display text-lg text-church-gray-dark mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-church-gray-medium">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Info Section */}
      <section className="section-padding bg-church-gray-light">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="visit-animate text-eyebrow mb-4 block">Our Locations</span>
            <h2 className="visit-animate text-headline mb-4">Find a Centre Near You</h2>
            <p className="visit-animate text-subheadline">
              We have multiple centres across Nigeria. Visit the one closest to you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="visit-animate bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-display text-lg text-church-blue mb-2">Ipaja Centre</h3>
              <p className="font-body text-sm text-church-gray-medium mb-2">Plot 200, 21 Road Beside Faith Academy, Gate B/stop, Gowon Estate, Ipaja, Lagos</p>
              <p className="font-body text-sm text-church-gray-dark font-semibold">Sunday: 8:00 AM & 10:00 AM</p>
              <p className="font-body text-sm text-church-blue">+234 906 619 2155</p>
            </div>
            <div className="visit-animate bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-display text-lg text-church-blue mb-2">Ikeja Centre</h3>
              <p className="font-body text-sm text-church-gray-medium mb-2">2, Oyetubo Street, Off Awolowo Road, Ikeja, Lagos</p>
              <p className="font-body text-sm text-church-gray-dark font-semibold">Sunday Services</p>
            </div>
            <div className="visit-animate bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-display text-lg text-church-blue mb-2">Ibadan Centre</h3>
              <p className="font-body text-sm text-church-gray-medium mb-2">Hosanna complex, 28 Oyo Road, Leventis Bus Stop, Ibadan, Oyo</p>
              <p className="font-body text-sm text-church-blue">+234 703 233 0681</p>
            </div>
            <div className="visit-animate bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-display text-lg text-church-blue mb-2">Abeokuta Centre</h3>
              <p className="font-body text-sm text-church-gray-medium mb-2">Ife-Oluwa CTCS Co-operative House 9/10, Salawu Olabode Avenue, Tekobo Bus/Stop, Idi-Aba, Abeokuta, Ogun</p>
              <p className="font-body text-sm text-church-gray-dark font-semibold">Sunday: 8:00 AM</p>
              <p className="font-body text-sm text-church-blue">08169354512 | 08022236937</p>
            </div>
            <div className="visit-animate bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-display text-lg text-church-blue mb-2">Abuja Centre</h3>
              <p className="font-body text-sm text-church-gray-medium mb-2">Taste Hub Fastfood, Opposite Abacha Road, After GTB, Before Sharp Corner Mararabe, Abuja</p>
              <p className="font-body text-sm text-church-blue">08037554050 | 08023224317</p>
            </div>
            <div className="visit-animate bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-display text-lg text-church-blue mb-2">Island Centre</h3>
              <p className="font-body text-sm text-church-gray-medium mb-2">GLASS HOUSE 35 Busola Adalemo Street Harmony Estate, Langbasa, Ajah, Lagos</p>
              <p className="font-body text-sm text-church-blue">08057782057 | 08185734553</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Service Details */}
            <div className="visit-animate">
              <span className="text-eyebrow mb-4 block">Join Us</span>
              <h2 className="text-headline mb-8">Service Information</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-church-blue/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-church-blue" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-church-gray-dark mb-1">
                      Sunday Services
                    </h3>
                    <p className="font-body text-church-gray-medium">
                      9:00 AM & 11:00 AM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-church-gold/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-church-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-church-gray-dark mb-1">
                      Location
                    </h3>
                    <p className="font-body text-church-gray-medium">
                      123 Faith Avenue<br />
                      Grace City, GC 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-church-blue-light/10 flex items-center justify-center flex-shrink-0">
                    <Shirt size={24} className="text-church-blue-light" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-church-gray-dark mb-1">
                      Dress Code
                    </h3>
                    <p className="font-body text-church-gray-medium">
                      Come as you are! Casual to business casual.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-church-blue-dark/10 flex items-center justify-center flex-shrink-0">
                    <Car size={24} className="text-church-blue-dark" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-church-gray-dark mb-1">
                      Parking
                    </h3>
                    <p className="font-body text-church-gray-medium">
                      Free parking available with visitor spots near entrance.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="visit-animate">
              <div className="relative bg-church-blue-dark rounded-2xl overflow-hidden aspect-square lg:aspect-auto lg:h-full min-h-[400px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin size={48} className="mx-auto mb-4 text-church-gold" />
                    <p className="font-display text-xl mb-2">HISDAYSPRING Evangelical Ministries</p>
                    <p className="font-body text-white/70">Plot 200, 21 Road Beside Faith Academy</p>
                    <p className="font-body text-white/70">Gate B/stop, Gowon Estate, Ipaja, Lagos</p>
                    <p className="font-body text-church-gold mt-2 font-semibold">+234 906 619 2155</p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-church-gold text-white font-body font-semibold rounded hover:bg-church-gold/90 transition-colors duration-300"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="visit-animate text-eyebrow mb-4 block">Common Questions</span>
            <h2 className="visit-animate text-headline mb-4">Frequently Asked Questions</h2>
            <p className="visit-animate text-subheadline">
              Have questions? We have answers!
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="visit-animate border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-church-gray-light transition-colors duration-300"
                >
                  <span className="font-display text-lg text-church-gray-dark pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-church-blue flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-6 font-body text-church-gray-medium leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visitor Form Section */}
      <section className="section-padding bg-church-blue-dark">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Form Info */}
            <div className="visit-animate">
              <span className="text-eyebrow text-church-gold mb-4 block">Let Us Know</span>
              <h2 className="text-3xl md:text-4xl font-display text-white mb-6">
                Planning to Visit?
              </h2>
              <p className="text-white/70 font-body leading-relaxed mb-8">
                Let us know you're coming! Fill out this form and we'll have a team member 
                ready to greet you, show you around, and answer any questions you might have. 
                We can't wait to meet you!
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/70">
                  <CheckCircle size={20} className="text-church-gold" />
                  <span className="font-body">Personal greeting upon arrival</span>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <CheckCircle size={20} className="text-church-gold" />
                  <span className="font-body">Guided tour of our facilities</span>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <CheckCircle size={20} className="text-church-gold" />
                  <span className="font-body">Information about our ministries</span>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <CheckCircle size={20} className="text-church-gold" />
                  <span className="font-body">Special gift for first-time visitors</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="visit-animate bg-white rounded-2xl p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-body text-church-gray-dark">
                      Your Name *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      required
                      className="font-body"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-body text-church-gray-dark">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      required
                      className="font-body"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-body text-church-gray-dark">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(123) 456-7890"
                      className="font-body"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date" className="font-body text-church-gray-dark">
                      Planned Visit Date *
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      className="font-body"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="guests" className="font-body text-church-gray-dark">
                      Number of Guests
                    </Label>
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      placeholder="1"
                      className="font-body"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="children" className="font-body text-church-gray-dark">
                      Children Attending
                    </Label>
                    <Input
                      id="children"
                      type="text"
                      value={formData.children}
                      onChange={(e) => setFormData({ ...formData, children: e.target.value })}
                      placeholder="Ages 3, 7, 10"
                      className="font-body"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-body text-church-gray-dark">
                    Additional Information
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Any questions or special needs?"
                    rows={4}
                    className="font-body"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-church-blue hover:bg-church-blue-dark text-white font-body font-semibold py-6"
                >
                  <Send size={18} className="mr-2" />
                  Let Us Know You're Coming
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlanYourVisit;
