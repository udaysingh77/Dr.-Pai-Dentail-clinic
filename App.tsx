
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  MessageCircle, 
  ChevronRight, 
  Star, 
  MapPin, 
  Clock, 
  Send,
  Stethoscope,
  Smile,
  ShieldCheck,
  Zap,
  Bot
} from 'lucide-react';
import { SERVICES, TESTIMONIALS, FAQS, GALLERY, ICON_MAP } from './constants';
import { dentalAIService } from './services/geminiService';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setIsAiLoading(true);
    setAiResponse('');
    const advice = await dentalAIService.getDentalAdvice(aiQuery);
    setAiResponse(advice);
    setIsAiLoading(false);
  };

  const NavItem = ({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) => (
    <a 
      href={href} 
      onClick={onClick}
      className="text-slate-600 hover:text-cyan-600 font-medium transition-colors duration-200"
    >
      {label}
    </a>
  );

  return (
    <div className="min-h-screen">
      {/* --- Sticky Header --- */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center text-white">
              <Smile size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800 leading-none">DR. PAI’S</h1>
              <p className="text-[10px] tracking-[0.2em] text-cyan-700 font-bold uppercase">Dental Clinic</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <NavItem href="#home" label="Home" />
            <NavItem href="#about" label="About" />
            <NavItem href="#services" label="Services" />
            <NavItem href="#gallery" label="Gallery" />
            <NavItem href="#contact" label="Contact" />
            <a href="#appointment" className="bg-cyan-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-cyan-700 transition-all shadow-lg hover:shadow-cyan-200 active:scale-95">
              Book Now
            </a>
          </nav>

          <button className="md:hidden text-slate-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b shadow-xl animate-fade-in-up">
            <div className="flex flex-col p-6 gap-4">
              <NavItem href="#home" label="Home" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#about" label="About" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#services" label="Services" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#gallery" label="Gallery" onClick={() => setIsMenuOpen(false)} />
              <NavItem href="#contact" label="Contact" onClick={() => setIsMenuOpen(false)} />
              <a href="#appointment" className="bg-cyan-600 text-white p-4 rounded-xl text-center font-bold">Book Appointment</a>
            </div>
          </div>
        )}
      </header>

      {/* --- Hero Section --- */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan-50 skew-x-12 transform origin-top translate-x-24 hidden lg:block"></div>
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-bold uppercase tracking-wider">
              <ShieldCheck size={16} />
              Trusted in Thane for 20+ Years
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-slate-900 leading-tight">
              Smile with <span className="text-cyan-600">Confidence</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Gentle, expert dental care tailored for your whole family. Located conveniently in the heart of Thane West, near Pratap Cinema.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#appointment" className="flex items-center gap-2 bg-cyan-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-700 transition-all shadow-xl shadow-cyan-100 group">
                Book Appointment <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:border-cyan-200 transition-all">
                <Phone size={20} className="text-cyan-600" /> +91 98765 43210
              </a>
              <a href="#contact" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-50 text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-100 transition-all border border-red-100">
                Emergency Help?
              </a>
            </div>
          </div>
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop" alt="Modern Dental Consultation" className="w-full h-full object-cover" />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-white">
                  <Star fill="currentColor" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">4.9/5</p>
                  <p className="text-sm text-slate-500">Google Rating</p>
                </div>
              </div>
            </div>
            <div className="absolute top-10 -right-10 w-40 h-40 bg-cyan-100 rounded-full filter blur-3xl opacity-50"></div>
          </div>
        </div>
      </section>

      {/* --- About Us --- */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop" className="rounded-2xl shadow-lg mt-8 h-80 object-cover" alt="Clinic Interior" />
              <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop" className="rounded-2xl shadow-lg h-80 object-cover" alt="Dental Care Session" />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-serif text-slate-900">Expert Care with a Personal Touch</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                At Dr. Pai’s Dental Clinic, we believe that dental visits shouldn’t be stressful. Led by Dr. Vasudha Pai, our mission is to deliver gentle, modern dental care using the latest technology while maintaining a family-focused approach.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-600">
                    <Stethoscope size={24} />
                  </div>
                  <h4 className="font-bold">Modern Equipment</h4>
                  <p className="text-sm text-slate-500">Advanced diagnostics and painless procedures.</p>
                </div>
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-600">
                    <Clock size={24} />
                  </div>
                  <h4 className="font-bold">Family Focus</h4>
                  <p className="text-sm text-slate-500">Decades of trust serving generations in Thane.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Services --- */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-serif text-slate-900">Comprehensive Dental Solutions</h2>
            <p className="text-lg text-slate-600">From routine check-ups to advanced restorations, we provide everything you need for optimal oral health under one roof.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-600 mb-6 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                  {ICON_MAP[service.icon]}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-800">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Meet the Dentist --- */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white relative flex flex-col lg:flex-row items-center gap-12">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 filter blur-[80px]"></div>
            <div className="lg:w-1/3 relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden border-4 border-white/10">
                <img src="https://images.unsplash.com/photo-1559839734-2b71f1e5985b?q=80&w=600&auto=format&fit=crop" alt="Dr. Vasudha Pai Portrait" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="lg:w-2/3 space-y-6">
              <h2 className="text-3xl md:text-5xl font-serif">Meet Dr. Vasudha Pai</h2>
              <p className="text-cyan-400 font-bold text-xl">B.D.S., M.D.S. (Senior Dental Consultant)</p>
              <p className="text-slate-300 text-lg leading-relaxed">
                With over 20 years of clinical excellence, Dr. Vasudha Pai has built a reputation as one of Thane’s most trusted dentists. Her philosophy centers on "patient-first" care, ensuring that every individual who walks through our doors feels heard, comfortable, and cared for.
              </p>
              <div className="flex gap-4 items-center pt-4">
                <div className="text-center px-6 py-2 border border-white/10 rounded-2xl">
                  <p className="text-2xl font-bold">15k+</p>
                  <p className="text-xs text-slate-400">Smiles Delivered</p>
                </div>
                <div className="text-center px-6 py-2 border border-white/10 rounded-2xl">
                  <p className="text-2xl font-bold">20+</p>
                  <p className="text-xs text-slate-400">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Why Choose Us --- */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-serif text-slate-900">Why Thane Trusts Us</h2>
              <div className="space-y-6">
                {[
                  { title: "Warm, Attentive Staff", desc: "Our team is trained to provide a welcoming and anxiety-free experience.", icon: <Smile className="text-cyan-600" /> },
                  { title: "Painless Procedures", desc: "Using advanced sedation and gentle techniques for ultimate comfort.", icon: <Zap className="text-cyan-600" /> },
                  { title: "Sterilized Environment", desc: "We adhere to strict international hygiene and sterilization protocols.", icon: <ShieldCheck className="text-cyan-600" /> }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start p-6 bg-white rounded-2xl border border-slate-100">
                    <div className="p-3 bg-cyan-50 rounded-xl">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1597764690523-15bea4c581c9?q=80&w=800&auto=format&fit=crop" className="rounded-[2.5rem] shadow-2xl h-[500px] w-full object-cover" alt="Modern Dental Clinic Setup" />
            </div>
          </div>
        </div>
      </section>

      {/* --- Gallery --- */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <h2 className="text-4xl font-serif text-slate-900 mb-4">Our Gallery</h2>
              <p className="text-slate-600">Explore our modern facilities and state-of-the-art technology.</p>
            </div>
            <div className="flex gap-2 bg-slate-100 p-1.5 rounded-full overflow-x-auto no-scrollbar">
              {['all', 'interior', 'equipment', 'procedure', 'transformation'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold capitalize transition-all whitespace-nowrap ${activeTab === cat ? 'bg-white shadow-sm text-cyan-600' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY.filter(img => activeTab === 'all' || img.category === activeTab).map((img) => (
              <div key={img.id} className="relative group overflow-hidden rounded-3xl aspect-square">
                <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <p className="text-white font-bold text-lg">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-24 bg-cyan-600 text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif text-center mb-16">What Our Patients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white/10 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/10 flex flex-col h-full">
                <div className="flex gap-1 text-yellow-300 mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg italic mb-8 flex-grow leading-relaxed">“{t.quote}”</p>
                <p className="font-bold text-cyan-200">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- AI Dental Advisor --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-slate-50 rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
            <div className="bg-cyan-600 p-8 text-white flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold">Ask Dr. Pai's AI Advisor</h3>
                <p className="text-cyan-100 text-sm">Instant answers to your dental queries</p>
              </div>
            </div>
            <div className="p-8 space-y-6">
              <form onSubmit={handleAiAsk} className="flex gap-4">
                <input 
                  type="text" 
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  placeholder="e.g. What are the benefits of dental implants?" 
                  className="flex-grow p-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all shadow-sm"
                />
                <button 
                  disabled={isAiLoading}
                  className="bg-cyan-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-cyan-700 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {isAiLoading ? 'Thinking...' : <Send size={20} />}
                </button>
              </form>
              {aiResponse && (
                <div className="bg-white p-6 rounded-2xl border border-cyan-100 animate-fade-in-up">
                  <div className="flex gap-3 items-start mb-4">
                    <div className="w-8 h-8 bg-cyan-50 rounded-lg flex items-center justify-center text-cyan-600 flex-shrink-0">
                      <Bot size={18} />
                    </div>
                    <div className="prose prose-slate text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {aiResponse}
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-4 italic">Note: This is an AI tool. Please visit our clinic for a professional diagnosis.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-serif text-slate-900 text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {FAQS.map((faq) => (
                <details key={faq.id} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all hover:border-cyan-200">
                  <summary className="p-6 cursor-pointer list-none flex justify-between items-center font-bold text-slate-800">
                    {faq.question}
                    <ChevronRight size={20} className="text-cyan-600 transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Contact & Location --- */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl font-serif text-slate-900">Get in Touch</h2>
                <p className="text-lg text-slate-600">Have a question or ready to book? We’re here to help you achieve your perfect smile.</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-600 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Address</h4>
                    <p className="text-slate-600">Shop No. 12, Crystal Plaza, Near Pratap Cinema, Thane West, Maharashtra - 400601</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-600 flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Operating Hours</h4>
                    <p className="text-slate-600">Mon - Sat: 10:00 AM - 1:00 PM | 5:00 PM - 9:00 PM<br/>Sunday: Emergency appointments only</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 flex-shrink-0">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">WhatsApp Booking</h4>
                    <p className="text-slate-600">+91 98765 43210 (Direct chat for appointments)</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 overflow-hidden relative">
                <h4 className="font-bold mb-4">Location Map</h4>
                {/* Simplified Google Map Placeholder */}
                <div className="aspect-video bg-slate-200 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.925203063548!2d72.97341031490212!3d19.198334487018317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b93df2074f3d%3A0x6335348825f82245!2sPratap%20Cinema!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>

            <div id="appointment" className="bg-slate-50 p-10 rounded-[3rem] border border-slate-200 shadow-sm relative">
              <div className="absolute -top-6 left-10 bg-cyan-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg">
                Book Appointment
              </div>
              <form className="space-y-6 pt-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input type="text" className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-cyan-500 outline-none" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Phone Number</label>
                    <input type="tel" className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-cyan-500 outline-none" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Preferred Service</label>
                  <select className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-cyan-500 outline-none">
                    <option>General Consultation</option>
                    {SERVICES.map(s => <option key={s.id}>{s.title}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Your Message</label>
                  <textarea rows={4} className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-cyan-500 outline-none" placeholder="Tell us about your dental concern..."></textarea>
                </div>
                <button className="w-full bg-cyan-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-cyan-700 transition-all shadow-xl shadow-cyan-100 flex items-center justify-center gap-3 active:scale-[0.98]">
                  Submit Request <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-slate-900 text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center text-white">
                  <Smile size={24} />
                </div>
                <h1 className="text-xl font-bold tracking-tight">DR. PAI’S</h1>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Premium, family-oriented dental care in the heart of Thane. We help you smile with confidence.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#home" className="hover:text-cyan-400 transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-cyan-400 transition-colors">Our Services</a></li>
                <li><a href="#gallery" className="hover:text-cyan-400 transition-colors">Clinic Gallery</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Our Services</h4>
              <ul className="space-y-4 text-slate-400">
                <li>Root Canal Treatment</li>
                <li>Dental Implants</li>
                <li>Wisdom Tooth Surgery</li>
                <li>Kids Dentistry</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Newsletter</h4>
              <p className="text-slate-400 text-sm mb-4">Get oral health tips delivered to your inbox.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email address" className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm flex-grow outline-none focus:border-cyan-500" />
                <button className="bg-cyan-600 p-2 rounded-xl hover:bg-cyan-700 transition-colors"><Send size={18} /></button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} Dr. Pai’s Dental Clinic. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Floating Action Buttons --- */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <a 
          href="https://wa.me/919876543210" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        >
          <MessageCircle size={28} />
        </a>
        <a 
          href="tel:+919876543210"
          className="bg-cyan-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center md:hidden"
        >
          <Phone size={28} />
        </a>
      </div>
    </div>
  );
};

export default App;
