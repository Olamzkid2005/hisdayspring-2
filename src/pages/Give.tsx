import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Shield, Globe, Church, Users, CheckCircle, CreditCard, DollarSign, Repeat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

const Give = () => {
  const { toast } = useToast();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.give-animate', {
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

  const presetAmounts = ['25', '50', '100', '250', '500'];

  const handleGive = () => {
    const finalAmount = amount === 'custom' ? customAmount : amount;
    if (!finalAmount || parseFloat(finalAmount) <= 0) {
      toast({
        title: 'Please enter an amount',
        description: 'Select or enter a donation amount to continue.',
        variant: 'destructive',
      });
      return;
    }
    toast({
      title: 'Thank you for your generosity!',
      description: `Your ${isRecurring ? 'recurring ' : ''}gift of $${finalAmount} will make a difference. (Demo mode - no actual payment processed)`,
    });
  };

  const givingOptions = [
    {
      icon: Church,
      title: 'General Fund',
      description: 'Support the day-to-day operations and ministries of Hisdayspring Evangelical Ministries.',
    },
    {
      icon: Globe,
      title: 'World Evangelism',
      description: 'Help us reach the world with the gospel through evangelism and missions.',
    },
    {
      icon: Users,
      title: 'Discovery for Youths',
      description: 'Invest in the next generation through our youth and young adult programs.',
    },
    {
      icon: Heart,
      title: 'Community Outreach',
      description: 'Support our efforts to serve and love our local community.',
    },
  ];

  const impactStats = [
    { value: 'Multiple', label: 'Church Centres' },
    { value: 'Growing', label: 'Membership' },
    { value: 'Active', label: 'Youth Programs' },
    { value: 'Global', label: 'Evangelism Reach' },
  ];

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-church-blue">
        <div className="container-custom text-center">
          <span className="give-animate text-eyebrow text-church-gold mb-4 block">Generosity</span>
          <h1 className="give-animate text-4xl md:text-5xl lg:text-6xl font-display text-white leading-tight max-w-4xl mx-auto mb-6">
            Give With Joy
          </h1>
          <p className="give-animate text-lg md:text-xl text-white/80 font-body max-w-2xl mx-auto">
            Your generosity helps us share God's love, serve our community, 
            and make a difference around the world.
          </p>
        </div>
      </section>

      {/* Why We Give Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="give-animate">
              <span className="text-eyebrow mb-4 block">Why We Give</span>
              <h2 className="text-headline mb-6">
                Your Generosity <span className="text-church-blue">Changes Lives</span>
              </h2>
              <p className="text-subheadline mb-6">
                At HISDAYSPRING, we believe giving is an act of worship and a response to God's 
                generosity toward us. Every gift, no matter the size, helps us fulfill our mission 
                to transform lives through faith, hope, and love.
              </p>
              <p className="font-body text-church-gray-medium leading-relaxed mb-8">
                Your contributions support our weekly services, community outreach programs, 
                youth and children's ministries, global missions, and so much more. Together, 
                we're making a difference in our community and beyond.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {impactStats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-church-gray-light rounded-xl">
                    <p className="text-2xl md:text-3xl font-display text-church-blue mb-1">
                      {stat.value}
                    </p>
                    <p className="font-body text-sm text-church-gray-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="give-animate">
              <div className="bg-church-gray-light rounded-2xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-church-blue/10 flex items-center justify-center">
                    <Heart size={24} className="text-church-blue" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-church-gray-dark">Scripture</h3>
                    <p className="font-body text-sm text-church-gray-medium">2 Corinthians 9:7</p>
                  </div>
                </div>
                <blockquote className="font-display text-xl md:text-2xl text-church-gray-dark italic leading-relaxed">
                  "Each of you should give what you have decided in your heart to give, not 
                  reluctantly or under compulsion, for God loves a cheerful giver."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Giving Form Section */}
      <section className="section-padding bg-church-gray-light">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="give-animate text-center mb-12">
              <span className="text-eyebrow mb-4 block">Online Giving</span>
              <h2 className="text-headline mb-4">Give Online</h2>
              <p className="text-subheadline">
                Secure, simple, and convenient. Choose your giving option below.
              </p>
            </div>

            <div className="give-animate bg-white rounded-2xl shadow-xl overflow-hidden">
              <Tabs defaultValue="general" className="w-full">
                <TabsList className="w-full grid grid-cols-4 rounded-none bg-church-gray-light">
                  {givingOptions.map((option) => (
                    <TabsTrigger
                      key={option.title}
                      value={option.title.toLowerCase().replace(' ', '-')}
                      className="font-body text-xs md:text-sm data-[state=active]:bg-white data-[state=active]:text-church-blue"
                    >
                      {option.title}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {givingOptions.map((option) => (
                  <TabsContent
                    key={option.title}
                    value={option.title.toLowerCase().replace(' ', '-')}
                    className="p-6 md:p-10"
                  >
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-14 h-14 rounded-full bg-church-blue/10 flex items-center justify-center">
                        <option.icon size={28} className="text-church-blue" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl text-church-gray-dark">{option.title}</h3>
                        <p className="font-body text-sm text-church-gray-medium">{option.description}</p>
                      </div>
                    </div>

                    {/* Amount Selection */}
                    <div className="space-y-6">
                      <div>
                        <Label className="font-body text-church-gray-dark mb-3 block">Select Amount</Label>
                        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                          {presetAmounts.map((preset) => (
                            <button
                              key={preset}
                              onClick={() => {
                                setAmount(preset);
                                setCustomAmount('');
                              }}
                              className={`py-3 px-4 rounded-lg font-body font-semibold transition-all duration-300 ${
                                amount === preset
                                  ? 'bg-church-blue text-white'
                                  : 'bg-church-gray-light text-church-gray-dark hover:bg-church-blue/10'
                              }`}
                            >
                              ${preset}
                            </button>
                          ))}
                          <button
                            onClick={() => {
                              setAmount('custom');
                              setCustomAmount('');
                            }}
                            className={`py-3 px-4 rounded-lg font-body font-semibold transition-all duration-300 ${
                              amount === 'custom'
                                ? 'bg-church-blue text-white'
                                : 'bg-church-gray-light text-church-gray-dark hover:bg-church-blue/10'
                            }`}
                          >
                            Custom
                          </button>
                        </div>
                      </div>

                      {amount === 'custom' && (
                        <div>
                          <Label htmlFor="custom-amount" className="font-body text-church-gray-dark mb-2 block">
                            Enter Custom Amount
                          </Label>
                          <div className="relative">
                            <DollarSign size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-church-gray-medium" />
                            <Input
                              id="custom-amount"
                              type="number"
                              placeholder="0.00"
                              value={customAmount}
                              onChange={(e) => setCustomAmount(e.target.value)}
                              className="pl-12 py-6 font-body text-lg"
                            />
                          </div>
                        </div>
                      )}

                      {/* Recurring Option */}
                      <div className="flex items-center gap-3 p-4 bg-church-gray-light rounded-lg">
                        <button
                          onClick={() => setIsRecurring(!isRecurring)}
                          className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors duration-300 ${
                            isRecurring
                              ? 'bg-church-blue border-church-blue'
                              : 'border-church-gray-medium'
                          }`}
                        >
                          {isRecurring && <CheckCircle size={16} className="text-white" />}
                        </button>
                        <div className="flex items-center gap-2">
                          <Repeat size={18} className="text-church-blue" />
                          <span className="font-body text-church-gray-dark">
                            Make this a recurring monthly gift
                          </span>
                        </div>
                      </div>

                      {/* Payment Button */}
                      <Button
                        onClick={handleGive}
                        className="w-full bg-church-blue hover:bg-church-blue-dark text-white font-body font-semibold py-6 text-lg"
                      >
                        <CreditCard size={20} className="mr-2" />
                        {isRecurring ? 'Set Up Recurring Gift' : 'Give Now'}
                      </Button>

                      <p className="text-center font-body text-sm text-church-gray-medium">
                        <Shield size={14} className="inline mr-1" />
                        Secure payment processing. Your information is protected.
                      </p>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="give-animate text-eyebrow mb-4 block">More Options</span>
            <h2 className="give-animate text-headline mb-4">Other Ways to Give</h2>
            <p className="give-animate text-subheadline">
              Choose the giving method that works best for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="give-animate text-center p-8 bg-church-gray-light rounded-xl">
              <div className="w-16 h-16 rounded-full bg-church-blue/10 flex items-center justify-center mx-auto mb-4">
                <Church size={28} className="text-church-blue" />
              </div>
              <h3 className="font-display text-xl text-church-gray-dark mb-2">In Person</h3>
              <p className="font-body text-church-gray-medium mb-4">
                Give during our Sunday services using cash, check, or card.
              </p>
              <p className="font-body text-sm text-church-blue">
                Sundays at 8:00 AM & 10:00 AM
              </p>
            </div>

            <div className="give-animate text-center p-8 bg-church-gray-light rounded-xl">
              <div className="w-16 h-16 rounded-full bg-church-gold/10 flex items-center justify-center mx-auto mb-4">
                <CreditCard size={28} className="text-church-gold" />
              </div>
              <h3 className="font-display text-xl text-church-gray-dark mb-2">Text to Give</h3>
              <p className="font-body text-church-gray-medium mb-4">
                Simply text the amount to our giving number.
              </p>
              <p className="font-body text-sm text-church-blue">
                Text "GIVE" to (112))455-7880
              </p>
            </div>

            <div className="give-animate text-center p-8 bg-church-gray-light rounded-xl">
              <div className="w-16 h-16 rounded-full bg-church-blue-light/10 flex items-center justify-center mx-auto mb-4">
                <Globe size={28} className="text-church-blue-light" />
              </div>
              <h3 className="font-display text-xl text-church-gray-dark mb-2">Bank Transfer</h3>
              <p className="font-body text-church-gray-medium mb-4">
                Set up direct deposit from your bank account.
              </p>
              <p className="font-body text-sm text-church-blue">
                Contncttud for eettls
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tax Information */}
      <section className="py-12 bg-church-blue-dark">
        <div className="container-custom text-center">
          <p className="give-animate font-body text-white/70 text-sm">
            HISDAYSPRING Churshprofit organizat 501(c)(3)ion. 
            All donations are tax-dedrcxible.-Ydeuwlllu ecelve  naln unn givng stemt
            oaxupss
          </p>
        </div>
      </section>
    </div>
  );
};

export default Give;
