import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Clock, Calendar, Search, Filter, User, Tag, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface Sermon {
  id: number;
  title: string;
  speaker: string;
  date: string;
  category: string;
  duration: string;
  image: string;
  series?: string;
  description?: string;
}

const Sermons = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sermons-animate', {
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

  const categories = ['All', 'Spiritual Growth', 'Dominion', 'Evangelism', 'Faith', 'The Spirit'];

  const sermons: Sermon[] = [
    {
      id: 1,
      title: 'Angelic Ministrations And Christians – 7th Ladder of the Spirit',
      speaker: 'Pastor Blessing Olamijulo',
      date: 'Recent',
      category: 'Spiritual Growth',
      duration: '45 min',
      image: '/images/sermon-1.jpg',
      series: 'Ladder of the Spirit',
      description: 'Understanding the role of angelic ministrations in the life of a Christian and how to operate in the spiritual realm.',
    },
    {
      id: 2,
      title: 'The Anointing – 6th Ladder of the Spirit',
      speaker: 'Pastor Blessing Olamijulo',
      date: 'Recent',
      category: 'Spiritual Growth',
      duration: '40 min',
      image: '/images/sermon-2.jpg',
      series: 'Ladder of the Spirit',
      description: 'Learn about the power of the anointing and how it empowers believers for effective ministry.',
    },
    {
      id: 3,
      title: 'Meditation – 5th Ladder of the Spirit',
      speaker: 'Pastor Blessing Olamijulo',
      date: 'Recent',
      category: 'Spiritual Growth',
      duration: '38 min',
      image: '/images/sermon-3.jpg',
      series: 'Ladder of the Spirit',
      description: 'Discover the transformative power of biblical meditation and its role in spiritual growth.',
    },
    {
      id: 4,
      title: 'Raising Holy, Healthy & Wealthy People',
      speaker: 'Pastor Blessing Olamijulo',
      date: 'Recent',
      category: 'Dominion',
      duration: '50 min',
      image: '/images/sermon-1.jpg',
      series: 'Mission Series',
      description: 'Our core mission to raise people with a sense of dominion and world evangelism by the power of the Holy Spirit.',
    },
    {
      id: 5,
      title: 'Understanding Dominion',
      speaker: 'Pastor Blessing Olamijulo',
      date: 'Recent',
      category: 'Dominion',
      duration: '42 min',
      image: '/images/sermon-2.jpg',
      series: 'Mission Series',
      description: 'Biblical teaching on exercising spiritual dominion in every area of life.',
    },
    {
      id: 6,
      title: 'World Evangelism',
      speaker: 'Pastor Blessing Olamijulo',
      date: 'Recent',
      category: 'Evangelism',
      duration: '48 min',
      image: '/images/sermon-3.jpg',
      series: 'Mission Series',
      description: 'The call to reach the world with the gospel and practical steps for effective evangelism.',
    },
  ];

  const filteredSermons = sermons.filter((sermon) => {
    const matchesSearch = sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sermon.speaker.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || sermon.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredSermon = sermons[0];

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-church-blue-dark">
        <div className="container-custom text-center">
          <span className="sermons-animate text-eyebrow text-church-gold mb-4 block">Messages</span>
          <h1 className="sermons-animate text-4xl md:text-5xl lg:text-6xl font-display text-white leading-tight max-w-4xl mx-auto mb-6">
            Sermons & Teachings
          </h1>
          <p className="sermons-animate text-lg md:text-xl text-white/80 font-body max-w-2xl mx-auto">
            Watch or listen to our latest messages and grow in your faith journey.
          </p>
        </div>
      </section>

      {/* Featured Sermon Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <span className="sermons-animate text-eyebrow mb-4 block">Featured Message</span>
          <div className="sermons-animate relative rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-video lg:aspect-auto">
                <img
                  src={featuredSermon.image}
                  alt={featuredSermon.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <button className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center hover:bg-church-blue hover:text-white transition-all duration-300 transform hover:scale-110">
                    <Play size={32} fill="currentColor" />
                  </button>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8 md:p-12 flex flex-col justify-center bg-church-gray-light">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-church-blue text-white text-xs font-body font-semibold rounded">
                    {featuredSermon.category}
                  </span>
                  {featuredSermon.series && (
                    <span className="text-sm text-church-gray-medium font-body">
                      Series: {featuredSermon.series}
                    </span>
                  )}
                </div>
                <h2 className="font-display text-2xl md:text-3xl text-church-gray-dark mb-4">
                  {featuredSermon.title}
                </h2>
                <p className="font-body text-church-gray-medium mb-6">
                  {featuredSermon.description}
                </p>
                <div className="flex items-center gap-6 text-sm text-church-gray-medium mb-6">
                  <div className="flex items-center gap-2">
                    <User size={16} className="text-church-blue" />
                    <span>{featuredSermon.speaker}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-church-blue" />
                    <span>{featuredSermon.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-church-blue" />
                    <span>{featuredSermon.duration}</span>
                  </div>
                </div>
                <Button className="self-start bg-church-blue hover:bg-church-blue-dark text-white font-body">
                  <Play size={18} className="mr-2" />
                  Watch Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sermon Library Section */}
      <section className="section-padding bg-church-gray-light">
        <div className="container-custom">
          {/* Search and Filter */}
          <div className="sermons-animate flex flex-col md:flex-row gap-4 mb-12">
            <div className="relative flex-1">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-church-gray-medium" />
              <Input
                type="text"
                placeholder="Search sermons..."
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

          {/* Sermon Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSermons.map((sermon) => (
              <div
                key={sermon.id}
                className="sermons-animate group bg-white rounded-xl overflow-hidden shadow-lg card-hover"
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
                  <h3 className="font-display text-lg text-church-gray-dark mb-2 group-hover:text-church-blue transition-colors duration-300 line-clamp-2">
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

          {/* Load More */}
          {filteredSermons.length > 0 && (
            <div className="sermons-animate text-center mt-12">
              <Button variant="outline" className="font-body border-church-blue text-church-blue hover:bg-church-blue hover:text-white">
                Load More Sermons
                <ChevronRight size={18} className="ml-2" />
              </Button>
            </div>
          )}

          {/* No Results */}
          {filteredSermons.length === 0 && (
            <div className="sermons-animate text-center py-16">
              <Tag size={48} className="mx-auto mb-4 text-church-gray-medium" />
              <h3 className="font-display text-xl text-church-gray-dark mb-2">
                No sermons found
              </h3>
              <p className="font-body text-church-gray-medium">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Podcast Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="sermons-animate bg-church-blue rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl md:text-3xl text-white mb-4">
              Listen on the Go
            </h2>
            <p className="font-body text-white/80 mb-8 max-w-xl mx-auto">
              Subscribe to our podcast and never miss a message. Available on all major podcast platforms.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-white text-church-blue hover:bg-church-gold hover:text-white font-body">
                Apple Podcasts
              </Button>
              <Button className="bg-white text-church-blue hover:bg-church-gold hover:text-white font-body">
                Spotify
              </Button>
              <Button className="bg-white text-church-blue hover:bg-church-gold hover:text-white font-body">
                Google Podcasts
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sermons;
