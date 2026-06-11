import React, { useState, useEffect, useRef, FormEvent, ChangeEvent } from "react";
import {
  Shield,
  Phone,
  Instagram,
  MapPin,
  Clock,
  Menu,
  X,
  Flame,
  Wrench,
  Settings,
  Factory,
  Hammer,
  Award,
  Truck,
  Star,
  MessageCircle,
  ChevronRight,
  Check,
  PanelTop,
  Maximize2
} from "lucide-react";

// Types for structural clarity and TypeScript type safety
interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface TestimonialItem {
  name: string;
  role: string;
  location: string;
  text: string;
  rating: number;
}

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  tag: string;
  description: string;
  blueprintSvg: React.ReactNode;
}

export default function App() {
  // Navigation & interaction state
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  
  // Gallery zoom state
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  // Quote form submission state
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "Steel Gates",
    description: "",
  });

  // Section references for active state highlights on scroll
  const sectionRefs = {
    hero: useRef<HTMLElement | null>(null),
    services: useRef<HTMLElement | null>(null),
    about: useRef<HTMLElement | null>(null),
    gallery: useRef<HTMLElement | null>(null),
    contact: useRef<HTMLElement | null>(null),
  };

  // Manage header bottom borders / shadows based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update active section state by tracking visibility on scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Focus viewport region matching focus targets
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    // Dynamic clean subscription pattern
    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sectionRefs).forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  // Soft smooth scroll override safely
  const handleScrollToSection = (sectionId: keyof typeof sectionRefs) => {
    setIsMobileMenuOpen(false);
    const element = sectionRefs[sectionId].current;
    if (element) {
      // Offset navbar position nicely
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Handle Input Changes on Quote Form
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Safe submission simulation
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      // Reset after success
      setFormData({
        name: "",
        phone: "",
        email: "",
        serviceType: "Steel Gates",
        description: "",
      });
    }, 900);
  };

  // Modern services item block definition
  const services: ServiceItem[] = [
    {
      id: "gates",
      title: "Steel Gates",
      description: "Secure and custom driveway, pedestrian, security, and estate gates.",
      icon: Shield,
    },
    {
      id: "railings",
      title: "Railings & Fencing",
      description: "Architectural staircase handrails, perimeter balcony fences, and ADA guards.",
      icon: FenceIcon,
    },
    {
      id: "mobile-welding",
      title: "Mobile Welding",
      description: "On-site commercial metal welding, structure repairs, and fast reinforcements.",
      icon: Flame,
    },
    {
      id: "fabrication",
      title: "Custom Fabrication",
      description: "Engineered-to-spec custom carbon steel, beams, brackets, and brackets assembly.",
      icon: Wrench,
    },
    {
      id: "motors",
      title: "Automatic Gate Motors",
      description: "Top-tier electric motors, safety sensor loops, keypads, and control card mounts.",
      icon: Settings,
    },
    {
      id: "commercial",
      title: "Commercial & Industrial",
      description: "High-volume structural frames, loading dock barriers, structural pillars, and massive code installations.",
      icon: Factory,
    },
  ];

  // Architectural styled SVG blueprints used as high-fidelity interactive preview vectors
  const blueprints: GalleryItem[] = [
    {
      id: 1,
      title: "Driveway Double Swing Gate",
      category: "Steel Gates",
      tag: "Arch Profile Pickets",
      description: "Fully welded heavy gauge steel driveway gate. Featuring hand-forged scroll caps and a center arch split.",
      blueprintSvg: (
        <svg viewBox="0 0 500 300" className="w-full h-full stroke-emerald-500/35 fill-none" strokeWidth="1.5">
          <rect x="20" y="40" width="460" height="220" rx="3" strokeWidth="1" strokeDasharray="4 4"/>
          {/* Main frame */}
          <rect x="30" y="60" width="215" height="190" />
          <rect x="255" y="60" width="215" height="190" />
          {/* Top Arch detail */}
          <path d="M 30 110 Q 137.5 40 245 110" />
          <path d="M 255 110 Q 362.5 40 470 110" />
          {/* Vertical Pickets */}
          {[...Array(12)].map((_, i) => (
            <line key={`p1-${i}`} x1={45 + i * 17} y1={103 - (Math.sin(((i + 1) / 14) * Math.PI) * 25)} x2={45 + i * 17} y2="250" />
          ))}
          {[...Array(12)].map((_, i) => (
            <line key={`p2-${i}`} x1={265 + i * 17} y1={105 - (Math.sin(((12 - i) / 14) * Math.PI) * 25)} x2={265 + i * 17} y2="250" />
          ))}
          {/* Scrollwork markers */}
          <circle cx="137.5" cy="110" r="10" strokeDasharray="2 2" strokeWidth="0.8" />
          <circle cx="362.5" cy="110" r="10" strokeDasharray="2 2" strokeWidth="0.8" />
          {/* Floor ground line */}
          <line x1="10" y1="260" x2="490" y2="260" strokeWidth="3" strokeDasharray="none"/>
        </svg>
      )
    },
    {
      id: 2,
      title: "Commercial Pivot Pedestrian Gate",
      category: "Steel Gates",
      tag: "Shield & Frame Assembly",
      description: "ADA-compliant industrial security pedestrian gateway with custom plate headers and mechanical locks.",
      blueprintSvg: (
        <svg viewBox="0 0 500 300" className="w-full h-full stroke-emerald-500/35 fill-none" strokeWidth="1.5">
          <rect x="150" y="30" width="200" height="240" strokeWidth="1" strokeDasharray="4 4" />
          {/* Outer Gate Frame posts */}
          <line x1="140" y1="20" x2="140" y2="270" strokeWidth="3" />
          <line x1="360" y1="20" x2="360" y2="270" strokeWidth="3" />
          {/* Swing Door inner frame */}
          <rect x="155" y="45" width="190" height="215" />
          {/* Center custom iron plate */}
          <rect x="155" y="125" width="190" height="40" fill="rgba(34, 197, 94, 0.05)" />
          {/* Pickets grid */}
          {[...Array(9)].map((_, i) => (
            <line key={`ped-${i}`} x1={174 + i * 19} y1="45" x2={174 + i * 19} y2="260" />
          ))}
          {/* Heavy lockbox details */}
          <rect x="155" y="130" width="30" height="25" />
          <circle cx="165" cy="142" r="3" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Commercial Safety Rails",
      category: "Railings & Fencing",
      tag: "ANSI Certified Rails",
      description: "Sturdy structural pipe custom handrails designed for heavy loading dock protection in industrial parks.",
      blueprintSvg: (
        <svg viewBox="0 0 500 300" className="w-full h-full stroke-emerald-500/35 fill-none" strokeWidth="1.5">
          <rect x="20" y="60" width="460" height="200" rx="3" strokeWidth="1" strokeDasharray="4 4" />
          {/* Top Rail */}
          <path d="M 40 100 Q 250 100 460 100" strokeWidth="4" />
          {/* Mid safety Rail */}
          <path d="M 40 170 Q 250 170 460 170" strokeWidth="3" />
          {/* Posts anchoring of 3 columns */}
          <line x1="70" y1="100" x2="70" y2="260" strokeWidth="4" />
          <line x1="250" y1="100" x2="250" y2="260" strokeWidth="4" />
          <line x1="430" y1="100" x2="430" y2="260" strokeWidth="4" />
          {/* Anchor plates details */}
          <rect x="60" y="255" width="20" height="8" fill="rgba(34, 197, 94, 0.1)" />
          <rect x="240" y="255" width="20" height="8" fill="rgba(34, 197, 94, 0.1)" />
          <rect x="420" y="255" width="20" height="8" fill="rgba(34, 197, 94, 0.1)" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Minimalist Horizontal Privacy Gate",
      category: "Steel Gates",
      tag: "Laser Cut Slat Mounts",
      description: "Premium architectural entry gate featuring high-durability welded horizontal steel panels with a clean layout.",
      blueprintSvg: (
        <svg viewBox="0 0 500 300" className="w-full h-full stroke-emerald-500/35 fill-none" strokeWidth="1.5">
          <rect x="100" y="40" width="300" height="220" strokeWidth="1" strokeDasharray="4 4" />
          {/* Outer framing border */}
          <rect x="120" y="55" width="260" height="190" strokeWidth="3" />
          {/* Horizontal Slat Panels */}
          {[...Array(7)].map((_, i) => (
            <rect key={`slat-${i}`} x="130" y={70 + i * 23} width="240" height="14" fill="rgba(34, 197, 94, 0.04)" />
          ))}
          {/* Side bolt locks */}
          <line x1="380" y1="130" x2="395" y2="130" strokeWidth="5" />
        </svg>
      )
    },
    {
      id: 5,
      title: "Automatic V-Track Cantilever Gate",
      category: "Automatic Gate Motors",
      tag: "V-Wheel Industrial Track",
      description: "Cantilever steel sliding warehouse gate configured with guide rollers, structural counterweight extension, and sensor stops.",
      blueprintSvg: (
        <svg viewBox="0 0 500 300" className="w-full h-full stroke-emerald-500/35 fill-none" strokeWidth="1.5">
          <rect x="10" y="60" width="480" height="190" rx="3" strokeWidth="1" strokeDasharray="4 4" />
          {/* Sliding Track Line */}
          <line x1="15" y1="230" x2="485" y2="230" strokeWidth="4" />
          {/* Gate frame with extending counterweight grid */}
          <rect x="60" y="80" width="260" height="142" />
          <path d="M 320 80 L 410 222 L 320 222 Z" strokeDasharray="2 2" />
          {/* Vertical Inner pickets */}
          {[...Array(11)].map((_, i) => (
            <line key={`slide-${i}`} x1={80 + i * 22} y1="80" x2={80 + i * 22} y2="222" />
          ))}
          {/* Roller guide post with motor drive unit */}
          <rect x="330" y="170" width="35" height="52" fill="rgba(34, 197, 94, 0.15)" strokeWidth="2" />
          <circle cx="347" cy="195" r="5" />
          {/* Ground level wheels */}
          <circle cx="100" cy="230" r="7" fill="#0A0F0A" />
          <circle cx="280" cy="230" r="7" fill="#0A0F0A" />
        </svg>
      )
    },
    {
      id: 6,
      title: "Laser-Cut Decorative Screen Gate",
      category: "Custom Fabrication",
      tag: "CNC Plasma Cut Panel",
      description: "Custom aesthetic gate with laser CNC cut metal security sheets embedded inside structural tubular frame borders.",
      blueprintSvg: (
        <svg viewBox="0 0 500 300" className="w-full h-full stroke-emerald-500/35 fill-none" strokeWidth="1.5">
          <rect x="120" y="30" width="260" height="240" strokeWidth="1" strokeDasharray="4 4" />
          {/* Heavy Tubular frame */}
          <rect x="135" y="45" width="230" height="210" strokeWidth="3.5" />
          {/* Laser pattern interior decorative blocks */}
          <rect x="150" y="60" width="200" height="180" fill="rgba(34, 197, 94, 0.05)" />
          {/* Abstract Geometric Cuts inside the screen */}
          {[...Array(8)].map((_, i) => (
            <polygon key={`cnc-${i}`} points={`${160 + i * 22},70 ${180 + i * 22},120 ${150 + i * 22},160 ${170 + i * 22},230`} strokeWidth="1" opacity="0.4" />
          ))}
          {/* Framing hinge mountings representation */}
          <line x1="125" y1="75" x2="135" y2="75" strokeWidth="4" />
          <line x1="125" y1="225" x2="135" y2="225" strokeWidth="4" />
        </svg>
      )
    }
  ];

  // Professional Customer Reviews / Trust builds
  const testimonials: TestimonialItem[] = [
    {
      name: "Marcus T.",
      role: "Property Manager",
      location: "San Jose, CA",
      text: "They designed and installed a custom sliding driveway gate for our warehouse industrial park. Built extremely sturdy, motor works flawlessly, and completed precisely on schedule.",
      rating: 5,
    },
    {
      name: "Derek R.",
      role: "General Contractor",
      location: "Santa Clara, CA",
      text: "Called California Gates & Welding for urgent on-site structural welding. Their mobile truck arrived within two hours fully equipped. Fast, professional, and very code-compliant work.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen font-sans bg-brand-bg text-brand-text-primary antialiased selection:bg-brand-primary selection:text-black">
      
      {/* 1. STICKY NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-bg/95 backdrop-blur-md border-b border-brand-primary/25 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            : "bg-transparent border-b border-white/5 py-5"
        }`}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo area */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToSection("hero");
              }}
              className="flex items-center space-x-3 group text-white tracking-widest uppercase transition-colors"
            >
              <div className="bg-brand-surface border border-brand-primary/40 rounded p-2 group-hover:border-brand-primary group-hover:shadow-[0_0_10px_rgba(34,197,94,0.3)] transition-all">
                {/* Gate inline symbol (Shield & Grid) */}
                <svg
                  className="w-6 h-6 text-brand-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M3 21V3h18v18H3z" />
                  <path d="M8 3v18M16 3v18M3 9h18M3 15h18" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg sm:text-xl tracking-wide text-brand-text-primary group-hover:text-brand-primary transition-colors leading-tight">
                  California Gates
                </span>
                <span className="text-[10px] text-brand-text-secondary tracking-[0.2em] font-medium leading-none">
                  &amp; Welding
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => handleScrollToSection("services")}
                className={`text-sm tracking-widest uppercase font-heading transition-colors cursor-pointer ${
                  activeSection === "services" ? "text-brand-primary" : "text-brand-text-secondary hover:text-white"
                }`}
              >
                Services
              </button>
              <button
                onClick={() => handleScrollToSection("gallery")}
                className={`text-sm tracking-widest uppercase font-heading transition-colors cursor-pointer ${
                  activeSection === "gallery" ? "text-brand-primary" : "text-brand-text-secondary hover:text-white"
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => handleScrollToSection("about")}
                className={`text-sm tracking-widest uppercase font-heading transition-colors cursor-pointer ${
                  activeSection === "about" ? "text-brand-primary" : "text-brand-text-secondary hover:text-white"
                }`}
              >
                About
              </button>
              <button
                onClick={() => handleScrollToSection("contact")}
                className={`text-sm tracking-widest uppercase font-heading transition-colors cursor-pointer ${
                  activeSection === "contact" ? "text-brand-primary" : "text-brand-text-secondary hover:text-white"
                }`}
              >
                Contact
              </button>

              <button
                onClick={() => handleScrollToSection("contact")}
                className="bg-brand-primary hover:bg-brand-primary/80 text-black font-heading font-bold text-xs tracking-widest uppercase py-2.5 px-5 rounded skew-x-[-6deg] transition-all hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]"
              >
                Get a Free Quote
              </button>
            </div>

            {/* Hamburger Button for Mobile */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-brand-text-primary hover:text-brand-primary p-2 focus:outline-none focus:ring-1 focus:ring-brand-primary/35 rounded"
                aria-label="Toggle menu"
                id="mobile-menu-toggle"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer Overlay Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-brand-bg/98 border-b border-brand-primary/20 shadow-2xl absolute top-full left-0 right-0 py-6 px-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => handleScrollToSection("services")}
                className={`text-left text-lg tracking-wider font-heading uppercase py-2 border-b border-white/5 ${
                  activeSection === "services" ? "text-brand-primary" : "text-white"
                }`}
              >
                Services
              </button>
              <button
                onClick={() => handleScrollToSection("gallery")}
                className={`text-left text-lg tracking-wider font-heading uppercase py-2 border-b border-white/5 ${
                  activeSection === "gallery" ? "text-brand-primary" : "text-white"
                }`}
              >
                Our Work
              </button>
              <button
                onClick={() => handleScrollToSection("about")}
                className={`text-left text-lg tracking-wider font-heading uppercase py-2 border-b border-white/5 ${
                  activeSection === "about" ? "text-brand-primary" : "text-white"
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => handleScrollToSection("contact")}
                className={`text-left text-lg tracking-wider font-heading uppercase py-2 border-b border-white/5 ${
                  activeSection === "contact" ? "text-brand-primary" : "text-white"
                }`}
              >
                Contact Form
              </button>
              <button
                onClick={() => handleScrollToSection("contact")}
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-black text-center font-heading font-semibold tracking-wider uppercase py-3 rounded mt-2 cursor-pointer"
              >
                Request Consultation
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <section
        ref={sectionRefs.hero}
        id="hero"
        className="relative min-h-screen pt-28 pb-20 md:py-40 flex items-center justify-center overflow-hidden bg-diagonal-grid bg-brand-bg clip-path-hero"
      >
        {/* Decorative Green Light Beams background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-brand-primary/3 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-4xl">
            {/* Top Badge Accent */}
            <div className="inline-flex items-center space-x-2 bg-brand-surface border border-brand-primary/30 px-3.5 py-1.5 rounded-full text-xs font-heading tracking-widest uppercase mb-6 text-brand-primary animate-pulse">
              <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-ping" />
              <span>San Jose's Premier Fabrication Experts</span>
            </div>

            {/* Display Heading */}
            <h1 className="font-heading font-bold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-white leading-none mb-6">
              Custom Steel Gates <br />
              <span className="text-brand-primary tracking-wide relative">
                &amp; Welding Services
                <span className="absolute left-0 bottom-0 w-full h-1 bg-brand-primary/20 rounded" />
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-brand-text-secondary font-medium tracking-wide max-w-2xl mb-10 leading-relaxed">
              Commercial &amp; residential steel fabrication, mobile welding, and automatic gate motor installations across San Jose, California. Built tough to guard your property.
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => handleScrollToSection("contact")}
                className="bg-brand-primary hover:bg-brand-primary/95 text-black font-heading font-bold tracking-widest uppercase text-sm px-8 py-4 rounded skew-x-[-6deg] transition-all cursor-pointer shadow-[0_4px_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.5)] flex items-center justify-center space-x-2"
                id="btn-hero-quote"
              >
                <span>Request a Free Quote</span>
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => handleScrollToSection("gallery")}
                className="border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-black font-heading font-semibold tracking-widest uppercase text-sm px-8 py-4 rounded skew-x-[-6deg] transition-all cursor-pointer flex items-center justify-center space-x-2"
                id="btn-hero-work"
              >
                <span>View Our Work</span>
              </button>
            </div>

            {/* Click-to-call Prompt right after CTAs */}
            <div className="mb-12 flex items-center space-x-3 text-sm tracking-wide">
              <span className="text-brand-text-secondary">Or speak to an estimator:</span>
              <a
                href="tel:(408)555-0100"
                className="font-mono text-brand-primary hover:underline font-bold flex items-center space-x-1.5"
                id="hero-tel-link"
              >
                <Phone className="w-4 h-4" />
                <span>(408) 555-0100</span>
              </a>
            </div>

            {/* Credentials Trust Badge Row */}
            <div className="border-t border-brand-primary/15 pt-8">
              <div className="grid grid-cols-2 md:flex md:flex-wrap gap-3">
                <div className="bg-brand-surface/80 border border-brand-primary/10 rounded-sm px-4 py-2 text-center md:text-left">
                  <span className="block text-brand-primary font-heading font-bold text-sm tracking-wide">SINCE 1993</span>
                  <span className="text-[10px] text-brand-text-secondary tracking-widest uppercase font-semibold">30+ Years Active</span>
                </div>
                <div className="bg-brand-surface/80 border border-brand-primary/10 rounded-sm px-4 py-2 text-center md:text-left">
                  <span className="block text-brand-primary font-heading font-bold text-sm tracking-wide">LICENSED &amp; INSURED</span>
                  <span className="text-[10px] text-brand-text-secondary tracking-widest uppercase font-semibold">Full Protection Assurance</span>
                </div>
                <div className="bg-brand-surface/80 border border-brand-primary/10 rounded-sm px-4 py-2 text-center md:text-left col-span-2 md:col-span-1">
                  <span className="block text-brand-primary font-heading font-bold text-sm tracking-wide">SAN JOSE, CA BASED</span>
                  <span className="text-[10px] text-brand-text-secondary tracking-widest uppercase font-semibold">Bay Area Coverage</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Diagonal cut design bottom overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-brand-surface-muted clip-path-divider" />
      </section>

      {/* 3. SERVICES SECTION */}
      <section
        ref={sectionRefs.services}
        id="services"
        className="py-24 bg-brand-surface-muted bg-grid-glow relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section heading */}
          <div className="text-center md:text-left mb-16 max-w-2xl">
            <h2 className="font-heading font-bold text-3xl sm:text-5xl uppercase tracking-wider text-white mb-4">
              What We <span className="text-brand-primary">Build</span>
            </h2>
            <div className="h-1 w-20 bg-brand-primary mb-6" />
            <p className="text-brand-text-secondary font-medium tracking-wide">
              Engineering premium, long-lasting iron solutions to meet strict industrial, commercial, and beautiful suburban standards.
            </p>
          </div>

          {/* 6 service cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComp = service.icon;
              return (
                <div
                  key={service.id}
                  id={`service-${service.id}`}
                  className="bg-brand-surface border border-brand-primary/10 p-8 rounded-lg glow-card relative overflow-hidden group"
                >
                  {/* Angled background highlight in each card */}
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-primary/5 rounded-full blur-xl group-hover:bg-brand-primary/10 transition-colors" />
                  
                  {/* Card top-marker numbering */}
                  <div className="font-mono text-xs text-brand-primary/30 group-hover:text-brand-primary/60 transition-colors mb-4 block">
                    {`[ 0${index + 1} // STRUCT ]`}
                  </div>

                  {/* Icon wrap */}
                  <div className="mb-6 inline-flex items-center justify-center p-3.5 bg-brand-primary/10 text-brand-primary rounded-md border border-brand-primary/20 group-hover:bg-brand-primary group-hover:text-black transition-all">
                    <IconComp className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-xl uppercase tracking-wider text-white mb-2 group-hover:text-brand-primary transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-brand-text-secondary leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US — 3-column strip */}
      <section
        ref={sectionRefs.about}
        id="about"
        className="py-20 bg-brand-bg relative border-y border-brand-primary/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-center lg:text-left">
            
            {/* Column 1 */}
            <div className="flex flex-col items-center lg:items-start p-4 hover:bg-white/2 rounded transition-colors duration-200">
              <div className="bg-brand-surface p-4 rounded border border-brand-primary/20 text-brand-primary mb-5 flex items-center justify-center">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-2xl uppercase tracking-widest text-white mb-3">
                30+ Years in Business
              </h3>
              <p className="text-sm text-brand-text-secondary leading-relaxed">
                Trusted by security directors, commercial warehouse operators, and industrial operations across the South Bay since 1993. 
              </p>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col items-center lg:items-start p-4 hover:bg-white/2 rounded transition-colors duration-200">
              <div className="bg-brand-surface p-4 rounded border border-brand-primary/20 text-brand-primary mb-5 flex items-center justify-center">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-2xl uppercase tracking-widest text-white mb-3">
                On-Site Mobile Welding
              </h3>
              <p className="text-sm text-brand-text-secondary leading-relaxed">
                Equipped with custom generator rigs. We provide emergency structural welding repairs and fast fabrications directly at your address.
              </p>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col items-center lg:items-start p-4 hover:bg-white/2 rounded transition-colors duration-200">
              <div className="bg-brand-surface p-4 rounded border border-brand-primary/20 text-brand-primary mb-5 flex items-center justify-center">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-2xl uppercase tracking-widest text-white mb-3">
                Commercial &amp; Industrial Grade
              </h3>
              <p className="text-sm text-brand-text-secondary leading-relaxed">
                Everything we build is engineered for maximum security, weather protection, and durability, fully matching local safety codes.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. GALLERY PLACEHOLDER SECTION */}
      <section
        ref={sectionRefs.gallery}
        id="gallery"
        className="py-24 bg-brand-surface-muted bg-grid-glow relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Heading */}
          <div className="text-center md:text-left mb-16 max-w-2xl">
            <h2 className="font-heading font-bold text-3xl sm:text-5xl uppercase tracking-wider text-white mb-4">
              Our <span className="text-brand-primary">Work</span>
            </h2>
            <div className="h-1 w-20 bg-brand-primary mb-6" />
            <p className="text-brand-text-secondary font-medium tracking-wide">
              Take a look at our draft schematics and technical gate layouts. Tap any schematic blueprint details card to explore specifications.
            </p>
          </div>

          {/* Blueprint Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blueprints.map((item) => (
              <div
                key={item.id}
                id={`gallery-item-${item.id}`}
                onClick={() => setSelectedGalleryItem(item)}
                className="bg-brand-surface border border-brand-primary/20 rounded-lg overflow-hidden group cursor-pointer transition-all hover:scale-[1.02] hover:border-brand-primary hover:shadow-[0_0_20px_rgba(34,197,94,0.15)] relative"
              >
                {/* Visual Canvas box */}
                <div className="aspect-[4/3] bg-brand-bg relative flex items-center justify-center p-4 border-b border-white/5 overflow-hidden">
                  
                  {/* Subtle Blueprint grid texture background */}
                  <div className="absolute inset-0 bg-grid-glow opacity-80 pointer-events-none" />
                  
                  {/* Vector SVG plot */}
                  <div className="w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                    {item.blueprintSvg}
                  </div>

                  {/* Laser alignment overlay lines on group hover */}
                  <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <div className="absolute w-full h-[1px] bg-brand-primary/20 top-1/2 left-0 transition-all duration-700" />
                    <div className="absolute h-full w-[1px] bg-brand-primary/20 left-1/2 top-0 transition-all duration-700" />
                  </div>

                  {/* Corner brackets */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-brand-primary/30" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-brand-primary/30" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-brand-primary/30" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-brand-primary/30" />

                  {/* Zoom indicator hover icon */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-brand-bg border border-brand-primary p-2.5 rounded text-brand-primary flex items-center justify-center shadow-lg">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Info and Tags Area */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#22C55E] bg-brand-primary/10 rounded-full px-2 py-0.5 uppercase font-semibold">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono text-brand-text-secondary">
                      {`[ MODEL 0${item.id}-CA ]`}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white group-hover:text-brand-primary transition-colors uppercase leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-text-secondary mt-1 tracking-wider">
                    {`Gate Project · San Jose, CA`}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section
        id="testimonials"
        className="py-24 bg-brand-bg relative border-t border-white/5"
      >
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-brand-primary/2 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-5xl uppercase tracking-wider text-white">
              Trusted by <span className="text-brand-primary">Professionals</span>
            </h2>
            <div className="h-1 w-20 bg-brand-primary mx-auto mt-4 mb-6" />
            <p className="text-brand-text-secondary font-medium tracking-wide max-w-xl mx-auto">
              Read real feedback from general contractors, property management leads, and commercial facility developers near San Jose.
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-brand-surface border border-brand-primary/10 p-8 rounded-lg relative hover:border-brand-primary/30 transition-all flex flex-col justify-between"
              >
                {/* Large quote mark overlay */}
                <div className="absolute right-6 top-4 font-serif text-8xl text-brand-primary/5 select-none font-bold">
                  “
                </div>

                <div>
                  {/* Star rating indicators */}
                  <div className="flex items-center space-x-1 mb-5">
                    {[...Array(t.rating)].map((_, s) => (
                      <Star key={s} className="w-5 h-5 fill-brand-primary text-brand-primary" />
                    ))}
                  </div>

                  {/* Feedback text */}
                  <p className="text-brand-text-primary text-base leading-relaxed italic mb-6">
                    "{t.text}"
                  </p>
                </div>

                {/* Reviewer Details */}
                <div className="border-t border-brand-primary/10 pt-4 mt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-heading font-bold text-white text-lg tracking-wide uppercase">
                      {t.name}
                    </h4>
                    <p className="text-xs text-brand-text-secondary">
                      {t.role}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-brand-primary uppercase">
                    {t.location}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. CONTACT / QUOTE FORM SECTION */}
      <section
        ref={sectionRefs.contact}
        id="contact"
        className="py-24 bg-brand-surface-muted bg-grid-glow relative border-t border-brand-primary/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left side info block (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-heading font-bold text-3xl sm:text-5xl uppercase tracking-wider text-white mb-4">
                  Get Your <span className="text-brand-primary">Free Quote</span>
                </h2>
                <div className="h-1 w-20 bg-brand-primary mb-6" />
                <p className="text-brand-text-secondary leading-relaxed">
                  Provide your blueprint specifications, project details, or emergency repair request. You will receive an estimator callback in 24 hours.
                </p>
              </div>

              {/* Direct Reach cards block */}
              <div className="bg-brand-surface border border-brand-primary/10 p-6 rounded-lg space-y-5">
                
                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-primary/10 text-brand-primary p-3 rounded border border-brand-primary/15">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-heading tracking-widest uppercase text-brand-text-secondary leading-none mb-1">
                      Estimations line:
                    </h4>
                    <a
                      href="tel:(408)555-0100"
                      className="text-lg font-mono font-bold text-white hover:text-brand-primary transition-colors"
                      id="contact-tel-link"
                    >
                      (408) 555-0100
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-primary/10 text-brand-primary p-3 rounded border border-brand-primary/15">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-heading tracking-widest uppercase text-brand-text-secondary leading-none mb-1">
                      Instagram Showcase:
                    </h4>
                    <a
                      href="https://www.instagram.com/californiagatesandwelding"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-sans font-bold text-white hover:text-brand-primary transition-colors"
                    >
                      @californiagatesandwelding
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-primary/10 text-brand-primary p-3 rounded border border-brand-primary/15">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-heading tracking-widest uppercase text-brand-text-secondary leading-none mb-1">
                      Service Hub HQ:
                    </h4>
                    <span className="text-lg text-white font-bold block">
                      San Jose, California
                    </span>
                    <span className="text-xs text-brand-text-secondary">
                      Full South Bay coverage
                    </span>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-primary/10 text-brand-primary p-3 rounded border border-brand-primary/15">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-heading tracking-widest uppercase text-brand-text-secondary leading-none mb-1">
                      Business Hours:
                    </h4>
                    <span className="text-base text-white font-bold block">
                      Mon–Sat 7:00 AM–6:00 PM
                    </span>
                    <span className="text-xs text-brand-text-secondary">
                      Closed Sundays
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right side form block (7 cols) */}
            <div className="lg:col-span-7 bg-brand-surface border border-brand-primary/20 rounded-xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
              
              {/* Submission success feedback view */}
              {formSubmitted ? (
                <div className="py-12 text-center space-y-6 animate-in zoom-in duration-300">
                  <div className="w-16 h-16 bg-brand-primary text-black rounded-full flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                    <Check className="w-8 h-8" strokeWidth="3" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl uppercase tracking-wider text-white">
                    Quote Request Received!
                  </h3>
                  <p className="text-brand-text-secondary text-base max-w-sm mx-auto">
                    Thanks! We will review your description and be in touch within 24 hours.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="border border-brand-primary/30 text-brand-primary hover:bg-brand-primary/10 text-xs tracking-widest uppercase py-2 px-5 rounded mt-4"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6" id="quote-request-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-xs font-heading tracking-widest uppercase text-brand-text-secondary">
                        Full Name <span className="text-brand-primary">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Robert Myers"
                        className="w-full bg-[#1A251A] border border-brand-primary/20 focus:border-brand-primary rounded-md px-4 py-3 text-white placeholder-emerald-950/40 text-sm focus:outline-none transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-xs font-heading tracking-widest uppercase text-brand-text-secondary">
                        Phone Number <span className="text-brand-primary">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. (408) 555-0100"
                        className="w-full bg-[#1A251A] border border-brand-primary/20 focus:border-brand-primary rounded-md px-4 py-3 text-white placeholder-emerald-950/40 text-sm focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-xs font-heading tracking-widest uppercase text-brand-text-secondary">
                        Email Address <span className="text-brand-primary">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. robert@projectbuild.com"
                        className="w-full bg-[#1A251A] border border-brand-primary/20 focus:border-brand-primary rounded-md px-4 py-3 text-white placeholder-emerald-950/40 text-sm focus:outline-none transition-all"
                      />
                    </div>

                    {/* Service Type select */}
                    <div className="space-y-2">
                      <label htmlFor="serviceType" className="block text-xs font-heading tracking-widest uppercase text-brand-text-secondary">
                        Service Type Required
                      </label>
                      <select
                        name="serviceType"
                        id="serviceType"
                        value={formData.serviceType}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A251A] border border-brand-primary/20 focus:border-brand-primary rounded-md px-4 py-3 text-white text-sm focus:outline-none transition-all cursor-pointer"
                      >
                        <option value="Steel Gates">Steel Gates</option>
                        <option value="Railings &amp; Fencing">Railings &amp; Fencing</option>
                        <option value="Mobile Welding">Mobile Welding</option>
                        <option value="Custom Fabrication">Custom Fabrication</option>
                        <option value="Motor Install">Motor Install</option>
                        <option value="Other">Other Category</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-2">
                    <label htmlFor="description" className="block text-xs font-heading tracking-widest uppercase text-brand-text-secondary">
                      Project Description <span className="text-brand-text-secondary/50">(optional)</span>
                    </label>
                    <textarea
                      name="description"
                      id="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Please share dimensions or details of your gates, railings, or repair request..."
                      className="w-full bg-[#1A251A] border border-brand-primary/20 focus:border-brand-primary rounded-md px-4 py-3 text-white placeholder-emerald-950/40 text-sm focus:outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-primary hover:bg-brand-primary/95 text-black font-heading font-bold tracking-widest uppercase text-sm py-4 rounded skew-x-[-4deg] transition-all cursor-pointer disabled:opacity-50 relative flex items-center justify-center space-x-2 shadow-lg"
                    id="submit-quote-btn"
                  >
                    <span>{isSubmitting ? "Processing..." : "Send My Quote Request"}</span>
                    {!isSubmitting && <ChevronRight className="w-5 h-5" />}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-brand-footer text-teal-900 border-t border-brand-primary/10 py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-12">
            
            {/* Logo/Tagline (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-3 text-white uppercase tracking-widest">
                <svg
                  className="w-6 h-6 text-brand-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M3 21V3h18v18H3z" />
                  <path d="M8 3v18M16 3v18M3 9h18M3 15h18" />
                </svg>
                <span className="font-heading font-bold text-xl tracking-wide">
                  California Gates &amp; Welding
                </span>
              </div>
              <p className="text-brand-text-secondary text-sm font-medium tracking-wide">
                "Steel Built to Last." Professional-grade gates, rails, and structural adjustments for the commercial properties of the Silicon Valley.
              </p>
            </div>

            {/* Quick Links (4 cols) */}
            <div className="md:col-span-4 flex flex-col space-y-3">
              <span className="font-heading font-bold uppercase text-xs tracking-widest text-[#22C55E]">
                Quick Links
              </span>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <button
                  onClick={() => handleScrollToSection("services")}
                  className="text-left text-brand-text-secondary hover:text-white transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => handleScrollToSection("gallery")}
                  className="text-left text-brand-text-secondary hover:text-white transition-colors"
                >
                  Blueprints Work
                </button>
                <button
                  onClick={() => handleScrollToSection("about")}
                  className="text-left text-brand-text-secondary hover:text-white transition-colors"
                >
                  About Story
                </button>
                <button
                  onClick={() => handleScrollToSection("contact")}
                  className="text-left text-brand-text-secondary hover:text-white transition-colors"
                >
                  Request Quote
                </button>
              </div>
            </div>

            {/* Social Link (3 cols) */}
            <div className="md:col-span-3 space-y-3">
              <span className="font-heading font-bold uppercase text-xs tracking-widest text-[#22C55E] block">
                Social Hub
              </span>
              <a
                href="https://www.instagram.com/californiagatesandwelding"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-sm text-brand-text-secondary hover:text-brand-primary transition-colors"
              >
                <Instagram className="w-5 h-5 text-brand-primary" />
                <span>@californiagatesandwelding</span>
              </a>
            </div>

          </div>

          {/* Bottom Copyright Block */}
          <div className="border-t border-brand-primary/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-text-secondary font-mono space-y-4 sm:space-y-0">
            <span>
              &copy; 1993 - 2026 California Gates &amp; Welding. All Rights Reserved.
            </span>
            <span className="flex items-center space-x-1">
              <span>Licensed, Bonded &amp; Insured in CA</span>
            </span>
          </div>

        </div>
      </footer>

      {/* DYNAMIC BLUEPRINT ZOOM LIGHTBOX MODAL */}
      {selectedGalleryItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 transition-all duration-300 animate-in fade-in" id="blueprint-modal">
          <div className="relative w-full max-w-4xl bg-brand-surface border border-brand-primary/45 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(34,197,94,0.3)] flex flex-col lg:flex-row max-h-[90vh]">
            
            {/* Vector Blueprint render block */}
            <div className="w-full lg:w-3/5 bg-brand-bg relative flex items-center justify-center p-6 border-b lg:border-b-0 lg:border-r border-brand-primary/10">
              <div className="absolute inset-0 bg-grid-glow pointer-events-none" />
              <div className="w-full max-h-[40vh] lg:max-h-[60vh]">
                {selectedGalleryItem.blueprintSvg}
              </div>
              
              {/* Corner blueprints aesthetic grid indicators */}
              <div className="absolute top-4 left-4 font-mono text-[10px] text-brand-primary/40">
                DRWG REF: 0{selectedGalleryItem.id}-BAY
              </div>
              <div className="absolute bottom-4 left-4 font-mono text-[10px] text-brand-primary/40">
                SCALE: N.T.S.
              </div>
            </div>

            {/* Spec breakdown details info container */}
            <div className="w-full lg:w-2/5 p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono bg-brand-primary/10 text-[#22C55E] rounded-full px-2 py-0.5 tracking-widest uppercase font-semibold">
                    {selectedGalleryItem.category}
                  </span>
                  <button
                    onClick={() => setSelectedGalleryItem(null)}
                    className="text-brand-text-secondary hover:text-brand-primary p-1 focus:outline-none focus:ring-1 focus:ring-brand-primary/30 rounded"
                    aria-label="Close modal"
                    id="close-blueprint-btn"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-2xl uppercase tracking-wider text-white leading-tight">
                    {selectedGalleryItem.title}
                  </h3>
                  <p className="text-xs font-mono text-brand-primary">
                    TAG: {selectedGalleryItem.tag}
                  </p>
                </div>

                <p className="text-brand-text-secondary text-sm leading-relaxed">
                  {selectedGalleryItem.description}
                </p>

                {/* Simulated Specification stats list */}
                <div className="border-t border-brand-primary/10 pt-4 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-text-secondary uppercase">Material:</span>
                    <span className="text-white font-mono">Structural Hot-Rolled Steel</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-text-secondary uppercase">Finish:</span>
                    <span className="text-white font-mono">Powder-Coated Weather Guard</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-text-secondary uppercase">Weld standard:</span>
                    <span className="text-white font-mono">AWS D1.1 Certified Integrity</span>
                  </div>
                </div>
              </div>

              {/* Action trigger button inside modal */}
              <button
                onClick={() => {
                  setSelectedGalleryItem(null);
                  handleScrollToSection("contact");
                  setFormData(prev => ({ ...prev, serviceType: selectedGalleryItem.category, description: `Inquiry regarding draft schematic spec: ${selectedGalleryItem.title}` }));
                }}
                className="w-full bg-brand-primary hover:bg-brand-primary/95 text-black font-heading font-bold text-xs tracking-widest uppercase py-3.5 rounded mt-8 flex items-center justify-center space-x-1.5 transition-all"
                id="modal-cta-quote"
              >
                <span>Request Custom Layout</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* FLOATING WHATSAPP INTERACTIVE BUTTON */}
      <a
        href="https://wa.me/14085550100"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-600 hover:bg-green-500 text-white p-4 rounded-full shadow-[0_4px_20px_rgba(21,128,61,0.5)] hover:shadow-[0_0_25px_rgba(34,197,94,0.7)] transition-all hover:scale-105 group"
        aria-label="Chat with California Gates and Welding on WhatsApp"
        id="whatsapp-fab"
      >
        <MessageCircle className="w-6 h-6 transform group-hover:rotate-12 transition-transform duration-300" />
        {/* Quick hover notification badge */}
        <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-[#111811] text-brand-primary text-[10px] font-heading tracking-widest uppercase py-1 px-3 border border-brand-primary/20 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Quick Text: (408) 555-0100
        </span>
      </a>

    </div>
  );
}

// Custom simple fence/railing representative icon representation for architectural styles (Lucide fallback)
function FenceIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 3v18" />
      <path d="M20 3v18" />
      <path d="M12 3v18" />
      <path d="M2 8h20" />
      <path d="M2 16h20" />
      {/* Picket top arrows */}
      <path d="m4 3 2 2-2 2" />
      <path d="m12 3 2 2-2 2" />
      <path d="m20 3 2 2-2 2" />
    </svg>
  );
}
