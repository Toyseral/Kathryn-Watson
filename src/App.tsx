import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  CheckCircle2, 
  Quote, 
  Mail, 
  Instagram, 
  Linkedin, 
  ChevronRight,
  Brain,
  Target,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';

// --- Types ---
type Page = 'home' | 'program' | 'about' | 'blog' | 'contact';

// --- Components ---

const Navbar = ({ activePage, setActivePage }: { activePage: Page, setActivePage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string, value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'The Breakthrough Program', value: 'program' },
    { label: 'About', value: 'about' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container-custom flex justify-between items-center">
        <div 
          className="cursor-pointer group"
          onClick={() => setActivePage('home')}
        >
          <span className="text-xl md:text-2xl font-serif tracking-tight group-hover:opacity-70 transition-opacity">
            Dr. Kathryn Watson<span className="text-brand-accent">.</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => setActivePage(item.value)}
              className={`text-sm tracking-wide uppercase font-medium transition-colors hover:text-brand-accent ${activePage === item.value ? 'text-brand-accent' : 'text-brand-ink'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setActivePage('contact')}
            className="bg-brand-ink text-white px-6 py-2.5 text-sm font-medium uppercase tracking-wider hover:bg-brand-accent transition-colors"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-bg border-b border-gray-200 py-8 px-6 md:hidden flex flex-col space-y-6 shadow-xl"
          >
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  setActivePage(item.value);
                  setIsOpen(false);
                }}
                className={`text-lg font-serif text-left ${activePage === item.value ? 'text-brand-accent' : 'text-brand-ink'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => {
                setActivePage('contact');
                setIsOpen(false);
              }}
              className="bg-brand-ink text-white w-full py-4 text-sm font-medium uppercase tracking-wider"
            >
              Book Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setActivePage }: { setActivePage: (p: Page) => void }) => {
  return (
    <footer className="bg-brand-ink text-white pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-serif mb-6">Dr. Kathryn Watson<span className="text-brand-accent">.</span></h2>
            <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
              Helping high-functioning individuals move from survival mode to clarity, balance, and sustainable growth using a functional psychology-based framework.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 border border-gray-700 rounded-full hover:bg-brand-accent transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 border border-gray-700 rounded-full hover:bg-brand-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 border border-gray-700 rounded-full hover:bg-brand-accent transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium uppercase tracking-widest mb-6 text-brand-accent">Navigation</h4>
            <ul className="space-y-4 text-gray-400">
              <li><button onClick={() => setActivePage('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setActivePage('program')} className="hover:text-white transition-colors">The Breakthrough Program</button></li>
              <li><button onClick={() => setActivePage('about')} className="hover:text-white transition-colors">About Dr. Watson</button></li>
              <li><button onClick={() => setActivePage('contact')} className="hover:text-white transition-colors">Contact & Booking</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium uppercase tracking-widest mb-6 text-brand-accent">Location</h4>
            <p className="text-gray-400 leading-relaxed">
              Corpus Christi, Texas<br />
              United States<br /><br />
              <span className="text-xs italic">Available for virtual sessions nationwide.</span>
            </p>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest">
          <p>© 2026 Dr. Kathryn Watson, Ph.D. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Hero = ({ onCtaClick }: { onCtaClick: () => void }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/90 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1920" 
          alt="Professional Workspace" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="container-custom relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block text-sm font-medium uppercase tracking-[0.3em] text-brand-accent mb-6">
            Psychologist • Educator • Creator
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-8">
            Move From <span className="italic">Survival</span> to <span className="text-brand-accent">Clarity.</span>
          </h1>
          <p className="text-xl md:text-2xl text-brand-muted leading-relaxed mb-10 max-w-2xl font-light">
            Functional psychology for high-functioning adults who are tired of just "getting by." Learn to think better, feel better, and function better with a structured framework for real-life transformation.
          </p>
          <div className="flex flex-col sm:space-x-6 sm:flex-row space-y-4 sm:space-y-0">
            <button 
              onClick={onCtaClick}
              className="bg-brand-ink text-white px-10 py-5 text-sm font-medium uppercase tracking-widest hover:bg-brand-accent transition-all flex items-center justify-center group"
            >
              Explore The Program
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </button>
            <button className="border border-brand-ink text-brand-ink px-10 py-5 text-sm font-medium uppercase tracking-widest hover:bg-brand-ink hover:text-white transition-all">
              Free Assessment
            </button>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="w-[1px] h-20 bg-brand-accent/30 mx-auto relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 80] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-brand-accent"
          />
        </div>
      </motion.div>
    </section>
  );
};

const ProblemSection = () => {
  const problems = [
    {
      title: "The 'High-Functioning' Trap",
      desc: "You look successful on paper, but internally you're running on fumes. You've mastered the art of the mask, but the cost is your well-being."
    },
    {
      title: "Chronic Survival Mode",
      desc: "Your nervous system is stuck in 'on.' You're reactive instead of proactive, navigating life's transitions with anxiety rather than intention."
    },
    {
      title: "The Clarity Gap",
      desc: "You know something needs to change, but traditional talk therapy feels too slow or unstructured. You need a system, not just a sounding board."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-sm font-medium uppercase tracking-widest text-brand-accent mb-4 block">The Reality</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Success shouldn't feel like <span className="italic">exhaustion.</span>
            </h2>
            <p className="text-lg text-brand-muted leading-relaxed mb-8">
              Most people wait until they hit a wall before seeking help. But burnout isn't a badge of honor, and "survival mode" isn't a sustainable way to live. You deserve a life that feels as good on the inside as it looks on the outside.
            </p>
            <div className="space-y-6">
              {problems.map((p, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="mt-1 bg-brand-bg p-1 rounded">
                    <X className="text-red-400" size={16} />
                  </div>
                  <div>
                    <h4 className="font-medium text-brand-ink mb-1">{p.title}</h4>
                    <p className="text-brand-muted text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-brand-bg overflow-hidden rounded-2xl">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1000" 
                alt="Calm Reflection" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 glass p-8 max-w-xs hidden md:block rounded-xl shadow-xl">
              <Quote className="text-brand-accent mb-4" size={32} />
              <p className="text-brand-ink font-serif italic text-lg leading-relaxed">
                "I realized I wasn't living my life; I was just managing my stress."
              </p>
              <p className="text-xs uppercase tracking-widest text-brand-muted mt-4">— Breakthrough Client</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AuthoritySection = () => {
  return (
    <section className="py-24 bg-brand-bg">
      <div className="container-custom text-center mb-20">
        <span className="text-sm font-medium uppercase tracking-widest text-brand-accent mb-4 block">Meet Your Guide</span>
        <h2 className="text-4xl md:text-6xl font-serif mb-8">Dr. Kathryn Watson, Ph.D.</h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-xl text-brand-muted leading-relaxed font-light">
            With over 15 years of clinical experience and a deep background in psychological science, I don't just offer empathy—I offer a <span className="text-brand-ink font-medium">functional framework</span> for change.
          </p>
        </div>
      </div>

      <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: <Brain className="text-brand-accent" size={32} />,
            title: "Evidence-Based",
            desc: "Rooted in functional psychology and the latest neuroscience of behavior change."
          },
          {
            icon: <Target className="text-brand-accent" size={32} />,
            title: "Results-Driven",
            desc: "Moving beyond 'talk' to actionable systems that create measurable growth."
          },
          {
            icon: <ShieldCheck className="text-brand-accent" size={32} />,
            title: "Clinical Depth",
            desc: "A Ph.D. level understanding of the human mind, applied to modern life challenges."
          }
        ].map((item, i) => (
          <div key={i} className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="mb-6">{item.icon}</div>
            <h3 className="text-2xl font-serif mb-4">{item.title}</h3>
            <p className="text-brand-muted leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const ProgramIntro = ({ onLearnMore }: { onLearnMore: () => void }) => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000" 
                alt="The Breakthrough Program" 
                className="w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-sage/10 rounded-full blur-3xl -z-0" />
          </div>
          
          <div className="lg:w-1/2">
            <span className="text-sm font-medium uppercase tracking-widest text-brand-accent mb-4 block">The Signature Offer</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              The <span className="italic">Breakthrough</span> Program
            </h2>
            <p className="text-lg text-brand-muted leading-relaxed mb-8">
              A structured, 12-week intensive designed for high-achievers who are ready to stop reacting to life and start designing it. We combine deep psychological insight with practical lifestyle systems.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Audit your current 'Survival Mode' triggers",
                "Build a custom cognitive framework for clarity",
                "Implement sustainable systems for work-life balance",
                "Develop long-term resilience and growth strategies"
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-brand-sage" size={20} />
                  <span className="text-brand-ink font-medium">{item}</span>
                </li>
              ))}
            </ul>
            
            <button 
              onClick={onLearnMore}
              className="bg-brand-ink text-white px-10 py-5 text-sm font-medium uppercase tracking-widest hover:bg-brand-accent transition-all flex items-center group"
            >
              View Program Details
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const LeadMagnet = () => {
  return (
    <section className="py-24 bg-brand-sage text-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Are you in Survival Mode?</h2>
          <p className="text-xl opacity-90 mb-12 leading-relaxed font-light">
            Download the <span className="font-medium">"Clarity Audit"</span>—a 10-minute assessment to identify where your energy is leaking and how to reclaim your focus today.
          </p>
          
          <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-grow bg-white/10 border border-white/20 px-6 py-4 rounded-lg focus:outline-none focus:bg-white/20 transition-all placeholder:text-white/50"
            />
            <button className="bg-white text-brand-sage px-8 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-brand-bg transition-colors">
              Get The Audit
            </button>
          </form>
          <p className="mt-6 text-sm opacity-60 italic">Join 2,000+ professionals receiving weekly psychological insights.</p>
        </div>
      </div>
    </section>
  );
};

// --- Page Implementations ---

const HomePage = ({ setActivePage }: { setActivePage: (p: Page) => void }) => {
  return (
    <>
      <Hero onCtaClick={() => setActivePage('program')} />
      <ProblemSection />
      <AuthoritySection />
      <ProgramIntro onLearnMore={() => setActivePage('program')} />
      
      {/* Testimonials Placeholder */}
      <section className="py-24 bg-brand-bg border-y border-gray-100">
        <div className="container-custom text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-brand-accent mb-12 block">Client Experiences</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white p-12 rounded-3xl shadow-sm text-left relative">
                <Quote className="absolute top-8 right-8 text-brand-bg" size={64} />
                <p className="text-xl font-serif italic mb-8 relative z-10">
                  "Working with Dr. Watson was the first time I felt like I had a roadmap. It wasn't just talking about my past; it was building my future. The Breakthrough Program changed everything about how I approach my career and my family."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-bg rounded-full" />
                  <div>
                    <p className="font-bold text-brand-ink">Sarah J.</p>
                    <p className="text-xs uppercase tracking-widest text-brand-muted">Executive Director</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeadMagnet />
    </>
  );
};

const ProgramPage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom mb-24">
        <div className="max-w-4xl">
          <span className="text-sm font-medium uppercase tracking-widest text-brand-accent mb-6 block">The Signature Framework</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8">The Breakthrough Program</h1>
          <p className="text-2xl text-brand-muted leading-relaxed font-light">
            A 12-week structured journey from cognitive overwhelm to operational clarity. This is not traditional therapy—it is a transformation system.
          </p>
        </div>
      </div>

      <div className="container-custom grid grid-cols-1 lg:grid-cols-3 gap-12 mb-32">
        {[
          {
            phase: "01",
            title: "The Audit",
            desc: "We identify the 'Survival Mode' loops that are draining your cognitive resources. We map your nervous system's current baseline and identify your primary burnout triggers."
          },
          {
            phase: "02",
            title: "The Framework",
            desc: "Using functional psychology, we build a custom cognitive toolkit. You'll learn to reframe stress, manage decision fatigue, and reclaim your mental bandwidth."
          },
          {
            phase: "03",
            title: "The Integration",
            desc: "We move from theory to practice. We design and implement the daily systems and boundary frameworks that ensure your growth is sustainable and permanent."
          }
        ].map((p, i) => (
          <div key={i} className="relative p-10 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <span className="text-6xl font-serif text-brand-accent/10 absolute top-6 right-8">{p.phase}</span>
            <h3 className="text-2xl font-serif mb-6">{p.title}</h3>
            <p className="text-brand-muted leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-brand-ink text-white py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-8">Is this for you?</h2>
              <p className="text-lg text-gray-400 mb-10 leading-relaxed">
                The Breakthrough Program is specifically designed for high-functioning adults who are successful but struggling.
              </p>
              <div className="space-y-4">
                {[
                  "You feel 'stuck' despite your achievements",
                  "You're navigating a major life or career transition",
                  "You want a psychological approach that feels structured and practical",
                  "You're ready to invest in your long-term mental infrastructure"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="text-brand-accent" size={20} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 p-12 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-serif mb-6">Program Logistics</h3>
              <ul className="space-y-6 text-gray-300">
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span>Duration</span>
                  <span className="text-white font-medium">12 Weeks</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span>Format</span>
                  <span className="text-white font-medium">1:1 Virtual Sessions</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span>Support</span>
                  <span className="text-white font-medium">Weekly Check-ins</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span>Materials</span>
                  <span className="text-white font-medium">Custom Workbook & Tools</span>
                </li>
              </ul>
              <button className="w-full bg-brand-accent text-white py-5 rounded-xl font-bold uppercase tracking-widest mt-10 hover:bg-white hover:text-brand-ink transition-all">
                Apply For The Program
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <div className="lg:w-1/3 sticky top-32">
            <div className="aspect-[3/4] bg-brand-bg rounded-3xl overflow-hidden shadow-xl mb-8">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000" 
                alt="Dr. Kathryn Watson" 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-2">
              <p className="font-bold text-brand-ink">Dr. Kathryn Watson, Ph.D.</p>
              <p className="text-sm text-brand-muted uppercase tracking-widest">Psychologist & Educator</p>
            </div>
          </div>
          
          <div className="lg:w-2/3">
            <span className="text-sm font-medium uppercase tracking-widest text-brand-accent mb-6 block">The Story</span>
            <h1 className="text-5xl md:text-6xl font-serif mb-12 leading-tight">
              Bridging the gap between <span className="italic">Clinical Science</span> and <span className="text-brand-accent">Real-Life Transformation.</span>
            </h1>
            
            <div className="prose prose-lg text-brand-muted max-w-none space-y-8">
              <p className="text-xl text-brand-ink leading-relaxed">
                I spent years in traditional clinical settings watching brilliant, successful people struggle because they lacked a bridge between "understanding their problems" and "changing their lives."
              </p>
              <p>
                My Ph.D. training taught me the intricacies of the human mind, but my work with high-performers taught me that insight without infrastructure is just information. You can know why you're stressed, but if you don't have a system to manage it, the stress remains.
              </p>
              <p>
                That’s why I created the **Functional Psychology Framework**. It’s a methodology that respects the depth of psychological science while prioritizing the practicality of modern life.
              </p>
              
              <div className="bg-brand-bg p-12 rounded-3xl my-12">
                <h3 className="text-2xl font-serif text-brand-ink mb-6">My Philosophy</h3>
                <ul className="space-y-6">
                  <li className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-brand-accent rounded-full mt-2" />
                    <p><span className="font-bold text-brand-ink">Clarity over Comfort:</span> Growth requires looking at the truth of your current systems, even when it's uncomfortable.</p>
                  </li>
                  <li className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-brand-accent rounded-full mt-2" />
                    <p><span className="font-bold text-brand-ink">Structure creates Freedom:</span> The more structured your internal systems, the more freedom you have to be creative and present.</p>
                  </li>
                  <li className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-brand-accent rounded-full mt-2" />
                    <p><span className="font-bold text-brand-ink">Sustainable Growth:</span> If it isn't sustainable, it isn't a solution. We build for the long-term.</p>
                  </li>
                </ul>
              </div>
              
              <h3 className="text-3xl font-serif text-brand-ink mt-16 mb-8">Credentials & Background</h3>
              <ul className="space-y-4 border-l-2 border-brand-accent/20 pl-8">
                <li>
                  <p className="font-bold text-brand-ink">Ph.D. in Clinical Psychology</p>
                  <p className="text-sm">Specializing in Cognitive Behavioral Systems</p>
                </li>
                <li>
                  <p className="font-bold text-brand-ink">15+ Years Clinical Experience</p>
                  <p className="text-sm">Private practice and educational leadership</p>
                </li>
                <li>
                  <p className="font-bold text-brand-ink">Creator of The Breakthrough Program</p>
                  <p className="text-sm">A signature 12-week transformation framework</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <span className="text-sm font-medium uppercase tracking-widest text-brand-accent mb-6 block">Get In Touch</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8">Begin Your <span className="italic">Breakthrough.</span></h1>
          <p className="text-xl text-brand-muted leading-relaxed font-light">
            Ready to move from survival mode to clarity? Choose the path that fits your needs below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <h3 className="text-2xl font-serif mb-4">The Breakthrough Program</h3>
            <p className="text-brand-muted mb-8 leading-relaxed">
              Apply for our signature 12-week intensive. Best for those ready for a deep, structured transformation.
            </p>
            <button className="w-full bg-brand-ink text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-brand-accent transition-all">
              Apply Now
            </button>
          </div>
          
          <div className="bg-brand-bg p-12 rounded-3xl border border-gray-200 shadow-sm hover:shadow-md transition-all">
            <h3 className="text-2xl font-serif mb-4">Consultation Call</h3>
            <p className="text-brand-muted mb-8 leading-relaxed">
              Book a 15-minute discovery call to discuss your needs and see if my approach is the right fit for you.
            </p>
            <button className="w-full border border-brand-ink text-brand-ink py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-brand-ink hover:text-white transition-all">
              Schedule Call
            </button>
          </div>
        </div>
        
        <div className="mt-24 text-center">
          <p className="text-brand-muted mb-4 uppercase tracking-widest text-xs">General Inquiries</p>
          <a href="mailto:hello@drkathrynwatson.com" className="text-2xl font-serif hover:text-brand-accent transition-colors">
            hello@drkathrynwatson.com
          </a>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomePage setActivePage={setActivePage} />
            </motion.div>
          )}
          {activePage === 'program' && (
            <motion.div 
              key="program"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProgramPage />
            </motion.div>
          )}
          {activePage === 'about' && (
            <motion.div 
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AboutPage />
            </motion.div>
          )}
          {activePage === 'contact' && (
            <motion.div 
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ContactPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer setActivePage={setActivePage} />
    </div>
  );
}
