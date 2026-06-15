import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Clock, Users, DollarSign, MapPin, Phone, Mail, 
  Compass, Leaf, Award, ArrowRight, Check, Menu, X
} from 'lucide-react';

interface Tour {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
  groupSize: string;
  price: string;
  highlights: string[];
}

const tours: Tour[] = [
  {
    id: 1,
    title: "Dunn's River Falls Climb",
    description: "Ascend the iconic 600ft waterfall through lush tropical gardens. A signature Jamaican experience guided by our local experts.",
    image: "/images/dunns-river.jpg",
    duration: "4 hours",
    groupSize: "8 max",
    price: "18,500",
    highlights: ["Waterfall climb", "Swimming pools", "Local guides"]
  },
  {
    id: 2,
    title: "Blue Hole Secret Swim",
    description: "Discover hidden cenotes and cascading waterfalls deep in the Jamaican countryside. Swim in crystal-clear spring waters.",
    image: "/images/blue-hole.jpg",
    duration: "5 hours",
    groupSize: "6 max",
    price: "22,000",
    highlights: ["Private pools", "Jungle hike", "Cliff jumping"]
  },
  {
    id: 3,
    title: "Rio Grande Bamboo Rafting",
    description: "Drift down the legendary Rio Grande on traditional bamboo rafts. An authentic and tranquil journey through the heart of the jungle.",
    image: "/images/rio-grande.jpg",
    duration: "3 hours",
    groupSize: "2 per raft",
    price: "14,900",
    highlights: ["Traditional rafting", "Picnic lunch", "Birdwatching"]
  },
  {
    id: 4,
    title: "Kingston Cultural Day Trip",
    description: "Immerse yourself in Jamaica's vibrant capital. Visit historical sites, bustling markets, and experience the true pulse of the island.",
    image: "/images/kingston.jpg",
    duration: "9 hours",
    groupSize: "10 max",
    price: "27,500",
    highlights: ["Bob Marley Museum", "Devon House", "Local cuisine"]
  },
  {
    id: 5,
    title: "Sunset Catamaran Cruise",
    description: "Sail along the north coast aboard a luxury catamaran. Snorkel in pristine reefs and watch the sun set over the Caribbean Sea.",
    image: "/images/catamaran.jpg",
    duration: "4 hours",
    groupSize: "12 max",
    price: "31,000",
    highlights: ["Open bar", "Snorkeling", "Sunset views"]
  },
  {
    id: 6,
    title: "Jungle ATV Adventure",
    description: "Navigate rugged trails through coffee plantations and dense rainforest. Experience the raw beauty of Jamaica's interior.",
    image: "/images/atv.jpg",
    duration: "3.5 hours",
    groupSize: "8 max",
    price: "24,750",
    highlights: ["ATV riding", "Plantation visit", "Scenic viewpoints"]
  }
];

const App: React.FC = () => {
  const [selectedTour, setSelectedTour] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '2',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        guests: '2',
        message: ''
      });
      setSelectedTour('');
    }, 2800);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5EDE3] text-[#112F22] font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#112F22]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border-2 border-[#D4AF37] flex items-center justify-center">
              <Compass className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <div className="font-serif text-lg sm:text-2xl tracking-tight text-white">REAL TOUR</div>
              <div className="text-[8px] sm:text-[10px] text-[#D4AF37] -mt-1 tracking-[2px]">OCHO RIOS • JAMAICA</div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest font-medium text-white/90">
            <button onClick={() => scrollToSection('tours')} className="hover:text-[#D4AF37] transition-colors">Tours</button>
            <button onClick={() => scrollToSection('why-us')} className="hover:text-[#D4AF37] transition-colors">Why Us</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-[#D4AF37] transition-colors">Our Story</button>
            <button onClick={() => scrollToSection('inquire')} className="hover:text-[#D4AF37] transition-colors">Inquire</button>
          </div>

          <button 
            onClick={() => scrollToSection('inquire')}
            className="hidden md:inline-block px-8 py-3.5 bg-[#D4AF37] hover:bg-[#E8C76A] text-[#112F22] text-sm font-medium tracking-widest transition-all active:scale-95"
          >
            RESERVE YOUR JOURNEY
          </button>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-[#D4AF37] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#112F22] border-t border-[#D4AF37]/20 px-4 py-6 space-y-4"
          >
            <button 
              onClick={() => {
                scrollToSection('tours');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-3 text-white hover:text-[#D4AF37] transition-colors uppercase text-sm tracking-widest font-medium"
            >
              Tours
            </button>
            <button 
              onClick={() => {
                scrollToSection('why-us');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-3 text-white hover:text-[#D4AF37] transition-colors uppercase text-sm tracking-widest font-medium"
            >
              Why Us
            </button>
            <button 
              onClick={() => {
                scrollToSection('about');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-3 text-white hover:text-[#D4AF37] transition-colors uppercase text-sm tracking-widest font-medium"
            >
              Our Story
            </button>
            <button 
              onClick={() => {
                scrollToSection('inquire');
                setMobileMenuOpen(false);
              }}
              className="w-full px-6 py-3 bg-[#D4AF37] hover:bg-[#E8C76A] text-[#112F22] text-sm font-medium tracking-widest transition-all"
            >
              RESERVE YOUR JOURNEY
            </button>
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center pt-16">
        <motion.div 
          className="absolute inset-0 bg-[url('/images/hero.jpg')] bg-cover bg-center"
          style={{ opacity: heroOpacity }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#112F22]/90" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 sm:px-5 py-1.5 rounded-full mb-6 border border-white/20">
              <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
              <span className="uppercase text-xs tracking-[3px] text-white font-medium">Ocho Rios, Jamaica</span>
            </div>
            
            <h1 className="font-serif text-5xl sm:text-6xl md:text-[92px] lg:text-[108px] leading-[0.92] text-white tracking-tighter mb-4 sm:mb-6">
              JAMAICA,<br />UNFILTERED.
            </h1>
            
            <p className="max-w-md mx-auto text-base sm:text-lg md:text-xl text-white/90 mb-8 sm:mb-14 font-light px-2">
              Beyond the resorts. Beyond the ordinary.<br />
              Real journeys into the soul of Jamaica.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center px-2">
              <button 
                onClick={() => scrollToSection('tours')}
                className="group px-6 sm:px-10 py-4 sm:py-5 bg-white text-[#112F22] flex items-center justify-center gap-2 sm:gap-3 hover:bg-[#D4AF37] hover:text-white transition-all font-medium text-sm tracking-widest"
              >
                EXPLORE TOURS
                <ArrowRight className="group-hover:translate-x-1 transition w-4 h-4" />
              </button>
              
              <button 
                onClick={() => scrollToSection('inquire')}
                className="px-6 sm:px-10 py-4 sm:py-5 border border-white/70 text-white hover:bg-white/10 transition-all font-medium text-sm tracking-widest"
              >
                SPEAK WITH OUR GUIDES
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 flex flex-col items-center gap-2 text-white/60 text-xs tracking-widest">
          <div>SCROLL TO BEGIN</div>
          <motion.div 
            animate={{ y: [0, 12, 0] }} 
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            ↓
          </motion.div>
        </div>

        <div className="absolute bottom-0 right-8 text-[10px] text-white/40 font-mono tracking-widest rotate-90 origin-bottom-right">EST 2008</div>
      </section>

      {/* TOURS SECTION */}
      <section id="tours" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="uppercase tracking-[3px] text-[#D4AF37] text-xs sm:text-sm mb-2 sm:mb-3">CURATED EXPERIENCES</div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-tighter">Signature Journeys</h2>
          <p className="max-w-md mt-3 sm:mt-4 text-sm sm:text-base text-[#112F22]/70">Each tour is led by lifelong residents of the region who know these lands intimately.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <motion.div 
              key={tour.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07, duration: 0.7 }}
              viewport={{ once: true }}
              className="group bg-white overflow-hidden border border-[#EDE4D5] hover:border-[#D4AF37]/40 transition-all duration-700 flex flex-col"
            >
              <div className="relative h-48 sm:h-64 overflow-hidden">
                <img 
                  src={tour.image} 
                  alt={tour.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all group-hover:scale-110 duration-700" 
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                  <div className="flex items-center gap-2 text-[#D4AF37] text-xs tracking-widest mb-2">
                    <div className="h-px w-6 bg-current" /> EXCLUSIVE
                  </div>
                  <h3 className="font-serif text-white text-2xl sm:text-3xl tracking-tight leading-none">{tour.title}</h3>
                </div>
              </div>
              
              <div className="p-5 sm:p-8 flex-1 flex flex-col">
                <p className="text-[#112F22]/70 text-sm sm:text-[15px] leading-relaxed mb-6 sm:mb-8 line-clamp-3">
                  {tour.description}
                </p>
                
                <div className="border-t border-b border-[#EDE4D5] py-4 sm:py-6 mb-6 sm:mb-8 grid grid-cols-3 gap-3 sm:gap-4 text-center text-xs sm:text-sm">
                  <div>
                    <div className="flex justify-center mb-2"><Clock className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]" /></div>
                    <div className="font-mono text-[10px] sm:text-xs text-[#112F22]/50">DURATION</div>
                    <div className="font-medium mt-0.5 text-sm">{tour.duration}</div>
                  </div>
                  <div>
                    <div className="flex justify-center mb-2"><Users className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]" /></div>
                    <div className="font-mono text-[10px] sm:text-xs text-[#112F22]/50">GROUP</div>
                    <div className="font-medium mt-0.5 text-sm">{tour.groupSize}</div>
                  </div>
                  <div>
                    <div className="flex justify-center mb-2"><DollarSign className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]" /></div>
                    <div className="font-mono text-[10px] sm:text-xs text-[#112F22]/50">FROM</div>
                    <div className="font-medium mt-0.5 text-sm">JMD {tour.price}</div>
                  </div>
                </div>
                
                <div className="mb-6 sm:mb-8">
                  <div className="text-xs uppercase tracking-widest text-[#112F22]/50 mb-2 sm:mb-3">INCLUDES</div>
                  <div className="flex flex-wrap gap-x-3 sm:gap-x-5 gap-y-2">
                    {tour.highlights.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs sm:text-sm">
                        <Check className="w-3 h-3 text-[#D4AF37]" /> 
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    setSelectedTour(tour.title);
                    scrollToSection('inquire');
                  }}
                  className="mt-auto flex items-center justify-between group-hover:pr-1 transition-all border border-[#112F22] hover:bg-[#112F22] hover:text-white py-3 sm:py-4 px-5 sm:px-7 text-xs sm:text-sm tracking-[1px] font-medium"
                >
                  <span>RESERVE THIS EXPERIENCE</span>
                  <ArrowRight className="w-3 sm:w-4 h-3 sm:h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12 sm:mt-16 text-xs tracking-widest text-[#112F22]/40">
          ALL TOURS INCLUDE PRIVATE TRANSPORTATION FROM YOUR OCHO RIOS ACCOMMODATION • 100% CARBON OFFSET
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us" className="bg-[#112F22] text-[#F5EDE3] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-8 sm:gap-x-16 items-center">
            <div className="lg:col-span-5 mb-12 lg:mb-0">
              <div className="sticky top-28">
                <div className="uppercase text-[#D4AF37] text-xs sm:text-sm tracking-[2.5px]">THE REAL TOUR DIFFERENCE</div>
                <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-[-2px] leading-none mt-3 mb-6 sm:mb-8">We don't do mass tourism.</h2>
                <p className="text-[#F5EDE3]/70 max-w-xs text-sm sm:text-base">
                  Our small groups, deep local connections, and commitment to authentic encounters set us apart.
                </p>
                
                <div className="mt-8 sm:mt-12 flex items-center gap-4 text-xs">
                  <div className="h-px w-12 bg-[#D4AF37]"></div>
                  <div>OCHO RIOS BASED • FAMILY OWNED</div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7 grid md:grid-cols-2 gap-6 sm:gap-8">
              {[
                {
                  icon: <Leaf className="w-6 sm:w-7 h-6 sm:h-7" />,
                  title: "Deep Local Knowledge",
                  desc: "Every guide is a lifelong resident of St. Ann Parish. We share stories that only locals know."
                },
                {
                  icon: <Award className="w-6 sm:w-7 h-6 sm:h-7" />,
                  title: "Small &amp; Intentional",
                  desc: "Maximum group sizes of 8-12 ensure a personal experience and access to places larger groups cannot reach."
                },
                {
                  icon: <Compass className="w-6 sm:w-7 h-6 sm:h-7" />,
                  title: "Responsible Travel",
                  desc: "We support community projects, protect fragile ecosystems, and offset every mile traveled."
                }
              ].map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="bg-[#1C3A31] p-6 sm:p-10 group"
                >
                  <div className="text-[#D4AF37] mb-6 sm:mb-8 transition-transform group-hover:rotate-12">{feature.icon}</div>
                  <div className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-tight mb-4 sm:mb-6 leading-none">{feature.title}</div>
                  <p className="text-[#F5EDE3]/70 text-sm sm:text-[15.2px] leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
              
              <div className="md:col-span-2 mt-4 sm:mt-6 bg-[#1C3A31] p-6 sm:p-10 flex flex-col md:flex-row gap-8 sm:gap-12 items-start">
                <div>
                  <div className="text-5xl sm:text-6xl md:text-7xl font-serif text-[#D4AF37] leading-none tracking-tighter mb-1">87</div>
                  <div className="uppercase text-xs tracking-widest">VILLAGES SUPPORTED</div>
                </div>
                <div className="text-[#F5EDE3]/70 max-w-xs text-sm">
                  Over the past 15 years we've reinvested more than JMD 41 million into local conservation projects, schools, and micro-businesses across Jamaica.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / OUR STORY */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-28">
        <div className="max-w-3xl">
          <div className="uppercase text-xs sm:text-sm text-[#D4AF37] tracking-widest mb-4 sm:mb-6">OUR ROOTS RUN DEEP</div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none mb-8 sm:mb-10">Born from a desire to share the Jamaica we know and love.</h2>
          
          <div className="prose prose-lg text-[#112F22]/80">
            <p className="text-base sm:text-lg md:text-xl mb-4">
              Real Tour Jamaica was founded in 2008 by brothers Devon and Marcus Williams, lifelong residents of Ocho Rios. 
              Tired of seeing visitors confined to all-inclusive resorts, they began guiding small groups into the hidden corners of the island.
            </p>
            
            <p className="text-sm sm:text-base md:text-lg">
              Today we continue that legacy with a team of 14 expert guides, all born and raised in the parishes we explore. 
              We believe the most meaningful travel experiences happen when you move beyond the postcard and connect with a place and its people.
            </p>
          </div>
          
          <div className="mt-12 sm:mt-16 flex items-center gap-6 sm:gap-8 text-xs sm:text-sm">
            <div className="flex -space-x-4">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 sm:w-9 h-8 sm:h-9 rounded-full border-2 border-[#F5EDE3] overflow-hidden">
                  <img src={`https://picsum.photos/id/${60+i}/128/128`} alt="" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="text-[#112F22]/60 leading-tight text-xs sm:text-sm">
              Devon &amp; Marcus Williams<br />
              <span className="font-medium text-[#112F22]">Founders</span>
            </div>
          </div>
        </div>
      </section>

      {/* INQUIRY FORM */}
      <section id="inquire" className="bg-[#112F22] py-16 sm:py-20 text-[#F5EDE3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <div className="text-[#D4AF37] text-xs sm:text-sm tracking-[3px] mb-3 sm:mb-4">BEGIN YOUR ADVENTURE</div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-tight">Tell us about your journey</h2>
            <p className="mt-3 sm:mt-4 max-w-xs mx-auto text-[#F5EDE3]/60 text-sm">Our team typically responds within 4 hours during business days.</p>
          </div>

          <motion.form 
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-[#1C3A31] p-6 sm:p-12 md:p-16"
          >
            {isSubmitted ? (
              <div className="py-12 sm:py-16 text-center">
                <div className="mx-auto w-16 sm:w-20 h-16 sm:h-20 rounded-full border border-[#D4AF37] flex items-center justify-center mb-6 sm:mb-8">
                  <Check className="w-8 sm:w-10 h-8 sm:h-10 text-[#D4AF37]" />
                </div>
                <div className="font-serif text-4xl sm:text-5xl mb-3 sm:mb-4 tracking-tight">Thank you.</div>
                <p className="text-base sm:text-lg md:text-xl text-[#D4AF37]">Your inquiry has been received.<br />We will contact you shortly.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4 sm:gap-x-8 sm:gap-y-9">
                <div className="md:col-span-2">
                  <label className="block uppercase text-xs tracking-widest text-[#D4AF37]/80 mb-2 sm:mb-3">Preferred Tour</label>
                  <select 
                    value={selectedTour} 
                    onChange={(e) => setSelectedTour(e.target.value)}
                    className="w-full bg-transparent border border-[#D4AF37]/30 focus:border-[#D4AF37] text-base sm:text-lg py-3 sm:py-4 px-4 sm:px-6 outline-none transition"
                  >
                    <option value="">Select an experience (optional)</option>
                    {tours.map(tour => (
                      <option key={tour.id} value={tour.title}>{tour.title}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block uppercase text-xs tracking-widest text-[#D4AF37]/80 mb-2 sm:mb-3">Your Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border border-[#D4AF37]/30 focus:border-[#D4AF37] py-3 sm:py-4 px-4 sm:px-6 outline-none text-base sm:text-lg placeholder:text-white/30" 
                    placeholder="Alexandra Rivera" 
                  />
                </div>
                
                <div>
                  <label className="block uppercase text-xs tracking-widest text-[#D4AF37]/80 mb-2 sm:mb-3">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border border-[#D4AF37]/30 focus:border-[#D4AF37] py-3 sm:py-4 px-4 sm:px-6 outline-none text-base sm:text-lg placeholder:text-white/30" 
                    placeholder="you@email.com" 
                  />
                </div>
                
                <div>
                  <label className="block uppercase text-xs tracking-widest text-[#D4AF37]/80 mb-2 sm:mb-3">Phone / WhatsApp</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-[#D4AF37]/30 focus:border-[#D4AF37] py-3 sm:py-4 px-4 sm:px-6 outline-none text-base sm:text-lg placeholder:text-white/30" 
                    placeholder="+1 (876) 555-0182" 
                  />
                </div>
                
                <div>
                  <label className="block uppercase text-xs tracking-widest text-[#D4AF37]/80 mb-2 sm:mb-3">Preferred Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-[#D4AF37]/30 focus:border-[#D4AF37] py-3 sm:py-4 px-4 sm:px-6 outline-none text-base sm:text-lg" 
                  />
                </div>
                
                <div>
                  <label className="block uppercase text-xs tracking-widest text-[#D4AF37]/80 mb-2 sm:mb-3">Number of Travelers</label>
                  <select 
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-[#D4AF37]/30 focus:border-[#D4AF37] py-3 sm:py-4 px-4 sm:px-6 outline-none text-base sm:text-lg"
                  >
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Traveler' : 'Travelers'}</option>
                    ))}
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block uppercase text-xs tracking-widest text-[#D4AF37]/80 mb-2 sm:mb-3">Tell us more about your trip</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full resize-y bg-transparent border border-[#D4AF37]/30 focus:border-[#D4AF37] py-3 sm:py-4 px-4 sm:px-6 outline-none text-base sm:text-lg placeholder:text-white/30" 
                    placeholder="We are a couple celebrating our 10th anniversary and would love a private tour..."
                  />
                </div>
                
                <div className="md:col-span-2 pt-3 sm:pt-4">
                  <button 
                    type="submit"
                    className="w-full py-4 sm:py-6 bg-[#D4AF37] hover:bg-amber-300 active:bg-[#C9A02E] text-[#112F22] font-medium tracking-widest text-xs sm:text-sm transition-all flex items-center justify-center gap-2 sm:gap-4 group"
                  >
                    SEND INQUIRY
                    <ArrowRight className="group-active:translate-x-2 transition w-4 h-4" />
                  </button>
                  <p className="text-center text-[8px] sm:text-[10px] mt-4 sm:mt-6 text-[#F5EDE3]/30 tracking-widest">WE RESPECT YOUR TIME • CONFIDENTIALITY GUARANTEED</p>
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white/70 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid md:grid-cols-12 gap-y-12 sm:gap-y-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-full border border-white/40 flex items-center justify-center">
                <Compass className="w-3 sm:w-4 h-3 sm:h-4" />
              </div>
              <div className="font-serif text-2xl sm:text-4xl tracking-tighter text-white">REAL TOUR</div>
            </div>
            
            <div className="max-w-xs text-xs sm:text-sm leading-relaxed">
              Authentic small-group adventures into the heart of Jamaica since 2008. 
              Based in Ocho Rios and operating with integrity and respect for our island home.
            </div>
            
            <div className="flex gap-4 sm:gap-6 mt-8 sm:mt-10 text-xs sm:text-sm">
              <a href="#" className="hover:text-white transition">INSTAGRAM</a>
              <a href="#" className="hover:text-white transition">WHATSAPP</a>
            </div>
          </div>
          
          <div className="md:col-span-3">
            <div className="uppercase text-[#D4AF37] text-[10px] sm:text-xs tracking-widest mb-4 sm:mb-6">CONTACT</div>
            
            <div className="space-y-4 sm:space-y-6 text-xs sm:text-sm">
              <a href="tel:+18765550123" className="flex items-center gap-3 sm:gap-4 group">
                <Phone className="w-3 sm:w-4 h-3 sm:h-4 text-[#D4AF37] flex-shrink-0" />
                <div>
                  <div className="font-medium text-white group-hover:underline text-xs sm:text-sm">+1 (876) 555-0123</div>
                  <div className="text-[10px] sm:text-xs text-white/40">Local / WhatsApp</div>
                </div>
              </a>
              
              <a href="mailto:hello@realtourjamaica.com" className="flex items-center gap-3 sm:gap-4 group">
                <Mail className="w-3 sm:w-4 h-3 sm:h-4 text-[#D4AF37] flex-shrink-0" />
                <div className="font-medium text-white group-hover:underline text-xs sm:text-sm">hello@realtourjamaica.com</div>
              </a>
              
              <div className="flex items-start gap-3 sm:gap-4">
                <MapPin className="w-3 sm:w-4 h-3 sm:h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <div className="text-xs sm:text-sm leading-relaxed">
                  14 Shaw Park Road<br />
                  Ocho Rios, St. Ann<br />
                  Jamaica, W.I.
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-4 text-xs sm:text-sm">
            <div className="uppercase text-[#D4AF37] text-[10px] sm:text-xs tracking-widest mb-4 sm:mb-6">HOURS</div>
            
            <div className="grid grid-cols-2 gap-y-4 sm:gap-y-6">
              <div>Tour Office</div>
              <div className="text-right font-light">8:00 AM – 6:00 PM</div>
              
              <div>Reservations</div>
              <div className="text-right font-light">Daily until 8 PM</div>
              
              <div className="col-span-2 pt-3 sm:pt-4 border-t border-white/10 text-[10px] sm:text-xs text-white/40 leading-relaxed">
                We operate 362 days a year.<br />
                Closed only on Christmas Day and New Year's Day.
              </div>
            </div>
            
            <div className="mt-8 sm:mt-16 text-[8px] sm:text-[10px] text-white/30 leading-relaxed">
              © {new Date().getFullYear()} REAL TOUR JAMAICA LTD.<br />
              ALL RIGHTS RESERVED. JAMAICA.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

