import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  UserPlus, 
  Compass, 
  Award, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Link2, 
  Printer, 
  ArrowRight, 
  LayoutDashboard, 
  PlusCircle, 
  Globe, 
  LogOut, 
  Lock, 
  Download, 
  CheckCircle2, 
  XCircle, 
  Info, 
  UserCheck,
  Check,
  AlertTriangle,
  AlertCircle
} from 'lucide-react';
import ColorBends from './components/ColorBends';
import { DB, formatSimpleDate, getPosterSvg, getVenueMapSvg, getAvatarSvg, getEventOccupancy } from './utils/db';

// Animated Counter component for stats
function AnimatedCounter({ value }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = parseInt(value) || 0;
    if (end === 0) {
      setCount(0);
      return;
    }
    
    const duration = 1000; // 1s
    const stepTime = Math.max(Math.floor(duration / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [value]);
  
  return <span>{count}</span>;
}

export default function App() {
  const [activeView, setActiveView] = useState('#home');
  const [queryParams, setQueryParams] = useState(new URLSearchParams());
  const [adminSession, setAdminSession] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync state with backend database on bootstrap
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        await DB.init();
        const evList = await DB.getEvents();
        const regList = await DB.getRegistrations();
        setEvents(evList);
        setRegistrations(regList);
      } catch (err) {
        console.error("Failed to load initial data from database", err);
      }
    };
    loadInitialData();
    setAdminSession(localStorage.getItem('admin_session') === 'true');
    
    // Hash router trigger
    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      const [route, queryStr] = hash.split('?');
      setActiveView(route);
      setQueryParams(new URLSearchParams(queryStr || ''));
      setMobileMenuOpen(false);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // initial load
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Toast notification helper
  const showToast = (title, message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Synchronise state changes back from SQLite database
  const handleDatabaseUpdate = async () => {
    try {
      const evList = await DB.getEvents();
      const regList = await DB.getRegistrations();
      setEvents(evList);
      setRegistrations(regList);
    } catch (err) {
      console.error("Failed to refresh database state", err);
    }
  };

  // Active link helper
  const isLinkActive = (route) => {
    if (activeView === route) return true;
    if (route === '#events' && activeView === '#event-details') return true;
    if (route.startsWith('#admin') && activeView.startsWith('#admin')) return true;
    return false;
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden select-none bg-darkBg text-slate-100">
      
      {/* Dynamic Animated Full-screen canvas background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <ColorBends
          color="#A855F7"
          speed={0.2}
          frequency={1.0}
          noise={0.15}
          bandWidth={0.14}
          rotation={90}
          fadeTop={0.75}
          iterations={1}
          intensity={1.3}
        />
      </div>

      {/* Floating Glassmorphism Navbar */}
      <header className="sticky top-0 z-50 w-full px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-full glass-navbar shadow-lg border border-white/10">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purpleAccent to-indigo-600 flex items-center justify-center font-serif font-extrabold text-lg shadow-neon">S</div>
            <span className="font-sans font-extrabold text-lg tracking-wider text-white">SYNTH<span className="text-purpleAccent">ESIA</span></span>
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className={`text-sm font-semibold transition-colors duration-300 relative py-1 ${isLinkActive('#home') ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
              Home
              {isLinkActive('#home') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-purpleAccent rounded-full" />}
            </a>
            <a href="#events" className={`text-sm font-semibold transition-colors duration-300 relative py-1 ${isLinkActive('#events') ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
              Events
              {isLinkActive('#events') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-purpleAccent rounded-full" />}
            </a>
            <a href="#register" className={`text-sm font-semibold transition-colors duration-300 relative py-1 ${isLinkActive('#register') ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
              Register
              {isLinkActive('#register') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-purpleAccent rounded-full" />}
            </a>
            <a href="#about" className={`text-sm font-semibold transition-colors duration-300 relative py-1 ${isLinkActive('#about') ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
              About
              {isLinkActive('#about') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-purpleAccent rounded-full" />}
            </a>
            <a href="#admin-login" className={`text-sm font-semibold transition-colors duration-300 relative py-1 ${isLinkActive('#admin-login') ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
              Coordinator Panel
              {isLinkActive('#admin-login') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-purpleAccent rounded-full" />}
            </a>
          </nav>

          {/* Explore CTA */}
          <div className="hidden md:block">
            <a href="#events" className="px-5 py-2 rounded-full bg-gradient-to-r from-purpleAccent to-indigo-600 text-xs font-bold shadow-neon hover:shadow-neonGlow hover:scale-105 active:scale-95 transition-all duration-300">
              Explore Events
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button 
            className="md:hidden text-slate-400 hover:text-white focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-white rounded-full transition-transform duration-300 ${mobileMenuOpen ? 'transform rotate-45 translate-y-2' : ''}`} />
              <span className={`w-full h-0.5 bg-white rounded-full transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-white rounded-full transition-transform duration-300 ${mobileMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden mt-3 px-6 py-4 rounded-3xl glass shadow-xl border border-white/10 flex flex-col gap-4 text-center"
            >
              <a href="#home" className={`text-sm font-semibold py-2 ${isLinkActive('#home') ? 'text-purpleAccent' : 'text-slate-300'}`}>Home</a>
              <a href="#events" className={`text-sm font-semibold py-2 ${isLinkActive('#events') ? 'text-purpleAccent' : 'text-slate-300'}`}>Events</a>
              <a href="#register" className={`text-sm font-semibold py-2 ${isLinkActive('#register') ? 'text-purpleAccent' : 'text-slate-300'}`}>Register</a>
              <a href="#about" className={`text-sm font-semibold py-2 ${isLinkActive('#about') ? 'text-purpleAccent' : 'text-slate-300'}`}>About</a>
              <a href="#admin-login" className={`text-sm font-semibold py-2 ${isLinkActive('#admin-login') ? 'text-purpleAccent' : 'text-slate-300'}`}>Coordinator Panel</a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main App Page View Outlet */}
      <main className="flex-grow z-10 w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full min-h-full flex flex-col"
          >
            {activeView === '#home' && <HomeView events={events} registrations={registrations} />}
            {activeView === '#events' && <EventsListView events={events} registrations={registrations} queryParams={queryParams} />}
            {activeView === '#event-details' && <EventDetailsView eventId={queryParams.get('id')} events={events} registrations={registrations} />}
            {activeView === '#register' && <RegisterFormView eventId={queryParams.get('id')} events={events} registrations={registrations} showToast={showToast} onUpdate={handleDatabaseUpdate} />}
            {activeView === '#about' && <AboutView />}
            {activeView === '#admin-login' && <AdminLoginView showToast={showToast} setAdminSession={setAdminSession} />}
            {activeView === '#admin-dashboard' && <AdminDashboardView events={events} registrations={registrations} showToast={showToast} setAdminSession={setAdminSession} />}
            {activeView === '#admin-registrations' && <AdminRegistrationsView events={events} registrations={registrations} showToast={showToast} setAdminSession={setAdminSession} onUpdate={handleDatabaseUpdate} />}
            {activeView === '#admin-event-form' && <AdminEventFormView eventId={queryParams.get('id')} events={events} showToast={showToast} setAdminSession={setAdminSession} onUpdate={handleDatabaseUpdate} />}
            {activeView === '#404' && <NotFoundView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Toast Overlay Notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              className="pointer-events-auto rounded-xl p-4 glass shadow-lg border border-white/10 flex items-start gap-3 relative overflow-hidden"
            >
              {/* Left accent color strip */}
              <div className={`absolute left-0 top-0 h-full w-1 ${
                toast.type === 'error' ? 'bg-red-500' :
                toast.type === 'warning' ? 'bg-amber-500' :
                toast.type === 'info' ? 'bg-blue-500' : 'bg-emerald-500'
              }`} />
              
              <div className="mt-0.5">
                {toast.type === 'error' && <AlertTriangle className="w-5 h-5 text-red-500" />}
                {toast.type === 'warning' && <AlertCircle className="w-5 h-5 text-amber-500" />}
                {toast.type === 'info' && <Info className="w-5 h-5 text-blue-500" />}
                {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
              </div>

              <div className="flex-grow pr-4">
                <div className="text-sm font-bold text-white leading-tight">{toast.title}</div>
                <div className="text-xs text-slate-400 mt-0.5 leading-normal">{toast.message}</div>
              </div>

              <button 
                onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                className="text-slate-400 hover:text-white text-sm font-bold ml-1 focus:outline-none"
              >
                &times;
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Futuristic Styled Global Footer */}
      <footer className="z-10 mt-auto border-t border-white/10 bg-darkBg/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold font-serif mb-4 flex items-center gap-2 text-white">
              <span className="w-2 h-2 rounded-full bg-purpleAccent" />
              Synthesia Technical Campus
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Inspiring students towards technical excellence, innovation, and leadership. Hosting state-of-the-art national-level symposiums and competitions annually.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Navigation</h3>
            <div className="grid grid-cols-2 gap-2">
              <a href="#home" className="text-sm text-slate-400 hover:text-purpleAccent transition-colors">Home Dashboard</a>
              <a href="#events" className="text-sm text-slate-400 hover:text-purpleAccent transition-colors">Symposiums</a>
              <a href="#register" className="text-sm text-slate-400 hover:text-purpleAccent transition-colors">Register</a>
              <a href="#about" className="text-sm text-slate-400 hover:text-purpleAccent transition-colors">About Us</a>
              <a href="#admin-login" className="text-sm text-slate-400 hover:text-purpleAccent transition-colors">Admin Login</a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact Details</h3>
            <div className="flex flex-col gap-3 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purpleAccent" />
                <span>100 University Ave, Tech City</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-purpleAccent" />
                <span>Office: Mon - Fri (09:00 - 17:00)</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-purpleAccent" />
                <span>events@synthesia.edu</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; 2026 Synthesia Technical Campus. All rights reserved.</p>
          <p>Designed with a premium futuristic SaaS design language.</p>
        </div>
      </footer>

    </div>
  );
}

// ==========================================================================
// VIEWS COMPONENTS DEFINITIONS
// ==========================================================================

// --- HOME VIEW ---
function HomeView({ events, registrations }) {
  const [countdown, setCountdown] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Stats calculation
  const totalEvents = events.filter(e => e.status === 'Published').length;
  const departmentsCount = new Set(events.filter(e => e.status === 'Published').map(e => e.department)).size;
  const totalSimulatedParticipants = events.filter(e => e.status === 'Published').reduce((acc, ev) => {
    const realCount = registrations.filter(r => r.eventId === ev.id && r.status !== 'Cancelled').length;
    return acc + ev.mockRegisteredOffset + realCount;
  }, 0);
  const totalWorkshops = events.filter(e => e.type === 'Workshop' && e.status === 'Published').length;

  useEffect(() => {
    // Upcoming events selector (featured)
    const todayStr = new Date().toISOString().split('T')[0];
    const upcoming = events
      .filter(e => e.date >= todayStr && e.status === 'Published')
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    setFeaturedEvents(upcoming.slice(0, 3));
    
    // Countdown clock timer logic (Targeting earliest upcoming event)
    const nextEvent = upcoming[0] || events[0];
    if (!nextEvent) return;
    
    const targetDate = new Date(`${nextEvent.date}T${nextEvent.time || '09:00'}:00`);
    
    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;
      
      if (diff <= 0) {
        clearInterval(timer);
        setCountdown({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setCountdown({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0')
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [events]);

  // Featured slide controls
  const handlePrevSlide = () => {
    setCarouselIndex(prev => prev > 0 ? prev - 1 : featuredEvents.length - 1);
  };

  const handleNextSlide = () => {
    setCarouselIndex(prev => prev < featuredEvents.length - 1 ? prev + 1 : 0);
  };

  return (
    <div className="w-full">
      {/* Premium Hero Section */}
      <section className="relative px-6 py-20 md:py-32 flex items-center justify-center">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purpleAccent/30 bg-purpleAccent/10 text-xs font-extrabold text-purpleAccent uppercase tracking-widest mb-6">
              <Award className="w-4 h-4" /> Academic Prestige x Startup Energy
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold font-serif leading-tight text-white mb-6">
              Innovating Ideas, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purpleAccent to-indigo-400">
                Creating Futures
              </span>
            </h1>
            
            <p className="text-base md:text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
              Welcome to Synthesia Technical Campus's premier symposium and event platform where technology, creativity, and innovation meet.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#events" className="px-8 py-3 rounded-full bg-gradient-to-r from-purpleAccent to-indigo-600 font-bold text-sm shadow-neon hover:shadow-neonGlow hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2">
                <Compass className="w-4 h-4" /> Explore Events
              </a>
              <a href="#register" className="px-8 py-3 rounded-full border border-white/10 hover:border-purpleAccent/50 bg-white/5 hover:bg-white/10 font-bold text-sm transition-all duration-300 flex items-center gap-2">
                <UserPlus className="w-4 h-4" /> Register Now
              </a>
            </div>
          </div>

          {/* Countdown Clock Widget */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm rounded-3xl p-6 glass shadow-2xl border border-white/15 relative overflow-hidden">
              {/* Lighting accents */}
              <div className="absolute -top-12 -left-12 w-32 h-32 bg-purpleAccent/20 rounded-full filter blur-xl pointer-events-none" />
              <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-indigo-600/20 rounded-full filter blur-xl pointer-events-none" />

              <div className="text-center relative z-10">
                <span className="text-xs font-bold text-purpleAccent uppercase tracking-widest mb-1 block">Symposium Countdown</span>
                <h3 className="text-lg font-bold text-white mb-6 line-clamp-1">
                  {featuredEvents[0] ? featuredEvents[0].title : 'NexTech 2026'}
                </h3>

                <div className="grid grid-cols-4 gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-2xl font-black text-white border border-white/10 shadow-lg">
                      {countdown.days}
                    </div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mt-2">Days</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-2xl font-black text-white border border-white/10 shadow-lg">
                      {countdown.hours}
                    </div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mt-2">Hours</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-2xl font-black text-white border border-white/10 shadow-lg">
                      {countdown.minutes}
                    </div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mt-2">Min</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-2xl font-black text-white border border-white/10 shadow-lg">
                      {countdown.seconds}
                    </div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mt-2">Sec</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Premium Statistics Cards Grid */}
      <section className="px-6 py-12 relative z-10 max-w-6xl mx-auto -mt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="rounded-2xl p-6 glass-card border border-white/5 flex flex-col justify-center text-center">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Total Events</span>
            <span className="text-3xl md:text-4xl font-extrabold text-white"><AnimatedCounter value={totalEvents} /></span>
          </div>
          <div className="rounded-2xl p-6 glass-card border border-white/5 flex flex-col justify-center text-center">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Registered Attendees</span>
            <span className="text-3xl md:text-4xl font-extrabold text-purpleAccent"><AnimatedCounter value={totalSimulatedParticipants} /></span>
          </div>
          <div className="rounded-2xl p-6 glass-card border border-white/5 flex flex-col justify-center text-center">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Departments</span>
            <span className="text-3xl md:text-4xl font-extrabold text-white"><AnimatedCounter value={departmentsCount} /></span>
          </div>
          <div className="rounded-2xl p-6 glass-card border border-white/5 flex flex-col justify-center text-center">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Workshops</span>
            <span className="text-3xl md:text-4xl font-extrabold text-purpleAccent"><AnimatedCounter value={totalWorkshops} /></span>
          </div>
        </div>
      </section>

      {/* Featured/Upcoming Events Carousel */}
      {featuredEvents.length > 0 && (
        <section className="px-6 py-20 max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-purpleAccent uppercase tracking-widest">Featured events</span>
              <h2 className="text-3xl font-extrabold font-serif text-white mt-1">Highlighted Competitions</h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handlePrevSlide} className="w-10 h-10 rounded-full glass border border-white/10 hover:border-purpleAccent flex items-center justify-center text-slate-300 hover:text-white transition-all"><ChevronLeft className="w-5 h-5" /></button>
              <button onClick={handleNextSlide} className="w-10 h-10 rounded-full glass border border-white/10 hover:border-purpleAccent flex items-center justify-center text-slate-300 hover:text-white transition-all"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>

          <div className="overflow-hidden w-full relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredEvents.map((ev, idx) => {
                const occupancy = getEventOccupancy(ev, registrations);
                const poster = ev.posterUrl || getPosterSvg(ev.title, ev.department);
                const badge = getBadgeProps(occupancy.statusBadge);
                
                return (
                  <motion.div 
                    key={ev.id} 
                    className="flex flex-col rounded-3xl glass-card border border-white/5 overflow-hidden h-full group"
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="h-44 relative bg-slate-950 overflow-hidden">
                      <img src={poster} alt={ev.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 right-4 z-10">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase border ${badge.style}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${badge.dotStyle}`} /> {occupancy.statusBadge}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 z-10 px-3 py-1 rounded bg-black/60 backdrop-blur border border-white/10 text-[10px] font-bold text-purpleAccent tracking-wide">
                        {ev.department}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-grow text-left">
                      <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-purpleAccent" /> {formatSimpleDate(ev.date)}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purpleAccent" /> {ev.venue.split(',')[0]}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-purpleAccent transition-colors">{ev.title}</h3>
                      <p className="text-sm text-slate-400 line-clamp-2 mb-6 leading-relaxed flex-grow">{ev.description}</p>
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-500 font-bold uppercase">Seats Remaining</span>
                          <span className="text-sm font-bold text-white">{occupancy.remaining} / {ev.maxParticipants}</span>
                        </div>
                        <a href={`#event-details?id=${ev.id}`} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-purpleAccent text-xs font-bold transition-all duration-300">
                          Details
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

// --- EVENTS LIST VIEW ---
function EventsListView({ events, registrations, queryParams }) {
  const [search, setSearch] = useState(queryParams.get('search') || '');
  const [dept, setDept] = useState(queryParams.get('dept') || 'All');
  const [type, setType] = useState(queryParams.get('type') || 'All');
  const [dateRange, setDateRange] = useState(queryParams.get('dateRange') || 'All');

  // Filter computation
  const filteredEvents = events.filter(ev => {
    if (ev.status !== 'Published') return false;
    
    const matchesSearch = ev.title.toLowerCase().includes(search.toLowerCase()) || 
                          ev.description.toLowerCase().includes(search.toLowerCase()) ||
                          ev.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesDept = dept === 'All' || ev.department === dept;
    const matchesType = type === 'All' || ev.type === type;
    
    let matchesDate = true;
    const evDate = new Date(ev.date);
    const today = new Date();
    today.setHours(0,0,0,0);
    
    if (dateRange === 'today') {
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      matchesDate = evDate >= today && evDate < tomorrow;
    } else if (dateRange === 'week') {
      const nextWeek = new Date(today);
      nextWeek.setDate(nextWeek.getDate() + 7);
      matchesDate = evDate >= today && evDate <= nextWeek;
    } else if (dateRange === 'month') {
      const nextMonth = new Date(today);
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      matchesDate = evDate >= today && evDate <= nextMonth;
    }
    
    return matchesSearch && matchesDept && matchesType && matchesDate;
  });

  return (
    <section className="px-6 py-12 max-w-7xl mx-auto flex-grow flex flex-col">
      <div className="mb-10 text-left">
        <span className="text-xs font-bold text-purpleAccent uppercase tracking-widest">Explore and Filter</span>
        <h1 className="text-3xl md:text-5xl font-extrabold font-serif text-white mt-1">Symposium Events</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-grow">
        
        {/* Filter Sidebar */}
        <aside className="lg:col-span-1 glass-card border border-white/5 rounded-3xl p-6 h-fit sticky top-24">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Sidebar Filters</h3>
            <button 
              onClick={() => { setSearch(''); setDept('All'); setType('All'); setDateRange('All'); }} 
              className="text-xs font-semibold text-purpleAccent hover:underline"
            >
              Reset All
            </button>
          </div>

          <div className="flex flex-col gap-5 text-left">
            <div>
              <label className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 block">Department</label>
              <select 
                value={dept} 
                onChange={(e) => setDept(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-slate-900/60 border border-white/10 text-sm text-white focus:border-purpleAccent focus:outline-none"
              >
                <option value="All">All Departments</option>
                <option value="CS Dept">CS Dept</option>
                <option value="ECE Dept">ECE Dept</option>
                <option value="MBA Dept">MBA Dept</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil Dept">Civil Dept</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 block">Event Type</label>
              <select 
                value={type} 
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-slate-900/60 border border-white/10 text-sm text-white focus:border-purpleAccent focus:outline-none"
              >
                <option value="All">All Types</option>
                <option value="Technical">Technical</option>
                <option value="Cultural">Cultural</option>
                <option value="Workshop">Workshop</option>
                <option value="Seminar">Seminar</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 block">Date Range</label>
              <select 
                value={dateRange} 
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-slate-900/60 border border-white/10 text-sm text-white focus:border-purpleAccent focus:outline-none"
              >
                <option value="All">Anytime</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Listings panel */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Search Bar */}
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search event title, keywords, tags..." 
              className="w-full py-3 pl-12 pr-6 rounded-2xl glass border border-white/10 focus:border-purpleAccent focus:outline-none text-sm text-white transition-all shadow-md placeholder-slate-500"
            />
          </div>

          {/* Grid list */}
          {filteredEvents.length === 0 ? (
            <div className="rounded-3xl p-12 glass border border-white/10 text-center max-w-md mx-auto my-12">
              <Compass className="w-12 h-12 text-purpleAccent mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-bold text-white mb-2">No Matching Events</h3>
              <p className="text-xs text-slate-400 mb-6 leading-relaxed">We couldn't locate any events matching your filter selections. Try searching for other terms.</p>
              <button 
                onClick={() => { setSearch(''); setDept('All'); setType('All'); setDateRange('All'); }} 
                className="px-6 py-2.5 rounded-full bg-purpleAccent text-xs font-bold shadow-neon text-white"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredEvents.map(ev => {
                const occupancy = getEventOccupancy(ev, registrations);
                const poster = ev.posterUrl || getPosterSvg(ev.title, ev.department);
                const badge = getBadgeProps(occupancy.statusBadge);

                return (
                  <motion.div 
                    key={ev.id}
                    className="flex flex-col rounded-3xl glass-card border border-white/5 overflow-hidden h-full group text-left"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="h-44 relative overflow-hidden bg-slate-950">
                      <img src={poster} alt={ev.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 right-4 z-10">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase border ${badge.style}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${badge.dotStyle}`} /> {occupancy.statusBadge}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 z-10 px-3 py-1 rounded bg-black/60 backdrop-blur border border-white/10 text-[10px] font-bold text-purpleAccent">
                        {ev.department}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-4 text-[11px] text-slate-400 mb-3">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-purpleAccent" /> {formatSimpleDate(ev.date)}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purpleAccent" /> {ev.venue.split(',')[0]}</span>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-purpleAccent transition-colors">{ev.title}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">{ev.description}</p>
                      
                      <div className="flex flex-wrap gap-1 mb-5">
                        {ev.tags.map(t => <span key={t} className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-bold text-slate-400">#{t}</span>)}
                      </div>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-500 font-bold uppercase">Seats Available</span>
                          <span className="text-sm font-bold text-white">{occupancy.remaining} / {ev.maxParticipants}</span>
                        </div>
                        <div className="flex gap-2">
                          <a href={`#event-details?id=${ev.id}`} className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold transition-all">
                            Details
                          </a>
                          <a 
                            href={`#register?id=${ev.id}`} 
                            className={`px-3 py-2 rounded-xl bg-purpleAccent text-xs font-bold shadow-neon transition-all ${occupancy.statusBadge === 'Closed' ? 'pointer-events-none opacity-40' : ''}`}
                          >
                            Register
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

// --- EVENT DETAILS VIEW ---
function EventDetailsView({ eventId, events, registrations }) {
  const [event, setEvent] = useState(null);
  const [occupancy, setOccupancy] = useState(null);
  
  useEffect(() => {
    const ev = events.find(e => e.id === eventId);
    if (ev) {
      setEvent(ev);
      setOccupancy(getEventOccupancy(ev, registrations));
    }
  }, [eventId, events, registrations]);

  if (!event || !occupancy) return <div className="text-center py-20 text-slate-400">Loading details...</div>;

  const percentageFilled = ((occupancy.registered) / event.maxParticipants) * 100;
  const poster = event.posterUrl || getPosterSvg(event.title, event.department);
  const mapSvg = getVenueMapSvg(event.venue);
  const badge = getBadgeProps(occupancy.statusBadge);

  return (
    <div className="w-full text-left">
      {/* Detail Banner */}
      <section className="bg-gradient-to-r from-navyDark to-slate-950 py-16 border-b border-purpleAccent/25 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purpleAccent/10 filter blur-3xl rounded-full" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase border ${badge.style} mb-4`}>
              <span className={`w-1.5 h-1.5 rounded-full ${badge.dotStyle}`} /> {occupancy.statusBadge}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-serif text-white mb-2">{event.title}</h1>
            <p className="text-slate-400 text-sm">
              Organized by <span className="text-purpleAccent font-bold">{event.department}</span> • Category: {event.type}
            </p>
          </div>
          <div className="glass px-6 py-4 rounded-2xl border border-white/10">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Seats Remaining</span>
            <span className="text-2xl font-black text-white">{occupancy.remaining} <span className="text-sm font-normal text-slate-500">/ {event.maxParticipants} Left</span></span>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          <div className="rounded-3xl overflow-hidden max-h-96 bg-slate-950 border border-white/10">
            <img src={poster} alt={event.title} className="w-full h-full object-cover" />
          </div>

          <div className="rounded-3xl p-8 glass-card border border-white/5">
            <h2 className="text-xl font-bold font-serif mb-4 text-white pb-3 border-b border-white/5">Event Description</h2>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{event.description}</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {event.tags.map(t => <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-xs font-semibold text-slate-300">#{t}</span>)}
            </div>
          </div>

          {/* Agenda stepper */}
          {event.agenda && event.agenda.length > 0 && (
            <div className="rounded-3xl p-8 glass-card border border-white/5">
              <h2 className="text-xl font-bold font-serif mb-6 text-white pb-3 border-b border-white/5">Symposium Agenda</h2>
              <div className="flex flex-col gap-6 relative pl-6 border-l-2 border-white/10">
                {event.agenda.map((ag, idx) => (
                  <div key={idx} className="relative">
                    {/* Node Dot */}
                    <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-purpleAccent border-2 border-slate-950" />
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                      <span className="text-xs font-extrabold text-purpleAccent bg-purpleAccent/10 px-2 py-0.5 rounded border border-purpleAccent/25">{ag.time}</span>
                      <h4 className="text-sm font-bold text-white">{ag.activity}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Speakers */}
          {event.speakers && event.speakers.length > 0 && (
            <div className="rounded-3xl p-8 glass-card border border-white/5">
              <h2 className="text-xl font-bold font-serif mb-6 text-white pb-3 border-b border-white/5">Keynote Speakers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {event.speakers.map((sp, idx) => {
                  const avatar = sp.photoUrl || getAvatarSvg(sp.name.split(' ').map(n => n[0]).join(''));
                  return (
                    <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 items-center">
                      <img src={avatar} alt={sp.name} className="w-14 h-14 rounded-full border border-purpleAccent/40 object-cover" />
                      <div>
                        <h4 className="text-sm font-bold text-white">{sp.name}</h4>
                        <p className="text-xs text-slate-400 mt-1 leading-normal">{sp.bio}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar column */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          <aside className="rounded-3xl p-6 glass-card border border-white/5">
            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-6 pb-2 border-b border-white/5">Symposium Details</h3>
            
            <div className="flex flex-col gap-4 text-sm mb-6">
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-purpleAccent"><Calendar className="w-4 h-4" /></div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Date</div>
                  <div className="font-bold text-white">{formatSimpleDate(event.date)}</div>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-purpleAccent"><Clock className="w-4 h-4" /></div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Reporting Hours</div>
                  <div className="font-bold text-white">{event.time} AM</div>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-purpleAccent"><MapPin className="w-4 h-4" /></div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Venue</div>
                  <div className="font-bold text-white">{event.venue}</div>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-purpleAccent"><Users className="w-4 h-4" /></div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Enrollment Mode</div>
                  <div className="font-bold text-white">{event.isTeam ? `Teams (Size 2-${event.teamSize})` : 'Individual Participation'}</div>
                </div>
              </div>
            </div>

            {/* Occupancy bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs font-bold text-slate-400 mb-1.5">
                <span>OCCUPANCY STATUS</span>
                <span>{Math.round(percentageFilled)}% SECURED</span>
              </div>
              <div className="h-2 rounded-full bg-slate-900 border border-white/5 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purpleAccent to-indigo-500 transition-all duration-500" style={{ width: `${percentageFilled}%` }} />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 font-bold mt-1.5">
                <span>Deadline: {formatSimpleDate(event.deadline)}</span>
                <span>{occupancy.remaining} Seats Left</span>
              </div>
            </div>

            {/* CTAs */}
            {occupancy.statusBadge === 'Closed' ? (
              <button className="w-full py-3 rounded-full bg-slate-900 border border-white/10 text-slate-500 text-sm font-bold cursor-not-allowed" disabled>
                Registrations Closed
              </button>
            ) : (
              <a href={`#register?id=${event.id}`} className="w-full py-3 rounded-full bg-gradient-to-r from-purpleAccent to-indigo-600 font-bold text-sm text-center shadow-neon hover:shadow-neonGlow transition-all duration-300 flex items-center justify-center gap-2">
                <UserCheck className="w-4 h-4" /> Apply For Event
              </a>
            )}

            {/* Share link */}
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-center gap-4">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Share:</span>
              <button 
                onClick={() => { navigator.clipboard.writeText(window.location.href); alert('URL Copied to clipboard!'); }}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-purpleAccent hover:text-white text-slate-400 flex items-center justify-center transition-colors"
                title="Copy URL"
              >
                <Link2 className="w-4 h-4" />
              </button>
            </div>
          </aside>

          {/* Map card */}
          <div className="rounded-3xl p-6 glass-card border border-white/5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Venue Directions Map</h3>
            <img src={mapSvg} alt="Map representation" className="w-full rounded-2xl border border-white/10 shadow" />
          </div>

        </div>

      </div>
    </div>
  );
}

// --- REGISTRATION FORM VIEW ---
function RegisterFormView({ eventId, events: allEvents = [], registrations = [], showToast, onUpdate }) {
  console.log('RegisterFormView Render:', { eventId, allEventsLength: allEvents.length, registrationsLength: registrations.length });
  const publishedEvents = (allEvents || []).filter(e => e.status === 'Published');
  const [selectedEventId, setSelectedEventId] = useState(eventId || '');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [year, setYear] = useState('');
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState('');
  const [special, setSpecial] = useState('');
  
  // Validation status states
  const [validated, setValidated] = useState(false);
  const [ticket, setTicket] = useState(null); // ticket representation on success

  const selectedEvent = publishedEvents.find(e => e.id === selectedEventId);
  const occupancy = selectedEvent ? getEventOccupancy(selectedEvent, registrations) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidated(true);

    // Basic validity checks
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isPhoneValid = /^[0-9]{10}$/.test(phone);
    const isNameValid = name.trim().length >= 3;
    const isCollegeValid = college.trim().length >= 5;
    const isYearValid = year !== '';
    const isEventValid = selectedEventId !== '';

    let isTeamValid = true;
    if (selectedEvent && selectedEvent.isTeam) {
      isTeamValid = teamName.trim().length >= 3 && teamMembers !== '';
    }

    if (!isEmailValid || !isPhoneValid || !isNameValid || !isCollegeValid || !isYearValid || !isEventValid || !isTeamValid) {
      showToast('Validation Error', 'Please complete all required fields correctly.', 'error');
      return;
    }

    if (occupancy && occupancy.statusBadge === 'Closed') {
      showToast('Registration Refused', 'This event has been closed due to occupancy limits or deadlines.', 'error');
      return;
    }

    // Build saved object
    const regData = {
      eventId: selectedEventId,
      fullName: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      collegeDept: college.trim(),
      yearOfStudy: year,
      specialRequirements: special.trim(),
      status: 'Pending',
      teamName: selectedEvent.isTeam ? teamName.trim() : '',
      membersCount: selectedEvent.isTeam ? parseInt(teamMembers) : 1
    };

    try {
      const saved = await DB.saveRegistration(regData);
      if (onUpdate) await onUpdate();
      showToast('Success', 'Your registration has been queued for review!', 'success');
      setTicket(saved);
      
      // Fire confetti effect if available
      if (window.confetti) {
        window.confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    } catch (err) {
      showToast('Error', 'Failed to submit registration.', 'error');
    }
  };

  return (
    <section className="px-6 py-16 flex-grow flex items-center justify-center">
      <div className="max-w-xl w-full">
        
        {ticket ? (
          /* Confirmation Ticket Card overlay */
          <div className="rounded-3xl p-8 glass-card border-2 border-dashed border-purpleAccent shadow-2xl relative text-left printable-area">
            {/* Ticket punches */}
            <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-darkBg border-r border-white/10 -translate-y-1/2 print-hide" />
            <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-darkBg border-l border-white/10 -translate-y-1/2 print-hide" />

            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto mb-3"><Check className="w-6 h-6" /></div>
              <h2 className="text-2xl font-bold font-serif text-white">Registration Ticket Generated</h2>
              <p className="text-xs text-slate-500 mt-1">Review validation and reporting requirements below.</p>
            </div>

            <div className="bg-slate-900/60 border border-white/10 rounded-2xl px-5 py-4 flex items-center justify-between mb-6">
              <span className="text-xs font-bold text-slate-400">REGISTRATION ID</span>
              <span className="text-lg font-black text-purpleAccent tracking-wide">{ticket.id}</span>
            </div>

            <div className="space-y-3.5 mb-8 text-xs">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-400">Full Name</span>
                <span className="font-bold text-white">{ticket.fullName}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-400">Symposium Event</span>
                <span className="font-bold text-white">{selectedEvent ? selectedEvent.title : ''}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-400">Department</span>
                <span className="font-bold text-white">{selectedEvent ? selectedEvent.department : ''}</span>
              </div>
              {selectedEvent && selectedEvent.isTeam && (
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-slate-400">Team Details</span>
                  <span className="font-bold text-white">{ticket.teamName} ({ticket.membersCount} Members)</span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-400">Submission Date</span>
                <span className="font-bold text-white">{ticket.registrationDate}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-400">Enrollment Status</span>
                <span className="font-bold text-amber-500">{ticket.status}</span>
              </div>
            </div>

            <div className="flex gap-4 print-hide">
              <button 
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> Download Ticket
              </button>
              <a href="#events" className="flex-1 py-3 rounded-full bg-gradient-to-r from-purpleAccent to-indigo-600 font-bold text-xs text-white text-center flex items-center justify-center gap-2">
                All Events <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ) : (
          /* Plain Form */
          <div className="rounded-3xl p-8 glass shadow-xl border border-white/10 text-left">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold font-serif text-white">Symposium Registration</h1>
              <p className="text-xs text-slate-400 mt-1">Enroll in technical and cultural symposium events at Synthesia Campus.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Event dropdown */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Choose Event *</label>
                <select
                  value={selectedEventId}
                  onChange={(e) => { setSelectedEventId(e.target.value); setValidated(false); }}
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/60 border text-sm text-white focus:outline-none focus:border-purpleAccent ${validated && selectedEventId === '' ? 'border-red-500' : 'border-white/10'}`}
                  required
                >
                  <option value="" disabled>Select event...</option>
                  {publishedEvents.map(ev => {
                    const occ = getEventOccupancy(ev, registrations);
                    const disabled = occ.statusBadge === 'Closed';
                    return (
                      <option key={ev.id} value={ev.id} disabled={disabled}>
                        {ev.title} - {ev.department} {disabled ? '(CLOSED)' : `(${occ.remaining} left)`}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full name */}
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className={`w-full px-4 py-2.5 rounded-xl glass-input text-sm ${validated && name.trim().length < 3 ? 'is-invalid' : ''}`}
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Email Address *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@gmail.com"
                    className={`w-full px-4 py-2.5 rounded-xl glass-input text-sm ${validated && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'is-invalid' : ''}`}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Phone Number *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className={`w-full px-4 py-2.5 rounded-xl glass-input text-sm ${validated && !/^[0-9]{10}$/.test(phone) ? 'is-invalid' : ''}`}
                    required
                  />
                </div>

                {/* Year */}
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Year of Study *</label>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-900/60 border text-sm text-white focus:outline-none focus:border-purpleAccent ${validated && year === '' ? 'border-red-500' : 'border-white/10'}`}
                    required
                  >
                    <option value="" disabled>Select year...</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>
              </div>

              {/* College */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">College & Department *</label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="Synthesia College - Computer Science"
                  className={`w-full px-4 py-2.5 rounded-xl glass-input text-sm ${validated && college.trim().length < 5 ? 'is-invalid' : ''}`}
                  required
                />
              </div>

              {/* Team fields (Framer Motion check) */}
              {selectedEvent && selectedEvent.isTeam && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="p-4 rounded-2xl bg-white/5 border border-purpleAccent/20 flex flex-col gap-4 text-left"
                >
                  <span className="text-xs font-bold text-purpleAccent uppercase tracking-wide">Team Details</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Team Name *</label>
                      <input
                        type="text"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="ByteBusters"
                        className={`w-full px-4 py-2 rounded-xl glass-input text-xs ${validated && teamName.trim().length < 3 ? 'is-invalid' : ''}`}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Team Size *</label>
                      <select
                        value={teamMembers}
                        onChange={(e) => setTeamMembers(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-purpleAccent"
                        required
                      >
                        <option value="" disabled>Select...</option>
                        {Array.from({ length: selectedEvent.teamSize - 1 }, (_, i) => {
                          const size = i + 2;
                          return <option key={size} value={size}>{size} Members</option>;
                        })}
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Special */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Special Requirements</label>
                <textarea
                  value={special}
                  onChange={(e) => setSpecial(e.target.value)}
                  rows="2"
                  placeholder="E.g. Food options, prototype display outlet boards..."
                  className="w-full px-4 py-2 rounded-xl glass-input text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-purpleAccent to-indigo-600 font-bold text-sm text-center shadow-neon hover:shadow-neonGlow active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" /> Submit Registration
              </button>

            </form>
          </div>
        )}

      </div>
    </section>
  );
}

// --- ABOUT VIEW ---
function AboutView() {
  return (
    <div className="w-full text-left">
      <section className="bg-gradient-to-r from-navyDark to-slate-950 py-16 border-b border-purpleAccent/25 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold font-serif text-white mb-4">About Synthesia Campus</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            Pioneering technology and shaping business leaders through high-impact campus events and peer networking.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl md:text-4xl font-extrabold font-serif text-white mb-6">Academic Excellence meets Innovation</h2>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            Established in 1994, Synthesia Campus has been a hotbed of academic engineering and management developments. Our national-level symposium invites student groups from over 150 colleges across the state to share concepts, run robo-combats, and present machine learning designs.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed mb-6">
            Each department organizes their separate events within a cohesive umbrella portal. It permits rapid tracking of participants, instant confirmation codes generation, and clean feedback routes.
          </p>
          <div className="flex gap-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purpleAccent/10 border border-purpleAccent/30 text-xs font-bold text-purpleAccent"><Check className="w-3.5 h-3.5" /> ISO 9001 Certified Campus</span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purpleAccent/10 border border-purpleAccent/30 text-xs font-bold text-purpleAccent"><Check className="w-3.5 h-3.5" /> 10k+ Alumni Network</span>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="max-w-sm w-full rounded-3xl p-8 glass text-center border border-white/10 shadow-xl">
            <div className="w-14 h-14 bg-gradient-to-tr from-purpleAccent to-indigo-600 rounded-2xl flex items-center justify-center font-serif text-2xl font-black text-white shadow-neon mx-auto mb-6">S</div>
            <h3 className="text-xl font-bold text-white mb-2">Synthesia Campus</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">Connecting students, mentors, and corporate leaders inside single unified ecosystems.</p>
            <a href="#events" className="w-full py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold transition-all flex items-center justify-center gap-1.5">
              Explore Events <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- ADMIN LOGIN VIEW ---
function AdminLoginView({ showToast, setAdminSession }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('admin_session', 'true');
      setAdminSession(true);
      showToast('Logged In', 'Welcome back, Coordinator.', 'success');
      window.location.hash = '#admin-dashboard';
    } else {
      showToast('Denied', 'Incorrect credentials specified.', 'error');
    }
  };

  return (
    <section className="px-6 py-16 flex-grow flex items-center justify-center">
      <div className="max-w-sm w-full rounded-3xl p-8 glass border border-white/10 shadow-2xl text-left">
        <div className="w-12 h-12 bg-gradient-to-tr from-purpleAccent to-indigo-600 rounded-2xl flex items-center justify-center font-serif text-xl font-black text-white shadow-neon mx-auto mb-6">S</div>
        
        <h1 className="text-2xl font-bold font-serif text-white text-center mb-1">Coordinator Portal</h1>
        <p className="text-[11px] text-slate-400 text-center mb-8">Provide administration privileges credentials to access dashboards.</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 font-bold uppercase mb-2 block">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin" 
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              required 
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 font-bold uppercase mb-2 block">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              required 
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 rounded-full bg-gradient-to-r from-purpleAccent to-indigo-600 font-bold text-sm text-center shadow-neon hover:shadow-neonGlow transition-all flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" /> Authenticate Login
          </button>
        </form>

        <p className="text-[10px] text-slate-500 text-center mt-6">Demo credentials: admin / admin123</p>
      </div>
    </section>
  );
}

// --- ADMIN SHELL LAYOUT ---
function AdminLayoutShell({ children, activeItem }) {
  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('admin_session');
    window.location.hash = '#admin-login';
    window.location.reload();
  };

  return (
    <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-var(--navbar-height))] bg-slate-950/20 text-left">
      {/* Sidebar */}
      <aside className="lg:col-span-2 bg-slate-950/80 border-r border-white/5 py-8 flex flex-col gap-8">
        <div className="px-6 pb-6 border-b border-white/5">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purpleAccent to-indigo-600 flex items-center justify-center font-serif text-sm font-black text-white shadow">S</div>
            <span className="text-sm font-bold text-white tracking-wide uppercase">SYNTH<span className="text-purpleAccent">ADMIN</span></span>
          </a>
        </div>

        <nav className="flex-grow flex flex-col gap-1 px-4">
          <a 
            href="#admin-dashboard" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeItem === 'dashboard' ? 'bg-purpleAccent/10 text-purpleAccent border-l-4 border-purpleAccent' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </a>
          <a 
            href="#admin-registrations" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeItem === 'registrations' ? 'bg-purpleAccent/10 text-purpleAccent border-l-4 border-purpleAccent' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <Users className="w-4 h-4" /> Registrations
          </a>
          <a 
            href="#admin-event-form" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeItem === 'add-event' ? 'bg-purpleAccent/10 text-purpleAccent border-l-4 border-purpleAccent' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <PlusCircle className="w-4 h-4" /> Add Event
          </a>
          <a 
            href="#events" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <Globe className="w-4 h-4" /> Public Portal
          </a>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all mt-auto focus:outline-none"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </nav>
      </aside>

      {/* Main panel content */}
      <div className="lg:col-span-10 p-6 md:p-8 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}

// --- ADMIN DASHBOARD VIEW ---
function AdminDashboardView({ events, registrations, showToast, setAdminSession }) {
  const barChartRef = useRef(null);
  const lineChartRef = useRef(null);
  const barInstance = useRef(null);
  const lineInstance = useRef(null);

  // Computations
  const totalEvents = events.length;
  const totalRegistrations = registrations.length;
  
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const upcomingEvents = events.filter(e => new Date(e.date) >= today && e.status === 'Published').length;
  
  // Weekly events
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);
  const weeklyEvents = events.filter(e => {
    const d = new Date(e.date);
    return d >= today && d <= nextWeek && e.status === 'Published';
  }).length;

  const sortedRegs = [...registrations].sort((a,b) => new Date(b.registrationDate) - new Date(a.registrationDate)).slice(0, 5);

  useEffect(() => {
    // Check global Chart object from script
    const ChartJS = window.Chart;
    if (!ChartJS) return;

    // Destroy existing charts to prevent canvas re-use errors
    if (barInstance.current) barInstance.current.destroy();
    if (lineInstance.current) lineInstance.current.destroy();

    // 1. BAR CHART: Occupancy rates
    const labels = events.map(e => e.title);
    const occupancyData = events.map(e => getEventOccupancy(e, registrations).registered);

    const barCtx = barChartRef.current;
    if (barCtx) {
      barInstance.current = new ChartJS(barCtx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Registrations',
            data: occupancyData,
            backgroundColor: 'rgba(168, 85, 247, 0.7)',
            borderColor: '#A855F7',
            borderWidth: 1.5,
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8' } },
            x: { grid: { display: false }, ticks: { color: '#94A3B8' } }
          }
        }
      });
    }

    // 2. LINE CHART: Cumulative trend
    const grouped = {};
    registrations.forEach(r => {
      const d = r.registrationDate.split(' ')[0];
      grouped[d] = (grouped[d] || 0) + 1;
    });
    
    const sortedDates = Object.keys(grouped).sort();
    let cumulative = 0;
    const dataPoints = sortedDates.map(date => {
      cumulative += grouped[date];
      return cumulative;
    });

    const formattedDates = sortedDates.map(dateStr => {
      const d = new Date(dateStr);
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return `${months[d.getMonth()]} ${d.getDate()}`;
    });

    const lineCtx = lineChartRef.current;
    if (lineCtx) {
      lineInstance.current = new ChartJS(lineCtx, {
        type: 'line',
        data: {
          labels: formattedDates,
          datasets: [{
            label: 'Cumulative Registrations',
            data: dataPoints,
            backgroundColor: 'rgba(168, 85, 247, 0.1)',
            borderColor: '#A855F7',
            borderWidth: 3,
            fill: true,
            tension: 0.3,
            pointBackgroundColor: '#A855F7',
            pointBorderColor: '#FFFFFF',
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8' } },
            x: { grid: { display: false }, ticks: { color: '#94A3B8' } }
          }
        }
      });
    }

    return () => {
      if (barInstance.current) barInstance.current.destroy();
      if (lineInstance.current) lineInstance.current.destroy();
    };
  }, [events, registrations]);

  return (
    <AdminLayoutShell activeItem="dashboard">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Administration Dashboard</h1>
          <p className="text-xs text-slate-400 mt-1">Overview of event participation rate and college registrations trends.</p>
        </div>
        <a href="#admin-event-form" className="px-5 py-2.5 rounded-xl bg-purpleAccent text-xs font-bold shadow-neon hover:shadow-neonGlow transition-all duration-300">
          + Add New Event
        </a>
      </div>

      {/* Stats Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="rounded-2xl p-5 glass border border-white/5 flex items-center justify-between shadow">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Total Events</span>
            <span className="text-2xl font-extrabold text-white">{totalEvents}</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-purpleAccent/10 text-purpleAccent flex items-center justify-center"><Calendar className="w-5 h-5" /></div>
        </div>

        <div className="rounded-2xl p-5 glass border border-white/5 flex items-center justify-between shadow">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Total Registrations</span>
            <span className="text-2xl font-extrabold text-white">{totalRegistrations}</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-purpleAccent/10 text-purpleAccent flex items-center justify-center"><Users className="w-5 h-5" /></div>
        </div>

        <div className="rounded-2xl p-5 glass border border-white/5 flex items-center justify-between shadow">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Upcoming Events</span>
            <span className="text-2xl font-extrabold text-white">{upcomingEvents}</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-purpleAccent/10 text-purpleAccent flex items-center justify-center"><Compass className="w-5 h-5" /></div>
        </div>

        <div className="rounded-2xl p-5 glass border border-white/5 flex items-center justify-between shadow">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Events This Week</span>
            <span className="text-2xl font-extrabold text-white">{weeklyEvents}</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-purpleAccent/10 text-purpleAccent flex items-center justify-center"><Clock className="w-5 h-5" /></div>
        </div>
      </div>

      {/* Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="rounded-3xl p-6 glass border border-white/5 shadow-md">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Event Occupancy Rates</h3>
          <div className="h-60 relative w-full">
            <canvas ref={barChartRef}></canvas>
          </div>
        </div>

        <div className="rounded-3xl p-6 glass border border-white/5 shadow-md">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Registrations Growth Trend</h3>
          <div className="h-60 relative w-full">
            <canvas ref={lineChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* Recent Feed */}
      <div className="rounded-3xl p-6 glass border border-white/5 shadow-md">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Recent Activities Feed</h3>
        <div className="flex flex-col gap-4">
          {sortedRegs.map(reg => {
            const ev = events.find(e => e.id === reg.eventId);
            const initials = reg.fullName.split(' ').map(n => n[0]).join('');
            const statusStyle = reg.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/35' :
                               (reg.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/35' :
                                'bg-red-500/10 text-red-500 border border-red-500/35');
            return (
              <div key={reg.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purpleAccent/15 text-purpleAccent flex items-center justify-center font-bold text-sm">{initials}</div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{reg.fullName} <span className="font-normal text-xs text-slate-500">({reg.email})</span></h4>
                    <p className="text-xs text-slate-400 mt-0.5">Enrolled for <span className="text-white font-bold">{ev ? ev.title : 'Deleted Event'}</span> • {reg.collegeDept}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className={`px-2 py-0.5 rounded-full ${statusStyle}`}>{reg.status}</span>
                  <span className="text-slate-500">{reg.registrationDate}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayoutShell>
  );
}

// --- ADMIN REGISTRATIONS TABLE VIEW ---
function AdminRegistrationsView({ events, registrations, showToast, onUpdate }) {
  const [search, setSearch] = useState('');
  const [filterEvent, setFilterEvent] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortCol, setSortCol] = useState('registrationDate');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeModalReg, setActiveModalReg] = useState(null); // active detail modal

  // Filtering list
  const getFiltered = () => {
    let list = [...registrations];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(r => 
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.collegeDept.toLowerCase().includes(q)
      );
    }

    if (filterEvent !== 'All') {
      list = list.filter(r => r.eventId === filterEvent);
    }

    if (filterStatus !== 'All') {
      list = list.filter(r => r.status === filterStatus);
    }

    list.sort((a,b) => {
      let valA = a[sortCol];
      let valB = b[sortCol];

      if (sortCol === 'eventId') {
        const evA = events.find(e => e.id === a.eventId);
        const evB = events.find(e => e.id === b.eventId);
        valA = evA ? evA.title : '';
        valB = evB ? evB.title : '';
      }

      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });

    return list;
  };

  const list = getFiltered();

  // Sort header triggers
  const handleSort = (col) => {
    if (sortCol === col) {
      setSortAsc(!sortAsc);
    } else {
      setSortCol(col);
      setSortAsc(true);
    }
  };

  // Checkbox selects
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(list.map(r => r.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleRowSelect = (id, checked) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id]);
    } else {
      setSelectedIds(prev => prev.filter(item => item !== id));
    }
  };

  // Bulk actions
  const handleBulkConfirm = async () => {
    if (selectedIds.length === 0) return;
    try {
      await Promise.all(selectedIds.map(id => DB.updateRegistrationStatus(id, 'Confirmed')));
      showToast('Success', `Confirmed ${selectedIds.length} registrations.`, 'success');
      setSelectedIds([]);
      onUpdate();
    } catch (err) {
      showToast('Error', 'Failed to confirm registrations.', 'error');
    }
  };

  const handleBulkCancel = async () => {
    if (selectedIds.length === 0) return;
    try {
      await Promise.all(selectedIds.map(id => DB.updateRegistrationStatus(id, 'Cancelled')));
      showToast('Info', `Cancelled ${selectedIds.length} registrations.`, 'info');
      setSelectedIds([]);
      onUpdate();
    } catch (err) {
      showToast('Error', 'Failed to cancel registrations.', 'error');
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (list.length === 0) return;
    
    let csv = "ID,Name,Email,Phone,Event,College Department,Year of Study,Team Name,Team Members,Special Requirements,Registration Date,Status\n";
    
    list.forEach(r => {
      const ev = events.find(e => e.id === r.eventId);
      csv += `${r.id},"${r.fullName.replace(/"/g, '""')}",${r.email},${r.phone},"${ev ? ev.title : 'Deleted'}",` +
             `"${r.collegeDept.replace(/"/g, '""')}",${r.yearOfStudy},"${r.teamName || ''}",${r.membersCount || 1},` +
             `"${(r.specialRequirements || '').replace(/"/g, '""')}",${r.registrationDate},${r.status}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `synthesia-registrations-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloaded', 'CSV spreadsheet file downloaded.', 'success');
  };

  return (
    <AdminLayoutShell activeItem="registrations">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Participant Registrations</h1>
        <p className="text-xs text-slate-400 mt-1">Review student enrollment applications and status reports.</p>
      </div>

      <div className="rounded-3xl glass border border-white/5 shadow-md overflow-hidden">
        {/* Table Toolbar controls */}
        <div className="p-4 md:p-6 border-b border-white/5 flex justify-between items-center flex-wrap gap-4">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, ID, college..." 
              className="w-full py-2 pl-9 pr-4 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-purpleAccent"
            />
          </div>

          <div className="flex gap-3 flex-wrap items-center">
            <select 
              value={filterEvent} 
              onChange={(e) => setFilterEvent(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-purpleAccent"
            >
              <option value="All">All Events</option>
              {events.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
            </select>

            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-purpleAccent"
            >
              <option value="All">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button onClick={handleBulkConfirm} disabled={selectedIds.length === 0} className="px-3 py-2 rounded-xl border border-white/10 hover:border-purpleAccent/55 bg-white/5 text-xs font-bold text-white disabled:opacity-40 transition-all flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Confirm</button>
            <button onClick={handleBulkCancel} disabled={selectedIds.length === 0} className="px-3 py-2 rounded-xl border border-white/10 hover:border-red-500/55 bg-white/5 text-xs font-bold text-white disabled:opacity-40 transition-all flex items-center gap-1.5"><XCircle className="w-3.5 h-3.5 text-red-500" /> Cancel</button>
            <button onClick={handleExportCSV} className="px-3 py-2 rounded-xl bg-purpleAccent text-xs font-bold shadow-neon hover:shadow-neonGlow text-white transition-all flex items-center gap-1.5"><Download className="w-3.5 h-3.5" /> CSV Export</button>
          </div>
        </div>

        {/* Table layout */}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/40 border-b border-white/5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4" width="40">
                  <input 
                    type="checkbox" 
                    onChange={handleSelectAll} 
                    checked={list.length > 0 && selectedIds.length === list.length} 
                  />
                </th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('id')}>Reg ID</th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('fullName')}>Name</th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('email')}>Email</th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('eventId')}>Event</th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('collegeDept')}>College/Dept</th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('registrationDate')}>Date</th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('status')}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {list.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-12 text-center text-slate-500">No matching registration items found.</td>
                </tr>
              ) : (
                list.map(reg => {
                  const ev = events.find(e => e.id === reg.eventId);
                  const statusStyle = reg.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-500' :
                                     (reg.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' :
                                      'bg-red-500/10 text-red-500');
                  
                  return (
                    <tr 
                      key={reg.id} 
                      onClick={() => setActiveModalReg(reg)}
                      className="hover:bg-white/5 cursor-pointer transition-colors"
                    >
                      <td className="p-4" onClick={(e) => e.stopPropagation()}>
                        <input 
                          type="checkbox" 
                          checked={selectedIds.includes(reg.id)}
                          onChange={(e) => handleRowSelect(reg.id, e.target.checked)}
                        />
                      </td>
                      <td className="p-4 font-bold text-purpleAccent">{reg.id}</td>
                      <td className="p-4 font-bold text-white">{reg.fullName}</td>
                      <td className="p-4 text-slate-400">{reg.email}</td>
                      <td className="p-4 text-slate-300">{ev ? ev.title : 'Deleted'}</td>
                      <td className="p-4 text-slate-400">{reg.collegeDept}</td>
                      <td className="p-4 text-slate-500">{reg.registrationDate}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full font-bold ${statusStyle}`}>{reg.status}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Participant edit modal overlay */}
      <AnimatePresence>
        {activeModalReg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-md w-full rounded-3xl p-6 glass shadow-2xl border border-white/10 relative text-left"
            >
              <button 
                onClick={() => setActiveModalReg(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold focus:outline-none"
              >
                &times;
              </button>

              <h3 className="text-lg font-bold font-serif mb-6 text-white pb-2 border-b border-white/5">Registration Card: {activeModalReg.id}</h3>

              <div className="mb-6">
                <h4 className="text-base font-bold text-white leading-tight">{activeModalReg.fullName}</h4>
                <p className="text-xs text-slate-400 mt-1">{activeModalReg.email} • {activeModalReg.phone}</p>
              </div>

              <div className="bg-slate-900/60 rounded-2xl p-4 border border-white/5 space-y-2.5 text-xs mb-6">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Target Event</span>
                  <span className="font-bold text-white">{events.find(e => e.id === activeModalReg.eventId)?.title || 'Deleted'}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">College / Dept</span>
                  <span className="font-bold text-white">{activeModalReg.collegeDept}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Year of Study</span>
                  <span className="font-bold text-white">{activeModalReg.yearOfStudy}</span>
                </div>
                {activeModalReg.teamName && (
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-slate-400">Team Details</span>
                    <span className="font-bold text-white">{activeModalReg.teamName} ({activeModalReg.membersCount} Members)</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-400">Special Requests</span>
                  <span className="font-medium text-slate-300 text-right max-w-xs">{activeModalReg.specialRequirements || 'None'}</span>
                </div>
              </div>

              {/* Status workflow selector */}
              <div className="bg-slate-900 rounded-2xl p-4 border border-white/5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Manage Status Workflow</label>
                <div className="flex gap-2">
                  <select 
                    value={activeModalReg.status}
                    onChange={async (e) => {
                      const newStatus = e.target.value;
                      try {
                        await DB.updateRegistrationStatus(activeModalReg.id, newStatus);
                        setActiveModalReg(prev => ({ ...prev, status: newStatus }));
                        showToast('Updated', 'Registration status applied successfully.', 'success');
                        onUpdate();
                      } catch (err) {
                        showToast('Error', 'Failed to update registration status.', 'error');
                      }
                    }}
                    className="flex-grow px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white focus:outline-none focus:border-purpleAccent"
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Pending">Pending</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  <button 
                    onClick={() => setActiveModalReg(null)}
                    className="px-4 py-2 rounded-xl bg-purpleAccent text-xs font-bold shadow text-white"
                  >
                    Done
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminLayoutShell>
  );
}

// --- ADMIN ADD/EDIT EVENT FORM VIEW ---
function AdminEventFormView({ eventId, events, showToast, onUpdate }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [dept, setDept] = useState('CS Dept');
  const [type, setType] = useState('Technical');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [venue, setVenue] = useState('');
  const [max, setMax] = useState(100);
  const [deadline, setDeadline] = useState('');
  const [poster, setPoster] = useState('');
  const [tags, setTags] = useState('');
  const [isTeam, setIsTeam] = useState(false);
  const [teamSize, setTeamSize] = useState(4);
  const [status, setStatus] = useState('Published');
  const [speakerName, setSpeakerName] = useState('');
  const [speakerBio, setSpeakerBio] = useState('');

  const [validated, setValidated] = useState(false);

  useEffect(() => {
    if (eventId && events) {
      const ev = events.find(e => e.id === eventId);
      if (ev) {
        setTitle(ev.title);
        setDesc(ev.description);
        setDept(ev.department);
        setType(ev.type);
        setDate(ev.date);
        setTime(ev.time);
        setVenue(ev.venue);
        setMax(ev.maxParticipants);
        setDeadline(ev.deadline);
        setPoster(ev.posterUrl);
        setTags(ev.tags.join(', '));
        setIsTeam(ev.isTeam);
        setTeamSize(ev.teamSize);
        setStatus(ev.status);
        if (ev.speakers && ev.speakers[0]) {
          setSpeakerName(ev.speakers[0].name);
          setSpeakerBio(ev.speakers[0].bio);
        }
      }
    }
  }, [eventId, events]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidated(true);

    const isTitleValid = title.trim().length >= 5;
    const isDescValid = desc.trim().length >= 20;
    const isDateValid = date !== '';
    const isTimeValid = time !== '';
    const isVenueValid = venue.trim().length >= 4;
    const isMaxValid = max >= 5;
    const isDeadlineValid = deadline !== '';

    // Date range check
    let isDateTimelineValid = true;
    if (date && deadline) {
      const eDate = new Date(date);
      const dDate = new Date(deadline);
      if (dDate > eDate) {
        isDateTimelineValid = false;
        showToast('Timeline Error', 'Registration deadline must be scheduled BEFORE event date.', 'error');
        return;
      }
    }

    if (!isTitleValid || !isDescValid || !isDateValid || !isTimeValid || !isVenueValid || !isMaxValid || !isDeadlineValid || !isDateTimelineValid) {
      showToast('Validation Error', 'Please complete all required fields correctly.', 'error');
      return;
    }

    // Speakers array
    const speakers = [];
    if (speakerName.trim()) {
      speakers.push({
        name: speakerName.trim(),
        bio: speakerBio.trim() || 'Keynote lecturer.',
        photoUrl: ''
      });
    }

    // Agenda defaults
    const agenda = [
      { time: `${time} AM`, activity: 'Reporting check-in and documentation' },
      { time: '01:00 PM', activity: 'Luncheon networking breakout session' },
      { time: '04:00 PM', activity: 'Judges review and valedictory awards' }
    ];

    const eventData = {
      title: title.trim(),
      description: desc.trim(),
      department: dept,
      type: type,
      date: date,
      time: time,
      venue: venue.trim(),
      maxParticipants: parseInt(max),
      deadline: deadline,
      posterUrl: poster.trim(),
      tags: tags.split(',').map(t => t.trim()).filter(t => t.length > 0),
      isTeam: isTeam,
      teamSize: isTeam ? parseInt(teamSize) : 1,
      status: status,
      speakers: speakers,
      agenda: agenda
    };

    if (eventId) {
      eventData.id = eventId;
    }

    try {
      await DB.saveEvent(eventData);
      showToast('Success', `Symposium event ${eventData.title} saved successfully.`, 'success');
      onUpdate();
      window.location.hash = '#admin-dashboard';
    } catch (err) {
      showToast('Error', 'Failed to save event.', 'error');
    }
  };

  return (
    <AdminLayoutShell activeItem="add-event">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">{eventId ? 'Modify Event Details' : 'Create New Symposium Event'}</h1>
        <p className="text-xs text-slate-400 mt-1">Configure criteria, deadlines, and guest profiles for attendees.</p>
      </div>

      <div className="rounded-3xl glass border border-white/5 p-6 md:p-8 shadow-md">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            
            {/* Title */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Event Title *</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="E.g. NexTech 2026"
                className={`w-full px-4 py-2.5 rounded-xl glass-input text-sm ${validated && title.trim().length < 5 ? 'is-invalid' : ''}`}
                required 
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Full Description *</label>
              <textarea 
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Provide a detailed agenda, rules, eligible branches, and cash prizes details..."
                rows="4"
                className={`w-full px-4 py-2.5 rounded-xl glass-input text-sm ${validated && desc.trim().length < 20 ? 'is-invalid' : ''}`}
                required 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Dept */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Department *</label>
                <select 
                  value={dept} 
                  onChange={(e) => setDept(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-purpleAccent"
                >
                  <option value="CS Dept">CS Dept</option>
                  <option value="ECE Dept">ECE Dept</option>
                  <option value="MBA Dept">MBA Dept</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil Dept">Civil Dept</option>
                </select>
              </div>

              {/* Type */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Event Type *</label>
                <select 
                  value={type} 
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-purpleAccent"
                >
                  <option value="Technical">Technical</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Seminar">Seminar</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Date */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Event Date *</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-900 border text-sm text-white focus:outline-none focus:border-purpleAccent ${validated && date === '' ? 'border-red-500' : 'border-white/10'}`}
                  required 
                />
              </div>

              {/* Time */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Reporting Time *</label>
                <input 
                  type="time" 
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-900 border text-sm text-white focus:outline-none focus:border-purpleAccent ${validated && time === '' ? 'border-red-500' : 'border-white/10'}`}
                  required 
                />
              </div>

              {/* Max Seats */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Max Capacity Limits *</label>
                <input 
                  type="number" 
                  value={max}
                  onChange={(e) => setMax(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl glass-input text-sm ${validated && max < 5 ? 'is-invalid' : ''}`}
                  required 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Venue */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Venue Room *</label>
                <input 
                  type="text" 
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="Advanced Computing Lab, Block D"
                  className={`w-full px-4 py-2.5 rounded-xl glass-input text-sm ${validated && venue.trim().length < 4 ? 'is-invalid' : ''}`}
                  required 
                />
              </div>

              {/* Deadline */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Registration Deadline *</label>
                <input 
                  type="date" 
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-900 border text-sm text-white focus:outline-none focus:border-purpleAccent ${validated && deadline === '' ? 'border-red-500' : 'border-white/10'}`}
                  required 
                />
              </div>
            </div>

            {/* Poster URL */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Poster Image URL (Optional)</label>
              <input 
                type="url" 
                value={poster}
                onChange={(e) => setPoster(e.target.value)}
                placeholder="https://images.unsplash.com/..." 
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Tags (Comma-separated)</label>
              <input 
                type="text" 
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Coding, Hackathon, CS" 
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>

            {/* Team options */}
            <div className="flex flex-col gap-4">
              <label className="inline-flex items-center gap-2 text-sm text-slate-300 font-semibold cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={isTeam}
                  onChange={(e) => setIsTeam(e.target.checked)}
                  className="w-4 h-4 accent-purpleAccent"
                />
                This is a Team Event
              </label>

              {isTeam && (
                <div className="max-w-xs">
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Max Team Size *</label>
                  <input 
                    type="number" 
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    min="2"
                    max="10"
                    className="w-full px-4 py-2 rounded-xl glass-input text-sm"
                  />
                </div>
              )}
            </div>

            {/* Keynote guest */}
            <div className="border-t border-white/5 pt-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Speaker Detail profile</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  value={speakerName}
                  onChange={(e) => setSpeakerName(e.target.value)}
                  placeholder="Speaker Full Name" 
                  className="px-4 py-2.5 rounded-xl glass-input text-sm"
                />
                <input 
                  type="text" 
                  value={speakerBio}
                  onChange={(e) => setSpeakerBio(e.target.value)}
                  placeholder="Speaker Bio (e.g. Lead Dev at Apple)" 
                  className="px-4 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>
            </div>

            {/* Save controls */}
            <div className="border-t border-white/5 pt-6 flex justify-between items-center flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-bold uppercase">Publish Status:</span>
                <select 
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-purpleAccent"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
              
              <div className="flex gap-3">
                <a href="#admin-dashboard" className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-xs font-bold">Cancel</a>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-purpleAccent text-xs font-bold shadow-neon hover:shadow-neonGlow text-white transition-all">Save Event</button>
              </div>
            </div>

          </div>
        </form>
      </div>
    </AdminLayoutShell>
  );
}

// --- 404 NOT FOUND VIEW ---
function NotFoundView() {
  return (
    <section className="px-6 py-20 flex-grow flex items-center justify-center">
      <div className="max-w-md w-full glass rounded-3xl p-8 text-center border border-white/10 shadow-xl">
        <Compass className="w-12 h-12 text-purpleAccent mx-auto mb-4 animate-bounce" />
        <h2 className="text-2xl font-bold font-serif text-white mb-2">Page Not Found</h2>
        <p className="text-xs text-slate-400 leading-relaxed mb-6">The URL route query you navigated to doesn't map to any portal sections.</p>
        <a href="#home" className="px-6 py-2.5 rounded-full bg-purpleAccent text-xs font-bold text-white shadow-neon">Back to Home</a>
      </div>
    </section>
  );
}

// Helper props status loader
function getBadgeProps(status) {
  if (status === 'Open') {
    return { style: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30', dotStyle: 'bg-emerald-500' };
  } else if (status === 'Filling Fast') {
    return { style: 'bg-amber-500/10 text-amber-500 border-amber-500/30', dotStyle: 'bg-amber-500' };
  } else if (status === 'Closed') {
    return { style: 'bg-red-500/10 text-red-500 border-red-500/30', dotStyle: 'bg-red-500' };
  }
  return { style: 'bg-blue-500/10 text-blue-500 border-blue-500/30', dotStyle: 'bg-blue-500' };
}
