import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin, Users, ChevronLeft, ChevronRight, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  category: string;
  attendees?: number;
}

const Events = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.events-animate', {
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

  const categories = ['All', 'Worship', 'Classes', 'Youth', 'Outreach', 'Special Events'];

  const events: Event[] = [
    {
      id: 1,
      title: 'Sunday Worship Service',
      date: 'Every Sunday',
      time: '8:00 AM & 10:00 AM',
      location: 'Ipaja Centre - Plot 200, 21 Road Beside Faith Academy',
      description: 'Join us for powerful worship, inspiring messages, and fellowship. Experience God\'s presence and grow in your faith.',
      image: '/images/event-1.jpg',
      category: 'Worship',
      attendees: 200,
    },
    {
      id: 2,
      title: 'Discovery for Singles',
      date: 'Monthly',
      time: 'See Calendar',
      location: 'Ipaja Centre',
      description: 'A special outreach to singles and young couples. Build strong relationships with foundation in the Word of God and discover your identity in Christ.',
      image: '/images/event-2.jpg',
      category: 'Special Events',
      attendees: 100,
    },
    {
      id: 3,
      title: 'Membership Class 100 - Foundations',
      date: 'Scheduled Sessions',
      time: 'See Calendar',
      location: 'Ipaja Centre',
      description: 'Begin your journey with us through our foundational membership class. Learn about our beliefs, mission, and how to get connected.',
      image: '/images/event-3.jpg',
      category: 'Classes',
      attendees: 30,
    },
    {
      id: 4,
      title: 'Hour of Revelation',
      date: 'Every Tuesday',
      time: '7:00 AM',
      location: 'Ipaja Centre',
      description: 'Start your week with powerful prayer and revelation from God\'s Word. Join us for this early morning spiritual empowerment session.',
      image: '/images/event-4.jpg',
      category: 'Worship',
      attendees: 50,
    },
    {
      id: 5,
      title: 'Word & Communion',
      date: 'Every Wednesday',
      time: '6:30 PM',
      location: 'Ipaja Centre',
      description: 'Mid-week spiritual refreshment through the Word and communion. Grow deeper in your understanding of Scripture.',
      image: '/images/event-1.jpg',
      category: 'Worship',
      attendees: 80,
    },
    {
      id: 6,
      title: 'Discovery for Youths',
      date: 'Weekly',
      time: 'See Calendar',
      location: 'Ipaja Centre',
      description: 'Empowering young people to discover their identity in Christ. Join us for fellowship, teaching, and activities designed for youth and young adults.',
      image: '/images/event-3.jpg',
      category: 'Youth',
      attendees: 60,
    },
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-church-blue">
        <div className="container-custom text-center">
          <span className="events-animate text-eyebrow text-church-gold mb-4 block">Get Involved</span>
          <h1 className="events-animate text-4xl md:text-5xl lg:text-6xl font-display text-white leading-tight max-w-4xl mx-auto mb-6">
            Upcoming Events
          </h1>
          <p className="events-animate text-lg md:text-xl text-white/80 font-body max-w-2xl mx-auto">
            Be part of what's happening at HISDAYSPRING. There's something for everyone!
          </p>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="events-animate bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            {/* Calendar Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-display text-xl text-church-gray-dark">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={prevMonth}
                  className="w-10 h-10 rounded-full bg-church-gray-light flex items-center justify-center hover:bg-church-blue hover:text-white transition-colors duration-300"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextMonth}
                  className="w-10 h-10 rounded-full bg-church-gray-light flex items-center justify-center hover:bg-church-blue hover:text-white transition-colors duration-300"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-px bg-gray-100">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="bg-gray-50 p-4 text-center">
                  <span className="font-body text-sm font-semibold text-church-gray-medium">
                    {day}
                  </span>
                </div>
              ))}
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 2; // Offset for demo
                const hasEvent = day === 15 || day === 22 || day === 28;
                return (
                  <div
                    key={i}
                    className={`bg-white p-4 min-h-[100px] ${
                      day < 1 || day > 31 ? 'bg-gray-50/50' : ''
                    }`}
                  >
                    {day >= 1 && day <= 31 && (
                      <>
                        <span className="font-body text-sm text-church-gray-dark">{day}</span>
                        {hasEvent && (
                          <div className="mt-2 space-y-1">
                            <div className="px-2 py-1 bg-church-blue/10 rounded text-xs font-body text-church-blue truncate">
                              Event
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Events List Section */}
      <section className="section-padding bg-church-gray-light">
        <div className="container-custom">
          {/* Search and Filter */}
          <div className="events-animate flex flex-col md:flex-row gap-4 mb-12">
            <div className="relative flex-1">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-church-gray-medium" />
              <Input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 font-body"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              <Filter size={20} className="text-church-gray-medium flex-shrink-0" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-body text-sm whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-church-blue text-white'
                      : 'bg-white text-church-gray-dark hover:bg-church-blue/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Events Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="events-animate group bg-white rounded-xl overflow-hidden shadow-lg card-hover cursor-pointer"
                onClick={() => setSelectedEvent(event)}
              >
                <div className="relative img-zoom aspect-video">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-4 py-2 bg-church-gold text-white text-sm font-body font-semibold rounded">
                    {event.date.split(' ')[0]} {event.date.split(' ')[1]}
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 text-church-gray-dark text-xs font-body font-semibold rounded">
                    {event.category}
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
                    {event.attendees && (
                      <div className="flex items-center gap-2">
                        <Users size={14} className="text-church-blue" />
                        <span>{event.attendees} attending</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredEvents.length === 0 && (
            <div className="events-animate text-center py-16">
              <Calendar size={48} className="mx-auto mb-4 text-church-gray-medium" />
              <h3 className="font-display text-xl text-church-gray-dark mb-2">
                No events found
              </h3>
              <p className="font-body text-church-gray-medium">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Event Details Dialog */}
      <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedEvent && (
            <>
              <div className="relative aspect-video -mx-6 -mt-6 mb-6">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 px-4 py-2 bg-church-gold text-white text-sm font-body font-semibold rounded">
                  {selectedEvent.category}
                </div>
              </div>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-church-gray-dark">
                  {selectedEvent.title}
                </DialogTitle>
                <DialogDescription className="font-body text-church-gray-medium">
                  <div className="flex flex-wrap gap-4 mt-2">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-church-blue" />
                      <span>{selectedEvent.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-church-blue" />
                      <span>{selectedEvent.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-church-blue" />
                      <span>{selectedEvent.location}</span>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                <p className="font-body text-church-gray-dark leading-relaxed">
                  {selectedEvent.description}
                </p>
              </div>
              <div className="mt-6 flex gap-4">
                <Button className="flex-1 bg-church-blue hover:bg-church-blue-dark text-white font-body">
                  Register Now
                </Button>
                <Button variant="outline" className="flex-1 font-body border-church-blue text-church-blue hover:bg-church-blue hover:text-white">
                  Add to Calendar
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Events;
