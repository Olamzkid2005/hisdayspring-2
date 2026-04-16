import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Youtube, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const { toast } = useToast();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-animate', {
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
      title: 'Message Sent!',
      description: 'Thank you for reaching out. We\'ll get back to you within 24-48 hours.',
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: [
        'Plot 200, 21 Road Beside Faith Academy',
        'Gate B/stop, Gowon Estate, Ipaja, Lagos',
      ],
      action: {
        text: 'Get Directions',
        href: 'https://maps.google.com',
      },
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: [
        '+234 906 619 2155',
        'Mon-Sat 9:00 AM - 6:00 PM',
      ],
      action: {
        text: 'Call Now',
        href: 'tel:+2349066192155',
      },
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: [
        'hello@hisdayspring.org',
        'prayer@hisdayspring.org',
      ],
      action: {
        text: 'Send Email',
        href: 'mailto:hello@hisdayspring.org',
      },
    },
    {
      icon: Clock,
      title: 'Service Times',
      details: [
        'Sunday: 8:00 AM & 10:00 AM',
        'Wednesday: 6:30 PM',
      ],
      action: {
        text: 'Plan Your Visit',
        href: '/plan-your-visit',
      },
    },
  ];

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-church-blue">
        <div className="container-custom text-center">
          <span className="contact-animate text-eyebrow text-church-gold mb-4 block">Get In Touch</span>
          <h1 className="contact-animate text-4xl md:text-5xl lg:text-6xl font-display text-white leading-tight max-w-4xl mx-auto mb-6">
            Contact Us
          </h1>
          <p className="contact-animate text-lg md:text-xl text-white/80 font-body max-w-2xl mx-auto">
            We'd love to hear from you. Reach out with questions, prayer requests, 
            or just to say hello!
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="contact-animate p-6 bg-church-gray-light rounded-xl hover:bg-church-blue/5 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-church-blue/10 flex items-center justify-center mb-4">
                  <info.icon size={24} className="text-church-blue" />
                </div>
                <h3 className="font-display text-lg text-church-gray-dark mb-3">
                  {info.title}
                </h3>
                <div className="space-y-1 mb-4">
                  {info.details.map((detail, dIndex) => (
                    <p key={dIndex} className="font-body text-sm text-church-gray-medium">
                      {detail}
                    </p>
                  ))}
                </div>
                <a
                  href={info.action.href}
                  target={info.action.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 text-church-blue font-body text-sm font-semibold hover:gap-2 transition-all duration-300"
                >
                  {info.action.text}
                  <ChevronRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="section-padding bg-church-gray-light">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="contact-animate">
              <span className="text-eyebrow mb-4 block">Send a Message</span>
              <h2 className="text-headline mb-6">Get In Touch</h2>
              <p className="text-subheadline mb-8">
                Have a question or prayer request? Fill out the form below and we'll 
                respond as soon as possible.
              </p>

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
                    <Label htmlFor="subject" className="font-body text-church-gray-dark">
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="How can we help?"
                      required
                      className="font-body"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-body text-church-gray-dark">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us more about how we can help..."
                    rows={6}
                    required
                    className="font-body"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-church-blue hover:bg-church-blue-dark text-white font-body font-semibold py-6"
                >
                  <Send size={18} className="mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Map & Social */}
            <div className="contact-animate space-y-8">
              {/* Map Placeholder */}
              <div className="relative bg-church-blue-dark rounded-2xl overflow-hidden aspect-video">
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

              {/* Social Media */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-display text-lg text-church-gray-dark mb-4">
                  Connect With Us
                </h3>
                <p className="font-body text-church-gray-medium mb-6">
                  Follow us on social media for daily inspiration, updates, and behind-the-scenes content.
                </p>
                <div className="flex items-center gap-4">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-church-blue/10 flex items-center justify-center text-church-blue hover:bg-church-blue hover:text-white transition-all duration-300"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-church-blue/10 flex items-center justify-center text-church-blue hover:bg-church-blue hover:text-white transition-all duration-300"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-church-blue/10 flex items-center justify-center text-church-blue hover:bg-church-blue hover:text-white transition-all duration-300"
                  >
                    <Youtube size={20} />
                  </a>
                </div>
              </div>

              {/* Prayer Request */}
              <div className="bg-church-blue rounded-xl p-6 text-white">
                <h3 className="font-display text-lg mb-2">Prayer Request</h3>
                <p className="font-body text-white/80 text-sm mb-4">
                  We'd be honored to pray for you. Submit your prayer request and our prayer team will lift you up.
                </p>
                <a
                  href="mailto:hello@hisdayspring.org"
                  className="inline-flex items-center gap-2 text-church-gold font-body font-semibold hover:gap-3 transition-all duration-300"
                >
                  Submit Prayer Request
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Directory */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="contact-animate text-eyebrow mb-4 block">Our Team</span>
            <h2 className="contact-animate text-headline mb-4">Contact Our Staff</h2>
            <p className="contact-animate text-subheadline">
              Reach out directly to our ministry leaders for specific inquiries.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Pastor Michael Johnson', role: 'Senior Pastor', email: 'michael@hisdayspring.org' },
              { name: 'Pastor Sarah Williams', role: 'Associate Pastor', email: 'sarah@hisdayspring.org' },
              { name: 'Pastor David Chen', role: 'Youth Pastor', email: 'david@hisdayspring.org' },
              { name: 'Pastor James Mitchell', role: 'Worship Pastor', email: 'james@hisdayspring.org' },
            ].map((staff, index) => (
              <div
                key={index}
                className="contact-animate text-center p-6 bg-church-gray-light rounded-xl"
              >
                <h3 className="font-display text-lg text-church-gray-dark mb-1">
                  {staff.name}
                </h3>
                <p className="font-body text-sm text-church-blue mb-3">{staff.role}</p>
                <a
                  href={`mailto:${staff.email}`}
                  className="font-body text-sm text-church-gray-medium hover:text-church-blue transition-colors duration-300"
                >
                  {staff.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-church-blue-dark">
        <div className="container-custom text-center">
          <h2 className="contact-animate text-3xl md:text-4xl font-display text-white mb-6">
            We Can't Wait to Meet You
          </h2>
          <p className="contact-animate text-lg text-white/80 font-body mb-8 max-w-2xl mx-auto">
            Join us this Sunday and experience the warmth and welcome of the HISDAYSPRING family.
          </p>
          <a
            href="/plan-your-visit"
            className="contact-animate inline-flex items-center gap-2 px-8 py-4 bg-church-gold text-white font-body font-semibold text-sm tracking-wider uppercase rounded hover:bg-church-gold/90 transition-colors duration-300"
          >
            Plan Your Visit
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
