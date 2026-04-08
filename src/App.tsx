import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  Users, 
  CreditCard, 
  Globe, 
  Star, 
  Instagram, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock,
  Menu,
  X,
  ChevronRight,
  Languages
} from 'lucide-react';
import { translations } from './translations';

export default function App() {
  const [lang, setLang] = useState<'el' | 'en'>('el');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => setLang(prev => prev === 'el' ? 'en' : 'el');

  const specialties = [
    { icon: <Scale className="w-6 h-6" />, title: t.specialties.civil, desc: lang === 'el' ? 'Πλήρης νομική υποστήριξη σε αστικές υποθέσεις.' : 'Full legal support in civil cases.' },
    { icon: <Users className="w-6 h-6" />, title: t.specialties.inheritance, desc: lang === 'el' ? 'Διαχείριση κληρονομικών ζητημάτων και διαθηκών.' : 'Management of inheritance issues and wills.' },
    { icon: <CreditCard className="w-6 h-6" />, title: t.specialties.loans, desc: lang === 'el' ? 'Εξειδικευμένη συμβουλευτική για κόκκινα δάνεια.' : 'Expert consulting for non-performing loans.' },
    { icon: <Globe className="w-6 h-6" />, title: t.specialties.commercial, desc: lang === 'el' ? 'Διεθνές Εμπορικό και Επιχειρηματικό Δίκαιο.' : 'International Commercial and Business Law.' },
  ];

  const reviews = [
    { name: "Maria K.", text: lang === 'el' ? "Εξαιρετική επαγγελματίας, πολύ οργανωμένη και ειλικρινής." : "Excellent professional, very organized and honest.", rating: 5 },
    { name: "Giannis P.", text: lang === 'el' ? "Άμεση ανταπόκριση και βαθιά γνώση του αντικειμένου." : "Immediate response and deep knowledge of the subject.", rating: 5 },
    { name: "Elena S.", text: lang === 'el' ? "Η καλύτερη επιλογή για διεθνείς εμπορικές υποθέσεις." : "The best choice for international commercial cases.", rating: 5 },
  ];

  const instagramMocks = [
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=400",
  ];

  return (
    <div className="min-h-screen selection:bg-rose-gold/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <span className="text-2xl font-bold tracking-tighter text-deep-green font-serif">ST LAW</span>
            <div className="h-4 w-[1px] bg-gray-300 mx-2 hidden sm:block"></div>
            <span className="text-xs uppercase tracking-[0.2em] text-gray-500 hidden sm:block">Symela Tsolakidou</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {Object.entries(t.nav).map(([key, value]) => (
              <a 
                key={key} 
                href={`#${key}`} 
                className="text-sm font-medium hover:text-rose-gold transition-colors uppercase tracking-wider"
              >
                {value}
              </a>
            ))}
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 hover:border-rose-gold transition-all text-xs font-semibold"
            >
              <Languages className="w-3 h-3" />
              {lang.toUpperCase()}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleLang} className="text-xs font-bold uppercase">{lang.toUpperCase()}</button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {Object.entries(t.nav).map(([key, value]) => (
                <a 
                  key={key} 
                  href={`#${key}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif text-deep-green"
                >
                  {value}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden bg-soft-pink/30">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920" 
            alt="Office" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-rose-gold/10 text-rose-gold text-xs font-bold uppercase tracking-widest mb-6">
              {lang === 'el' ? 'Νέα Γενιά Νομικών' : 'New Generation of Law'}
            </span>
            <h1 className="text-6xl md:text-8xl font-serif text-deep-green leading-tight mb-8">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-light mb-10 leading-relaxed text-balance">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-deep-green text-white rounded-full font-semibold hover:bg-deep-green/90 transition-all flex items-center gap-2 group"
              >
                {t.hero.cta}
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-4 px-6 py-4 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div className="text-xs font-medium">
                  <div className="flex text-gold mb-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                  <span className="text-gray-500">5.0 Rating</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-10 bottom-20 hidden lg:block"
        >
          <div className="p-6 glass rounded-2xl shadow-xl max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-rose-gold/20 flex items-center justify-center text-rose-gold">
                <Globe className="w-5 h-5" />
              </div>
              <span className="font-serif font-bold">International Expertise</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              LLM from University of Essex & Northampton. Specialized in global commercial law.
            </p>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-rose-gold font-bold uppercase tracking-widest text-xs mb-4 block">{lang === 'el' ? 'Γνωρίστε τη Δικηγόρο' : 'Meet the Lawyer'}</span>
            <h2 className="text-4xl md:text-5xl font-serif text-deep-green mb-8">{t.about.title}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-12">
              {t.about.content}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl mx-auto">
              <div className="p-6 rounded-2xl bg-soft-pink/50 border border-rose-gold/10">
                <div className="font-bold text-deep-green mb-1 text-lg">Northampton</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">University Graduate</div>
              </div>
              <div className="p-6 rounded-2xl bg-soft-pink/50 border border-rose-gold/10">
                <div className="font-bold text-deep-green mb-1 text-lg">Essex</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">LLM Master Degree</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Specialties Section */}
      <section id="specialties" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-deep-green mb-6">{t.specialties.title}</h2>
            <div className="w-20 h-1 bg-rose-gold mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialties.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl border border-gray-100 hover:border-rose-gold/30 hover:shadow-2xl hover:shadow-rose-gold/5 transition-all duration-500 bg-white group"
              >
                <div className="w-14 h-14 rounded-2xl bg-soft-pink flex items-center justify-center text-rose-gold mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-deep-green mb-4">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-soft-pink/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif text-deep-green mb-6">{t.reviews.title}</h2>
              <p className="text-rose-gold font-medium italic text-lg">"{t.reviews.highlight}"</p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                <span className="font-bold text-deep-green">5.0</span>
                <div className="flex text-gold">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="p-8 glass rounded-3xl">
                <div className="flex text-gold mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-deep-green/10 flex items-center justify-center text-deep-green font-bold text-xs">
                    {review.name[0]}
                  </div>
                  <span className="font-bold text-sm text-deep-green">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-serif text-deep-green mb-2">{t.instagram.title}</h2>
              <a href="https://instagram.com/simelatsolakidou" target="_blank" className="text-rose-gold font-bold flex items-center gap-2 hover:underline">
                <Instagram className="w-4 h-4" />
                {t.instagram.handle}
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramMocks.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer"
              >
                <img src={img} alt="Instagram" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="text-white w-8 h-8" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-deep-green text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-serif mb-12">{t.contact.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-rose-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-2 uppercase tracking-widest text-xs opacity-60">Location</h4>
                  <p className="text-lg">{t.contact.address}</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Phone className="w-8 h-8 text-rose-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-2 uppercase tracking-widest text-xs opacity-60">Phone</h4>
                  <p className="text-lg">{t.contact.phone}</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Clock className="w-8 h-8 text-rose-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-2 uppercase tracking-widest text-xs opacity-60">Availability</h4>
                  <p className="text-lg text-rose-gold font-bold">{t.contact.availability}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <a 
                href={`tel:${t.contact.phone}`} 
                className="inline-flex px-12 py-5 bg-white text-deep-green rounded-full font-bold items-center gap-3 hover:bg-rose-gold hover:text-white transition-all shadow-2xl shadow-white/10 text-lg"
              >
                <Phone className="w-6 h-6" />
                {lang === 'el' ? 'Καλέστε Τώρα' : 'Call Now'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tighter text-deep-green font-serif">ST LAW</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Symela Tsolakidou</span>
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="text-gray-400 hover:text-rose-gold transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-rose-gold transition-colors"><Globe className="w-5 h-5" /></a>
          </div>

          <p className="text-xs text-gray-400 font-medium">
            {t.footer.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}
