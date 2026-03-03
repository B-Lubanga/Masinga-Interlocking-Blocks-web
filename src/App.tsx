import { useEffect, useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Check, ArrowRight } from 'lucide-react';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const buildRef = useRef<HTMLDivElement>(null);
  const farmRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Hero load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.fromTo('.hero-image', 
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9 }
      )
      .fromTo('.hero-divider',
        { scaleY: 0 },
        { scaleY: 1, duration: 0.7, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo('.hero-headline span',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
        '-=0.4'
      )
      .fromTo('.hero-subheadline',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        '-=0.3'
      )
      .fromTo('.hero-cta',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        '-=0.3'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven animations for pinned sections
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Section - Exit animation
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress > 0.7) {
            const exitProgress = (progress - 0.7) / 0.3;
            gsap.set('.hero-headline, .hero-subheadline, .hero-cta', {
              x: exitProgress * 18 + 'vw',
              opacity: 1 - exitProgress * 0.75
            });
            gsap.set('.hero-image', {
              x: -exitProgress * 18 + 'vw',
              opacity: 1 - exitProgress * 0.65
            });
            gsap.set('.hero-divider', {
              scaleY: 1 - exitProgress * 0.8,
              opacity: 1 - exitProgress * 0.8
            });
          }
        },
        onLeaveBack: () => {
          gsap.set('.hero-headline, .hero-subheadline, .hero-cta', { x: 0, opacity: 1 });
          gsap.set('.hero-image', { x: 0, opacity: 1 });
          gsap.set('.hero-divider', { scaleY: 1, opacity: 1 });
        }
      });

      // Product Section
      const productTl = gsap.timeline({
        scrollTrigger: {
          trigger: productRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      productTl
        .fromTo('.product-image', 
          { x: '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo('.product-divider',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none' },
          0
        )
        .fromTo('.product-headline',
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo('.product-specs',
          { x: '-30vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.05
        )
        .fromTo('.product-cta',
          { y: '18vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .to('.product-content', {
          x: '-16vw',
          opacity: 0.25,
          ease: 'power2.in'
        }, 0.7)
        .to('.product-image', {
          x: '16vw',
          opacity: 0.35,
          ease: 'power2.in'
        }, 0.7)
        .to('.product-divider', {
          scaleY: 0.2,
          opacity: 0,
          ease: 'power2.in'
        }, 0.7);

      // Build Section
      const buildTl = gsap.timeline({
        scrollTrigger: {
          trigger: buildRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      buildTl
        .fromTo('.build-image',
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo('.build-divider',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none' },
          0
        )
        .fromTo('.build-headline',
          { x: '40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo('.build-body, .build-bullets',
          { y: '18vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.05
        )
        .fromTo('.build-cta',
          { y: '14vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .to('.build-content', {
          x: '16vw',
          opacity: 0.25,
          ease: 'power2.in'
        }, 0.7)
        .to('.build-image', {
          x: '-16vw',
          opacity: 0.35,
          ease: 'power2.in'
        }, 0.7);

      // Farm Section
      const farmTl = gsap.timeline({
        scrollTrigger: {
          trigger: farmRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      farmTl
        .fromTo('.farm-image',
          { x: '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo('.farm-divider',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none' },
          0
        )
        .fromTo('.farm-headline',
          { x: '-40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo('.farm-body, .farm-chips',
          { y: '16vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.05
        )
        .fromTo('.farm-cta',
          { y: '12vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .to('.farm-content', {
          x: '-16vw',
          opacity: 0.25,
          ease: 'power2.in'
        }, 0.7)
        .to('.farm-image', {
          x: '16vw',
          opacity: 0.35,
          ease: 'power2.in'
        }, 0.7);

      // Flowing sections animation
      // Process Section
      gsap.fromTo('.process-title',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true
          }
        }
      );

      gsap.fromTo('.process-step',
        { y: 60, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.6,
          scrollTrigger: {
            trigger: '.process-steps',
            start: 'top 75%',
            end: 'top 50%',
            scrub: true
          }
        }
      );

      // Gallery Section
      gsap.fromTo('.gallery-title',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top 80%',
            end: 'top 60%',
            scrub: true
          }
        }
      );

      gsap.fromTo('.gallery-item',
        { y: 80, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          duration: 0.8,
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 75%',
            end: 'top 45%',
            scrub: true
          }
        }
      );

      // Testimonials Section
      gsap.fromTo('.testimonials-title',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: testimonialsRef.current,
            start: 'top 80%',
            end: 'top 60%',
            scrub: true
          }
        }
      );

      gsap.fromTo('.testimonial-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          scrollTrigger: {
            trigger: '.testimonials-grid',
            start: 'top 75%',
            end: 'top 50%',
            scrub: true
          }
        }
      );

      // Pricing Section
      gsap.fromTo('.pricing-title',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: pricingRef.current,
            start: 'top 80%',
            end: 'top 60%',
            scrub: true
          }
        }
      );

      gsap.fromTo('.pricing-card',
        { y: 60, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.6,
          scrollTrigger: {
            trigger: '.pricing-grid',
            start: 'top 75%',
            end: 'top 50%',
            scrub: true
          }
        }
      );

      // Contact Section
      gsap.fromTo('.contact-content',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 80%',
            end: 'top 60%',
            scrub: true
          }
        }
      );

      gsap.fromTo('.contact-form',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 70%',
            end: 'top 50%',
            scrub: true
          }
        }
      );

    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div ref={mainRef} className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0B0B0C]/90 backdrop-blur-md border-b border-white/5">
        <div className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-xl text-gold">Masinga</span>
            <span className="font-display font-bold text-xl text-[#F4F1EA]">Blocks</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollToSection(productRef)} className="nav-link">Products</button>
            <button onClick={() => scrollToSection(buildRef)} className="nav-link">Build</button>
            <button onClick={() => scrollToSection(farmRef)} className="nav-link">Farm</button>
            <button onClick={() => scrollToSection(processRef)} className="nav-link">Process</button>
            <button onClick={() => scrollToSection(galleryRef)} className="nav-link">Gallery</button>
            <button onClick={() => scrollToSection(contactRef)} className="nav-link">Contact</button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-[#F4F1EA]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu lg:hidden">
          <button onClick={() => scrollToSection(productRef)} className="text-2xl font-display font-bold text-[#F4F1EA] hover:text-gold transition-colors">Products</button>
          <button onClick={() => scrollToSection(buildRef)} className="text-2xl font-display font-bold text-[#F4F1EA] hover:text-gold transition-colors">Build</button>
          <button onClick={() => scrollToSection(farmRef)} className="text-2xl font-display font-bold text-[#F4F1EA] hover:text-gold transition-colors">Farm</button>
          <button onClick={() => scrollToSection(processRef)} className="text-2xl font-display font-bold text-[#F4F1EA] hover:text-gold transition-colors">Process</button>
          <button onClick={() => scrollToSection(galleryRef)} className="text-2xl font-display font-bold text-[#F4F1EA] hover:text-gold transition-colors">Gallery</button>
          <button onClick={() => scrollToSection(contactRef)} className="text-2xl font-display font-bold text-[#F4F1EA] hover:text-gold transition-colors">Contact</button>
          <button onClick={() => scrollToSection(contactRef)} className="btn-primary mt-8">Get a Quote</button>
        </div>
      )}

      {/* Section 1: Hero */}
      <section ref={heroRef} className="section-pinned bg-[#0B0B0C] pt-16">
        <div className="absolute inset-0 flex">
          {/* Left Image Panel */}
          <div className="hero-image relative w-[52vw] h-full overflow-hidden">
            <img 
              src="/hero_material_texture.jpg" 
              alt="Interlocking blocks texture" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B0B0C]/30" />
          </div>

          {/* Gold Divider */}
          <div className="hero-divider absolute left-[52vw] top-[10vh] w-[2px] h-[80vh] gold-divider" />

          {/* Right Content Panel */}
          <div className="w-[48vw] h-full flex flex-col justify-center px-[6vw]">
            <span className="font-mono text-xs text-gold uppercase tracking-[0.12em] mb-6">
              Interlocking Blocks
            </span>
            <h1 className="hero-headline font-display font-black text-5xl lg:text-7xl text-[#F4F1EA] uppercase leading-[0.92] tracking-tight mb-8">
              <span className="block">Build</span>
              <span className="block">With</span>
              <span className="block text-gold">Earth</span>
            </h1>
            <p className="hero-subheadline text-[#B8B2A6] text-lg lg:text-xl max-w-md mb-10 leading-relaxed">
              Stabilized soil blocks engineered for modern homes, farms, and lasting value—made in Masinga.
            </p>
            <div className="hero-cta flex flex-wrap gap-4">
              <button onClick={() => scrollToSection(productRef)} className="btn-primary">
                Explore Products
              </button>
              <button onClick={() => scrollToSection(contactRef)} className="btn-secondary">
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Product Showcase */}
      <section ref={productRef} className="section-pinned bg-[#0B0B0C]">
        <div className="absolute inset-0 flex">
          {/* Left Content Panel */}
          <div className="product-content w-[48vw] h-full flex flex-col justify-center px-[6vw]">
            <h2 className="product-headline font-display font-black text-5xl lg:text-6xl text-[#F4F1EA] uppercase leading-[0.95] tracking-tight mb-8">
              The<br/><span className="text-gold">Block</span>
            </h2>
            <p className="text-[#B8B2A6] text-lg max-w-md mb-8 leading-relaxed">
              A precision-pressed interlocking unit made from stabilized soil. Stronger than traditional blocks, faster to stack, and built to last.
            </p>
            <div className="space-y-4 mb-10">
              <div className="product-specs flex items-center gap-3">
                <div className="w-2 h-2 bg-gold rounded-full" />
                <span className="text-[#F4F1EA]">Compression: <span className="text-[#B8B2A6]">3–5 MPa</span></span>
              </div>
              <div className="product-specs flex items-center gap-3">
                <div className="w-2 h-2 bg-gold rounded-full" />
                <span className="text-[#F4F1EA]">Stabilizer: <span className="text-[#B8B2A6]">4–6% cement</span></span>
              </div>
              <div className="product-specs flex items-center gap-3">
                <div className="w-2 h-2 bg-gold rounded-full" />
                <span className="text-[#F4F1EA]">Sizes: <span className="text-[#B8B2A6]">Standard & Half-block</span></span>
              </div>
              <div className="product-specs flex items-center gap-3">
                <div className="w-2 h-2 bg-gold rounded-full" />
                <span className="text-[#F4F1EA]">Finish: <span className="text-[#B8B2A6]">Smooth / Textured</span></span>
              </div>
            </div>
            <button onClick={() => scrollToSection(contactRef)} className="product-cta btn-primary w-fit">
              See Specifications
            </button>
          </div>

          {/* Gold Divider */}
          <div className="product-divider absolute left-[48vw] top-[12vh] w-[2px] h-[76vh] gold-divider" />

          {/* Right Image Panel */}
          <div className="product-image absolute right-0 top-0 w-[52vw] h-full overflow-hidden">
            <img 
              src="/product_block_detail.jpg" 
              alt="Interlocking block detail" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0B0B0C]/20" />
          </div>
        </div>
      </section>

      {/* Section 3: Build Services */}
      <section ref={buildRef} className="section-pinned bg-[#0B0B0C]">
        <div className="absolute inset-0 flex">
          {/* Left Image Panel */}
          <div className="build-image relative w-[54vw] h-full overflow-hidden">
            <img 
              src="/build_site_house.jpg" 
              alt="House construction" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B0B0C]/30" />
          </div>

          {/* Gold Divider */}
          <div className="build-divider absolute left-[54vw] top-[10vh] w-[2px] h-[80vh] gold-divider" />

          {/* Right Content Panel */}
          <div className="build-content w-[46vw] h-full flex flex-col justify-center px-[6vw]">
            <h2 className="build-headline font-display font-black text-5xl lg:text-6xl text-[#F4F1EA] uppercase leading-[0.95] tracking-tight mb-8">
              We Build<br/><span className="text-gold">For You</span>
            </h2>
            <p className="build-body text-[#B8B2A6] text-lg max-w-md mb-8 leading-relaxed">
              From foundation to roof, our crew delivers tidy, durable construction—on time and on budget.
            </p>
            <div className="space-y-3 mb-10">
              <div className="build-bullets flex items-center gap-3">
                <Check className="w-5 h-5 text-gold" />
                <span className="text-[#F4F1EA]">Residential homes</span>
              </div>
              <div className="build-bullets flex items-center gap-3">
                <Check className="w-5 h-5 text-gold" />
                <span className="text-[#F4F1EA]">Farm structures & stores</span>
              </div>
              <div className="build-bullets flex items-center gap-3">
                <Check className="w-5 h-5 text-gold" />
                <span className="text-[#F4F1EA]">Finishes & roofing</span>
              </div>
            </div>
            <button onClick={() => scrollToSection(contactRef)} className="build-cta btn-primary w-fit">
              Start Your Project
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Farm & Structures */}
      <section ref={farmRef} className="section-pinned bg-[#0B0B0C]">
        <div className="absolute inset-0 flex">
          {/* Left Content Panel */}
          <div className="farm-content w-[48vw] h-full flex flex-col justify-center px-[6vw]">
            <h2 className="farm-headline font-display font-black text-5xl lg:text-6xl text-[#F4F1EA] uppercase leading-[0.95] tracking-tight mb-8">
              Built For<br/><span className="text-gold">The Land</span>
            </h2>
            <p className="farm-body text-[#B8B2A6] text-lg max-w-md mb-8 leading-relaxed">
              Strong walls for stores, poultry houses, and grain shelters—designed for airflow, security, and low maintenance.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="farm-chips px-4 py-2 bg-[#141414] border border-[#2A2A2A] rounded-full text-[#F4F1EA] text-sm">
                Poultry & dairy units
              </span>
              <span className="farm-chips px-4 py-2 bg-[#141414] border border-[#2A2A2A] rounded-full text-[#F4F1EA] text-sm">
                Grain & tool stores
              </span>
              <span className="farm-chips px-4 py-2 bg-[#141414] border border-[#2A2A2A] rounded-full text-[#F4F1EA] text-sm">
                Fencing & perimeter walls
              </span>
            </div>
            <button onClick={() => scrollToSection(galleryRef)} className="farm-cta btn-primary w-fit">
              View Farm Builds
            </button>
          </div>

          {/* Gold Divider */}
          <div className="farm-divider absolute left-[48vw] top-[12vh] w-[2px] h-[76vh] gold-divider" />

          {/* Right Image Panel */}
          <div className="farm-image absolute right-0 top-0 w-[52vw] h-full overflow-hidden">
            <img 
              src="/farm_structure.jpg" 
              alt="Farm structure" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0B0B0C]/20" />
          </div>
        </div>
      </section>

      {/* Section 5: Process */}
      <section ref={processRef} className="min-h-screen bg-[#0B0B0C] py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="process-title font-display font-black text-4xl lg:text-5xl text-[#F4F1EA] uppercase leading-tight tracking-tight mb-4">
              From Soil To <span className="text-gold">Structure</span>
            </h2>
            <p className="text-[#B8B2A6] text-lg">
              A simple, repeatable process—optimized for quality and speed.
            </p>
          </div>

          <div className="process-steps relative">
            {/* Timeline Line */}
            <div className="absolute left-8 lg:left-1/2 lg:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold via-gold/50 to-gold/20" />

            {/* Step 1 */}
            <div className="process-step relative flex items-start gap-8 mb-12 lg:flex-row-reverse lg:items-center">
              <div className="hidden lg:block w-1/2" />
              <div className="absolute left-8 lg:left-1/2 w-4 h-4 bg-gold rounded-full -translate-x-1.5 lg:-translate-x-2" />
              <div className="ml-16 lg:ml-0 lg:w-1/2 lg:px-12">
                <span className="font-mono text-gold text-sm uppercase tracking-wider">01</span>
                <h3 className="font-display font-bold text-2xl text-[#F4F1EA] mt-2 mb-3">Select & Mix</h3>
                <p className="text-[#B8B2A6] leading-relaxed">
                  We blend on-site soil with sand and cement to a precise ratio. Black cotton soil works with proper stabilization.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="process-step relative flex items-start gap-8 mb-12 lg:items-center">
              <div className="hidden lg:block w-1/2" />
              <div className="absolute left-8 lg:left-1/2 w-4 h-4 bg-gold rounded-full -translate-x-1.5 lg:-translate-x-2" />
              <div className="ml-16 lg:ml-0 lg:w-1/2 lg:px-12">
                <span className="font-mono text-gold text-sm uppercase tracking-wider">02</span>
                <h3 className="font-display font-bold text-2xl text-[#F4F1EA] mt-2 mb-3">Press & Cure</h3>
                <p className="text-[#B8B2A6] leading-relaxed">
                  Blocks are machine-pressed and cured for 7–14 days to achieve maximum strength and durability.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="process-step relative flex items-start gap-8 mb-12 lg:flex-row-reverse lg:items-center">
              <div className="hidden lg:block w-1/2" />
              <div className="absolute left-8 lg:left-1/2 w-4 h-4 bg-gold rounded-full -translate-x-1.5 lg:-translate-x-2" />
              <div className="ml-16 lg:ml-0 lg:w-1/2 lg:px-12">
                <span className="font-mono text-gold text-sm uppercase tracking-wider">03</span>
                <h3 className="font-display font-bold text-2xl text-[#F4F1EA] mt-2 mb-3">Deliver & Stack</h3>
                <p className="text-[#B8B2A6] leading-relaxed">
                  Delivered to site and interlocked—no mortar needed between blocks, reducing construction time by 40%.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="process-step relative flex items-start gap-8 lg:items-center">
              <div className="hidden lg:block w-1/2" />
              <div className="absolute left-8 lg:left-1/2 w-4 h-4 bg-gold rounded-full -translate-x-1.5 lg:-translate-x-2" />
              <div className="ml-16 lg:ml-0 lg:w-1/2 lg:px-12">
                <span className="font-mono text-gold text-sm uppercase tracking-wider">04</span>
                <h3 className="font-display font-bold text-2xl text-[#F4F1EA] mt-2 mb-3">Finish & Handover</h3>
                <p className="text-[#B8B2A6] leading-relaxed">
                  Plaster, paint, or leave exposed—your choice. We complete finishes and hand over a durable structure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Gallery */}
      <section ref={galleryRef} className="min-h-screen bg-[#141414] py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="gallery-title font-display font-black text-4xl lg:text-5xl text-[#F4F1EA] uppercase leading-tight tracking-tight mb-12">
            <span className="text-gold">Projects</span>
          </h2>

          <div className="gallery-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Large Image Left */}
            <div className="gallery-item relative overflow-hidden rounded-xl group md:col-span-1 md:row-span-2">
              <img 
                src="/gallery_residential_01.jpg" 
                alt="Residential project" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="gallery-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-6 left-6">
                  <span className="font-mono text-gold text-xs uppercase tracking-wider">Residential</span>
                  <h3 className="font-display font-bold text-xl text-[#F4F1EA] mt-1">Modern Home — Masinga</h3>
                </div>
              </div>
            </div>

            {/* Small Image Right Top */}
            <div className="gallery-item relative overflow-hidden rounded-xl group">
              <img 
                src="/gallery_farm_02.jpg" 
                alt="Farm store" 
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="gallery-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4">
                  <span className="font-mono text-gold text-xs uppercase tracking-wider">Farm</span>
                  <h3 className="font-display font-bold text-lg text-[#F4F1EA] mt-1">Farm Store — 120 sqm</h3>
                </div>
              </div>
            </div>

            {/* Small Image Right Bottom */}
            <div className="gallery-item relative overflow-hidden rounded-xl group">
              <img 
                src="/gallery_poultry_04.jpg" 
                alt="Poultry house" 
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="gallery-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4">
                  <span className="font-mono text-gold text-xs uppercase tracking-wider">Agricultural</span>
                  <h3 className="font-display font-bold text-lg text-[#F4F1EA] mt-1">Poultry House — Ventilated</h3>
                </div>
              </div>
            </div>

            {/* Wide Image Bottom */}
            <div className="gallery-item relative overflow-hidden rounded-xl group md:col-span-2">
              <img 
                src="/gallery_wall_03.jpg" 
                alt="Perimeter wall" 
                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="gallery-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-6 left-6">
                  <span className="font-mono text-gold text-xs uppercase tracking-wider">Infrastructure</span>
                  <h3 className="font-display font-bold text-xl text-[#F4F1EA] mt-1">Perimeter Wall — 180m</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials */}
      <section ref={testimonialsRef} className="min-h-screen bg-[#0B0B0C] py-24 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="testimonials-title font-display font-black text-4xl lg:text-5xl text-[#F4F1EA] uppercase leading-tight tracking-tight text-center mb-16">
            What People <span className="text-gold">Say</span>
          </h2>

          <div className="testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="testimonial-card quote-card">
              <p className="text-[#F4F1EA] text-lg leading-relaxed mb-6">
                "The walls went up in days. Clean work, strong blocks. I couldn't believe how fast the house took shape."
              </p>
              <div>
                <p className="font-display font-bold text-gold">James K.</p>
                <p className="text-[#B8B2A6] text-sm">Homeowner</p>
              </div>
            </div>

            <div className="testimonial-card quote-card">
              <p className="text-[#F4F1EA] text-lg leading-relaxed mb-6">
                "Our store has stayed cool and secure through two seasons. The interlocking blocks really make a difference."
              </p>
              <div>
                <p className="font-display font-bold text-gold">Grace M.</p>
                <p className="text-[#B8B2A6] text-sm">Farmer</p>
              </div>
            </div>

            <div className="testimonial-card quote-card">
              <p className="text-[#F4F1EA] text-lg leading-relaxed mb-6">
                "Professional crew, clear pricing, no surprises. They've become my go-to for all construction projects."
              </p>
              <div>
                <p className="font-display font-bold text-gold">Peter O.</p>
                <p className="text-[#B8B2A6] text-sm">Contractor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Pricing */}
      <section ref={pricingRef} className="min-h-screen bg-[#0B0B0C] py-24 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="pricing-title font-display font-black text-4xl lg:text-5xl text-[#F4F1EA] uppercase leading-tight tracking-tight text-center mb-16">
            Choose A <span className="text-gold">Package</span>
          </h2>

          <div className="pricing-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Starter */}
            <div className="pricing-card">
              <div className="accent-line" />
              <div className="p-8">
                <h3 className="font-display font-bold text-2xl text-[#F4F1EA] mb-2">Materials Only</h3>
                <p className="text-[#B8B2A6] mb-6">Supply only. You manage the build.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>High-quality blocks</span>
                  </li>
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Site delivery</span>
                  </li>
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Stacking guidance</span>
                  </li>
                </ul>
                <div className="mb-6">
                  <span className="font-display font-black text-3xl text-gold">KSh 45</span>
                  <span className="text-[#B8B2A6]">/block</span>
                </div>
                <button onClick={() => scrollToSection(contactRef)} className="w-full btn-secondary">
                  Get Quote
                </button>
              </div>
            </div>

            {/* Standard */}
            <div className="pricing-card border-gold/50">
              <div className="accent-line" />
              <div className="p-8">
                <div className="inline-block px-3 py-1 bg-gold/10 rounded-full text-gold text-xs font-mono uppercase tracking-wider mb-4">
                  Most Popular
                </div>
                <h3 className="font-display font-bold text-2xl text-[#F4F1EA] mb-2">Shell Build</h3>
                <p className="text-[#B8B2A6] mb-6">Foundation to roof. You finish the interior.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>All materials included</span>
                  </li>
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Professional crew</span>
                  </li>
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Foundation to roof</span>
                  </li>
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Project management</span>
                  </li>
                </ul>
                <div className="mb-6">
                  <span className="font-display font-black text-3xl text-gold">KSh 4,200</span>
                  <span className="text-[#B8B2A6]">/sqm</span>
                </div>
                <button onClick={() => scrollToSection(contactRef)} className="w-full btn-primary">
                  Get Quote
                </button>
              </div>
            </div>

            {/* Complete */}
            <div className="pricing-card">
              <div className="accent-line" />
              <div className="p-8">
                <h3 className="font-display font-bold text-2xl text-[#F4F1EA] mb-2">Turnkey Home</h3>
                <p className="text-[#B8B2A6] mb-6">Design → build → finishes. Move-in ready.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Custom design</span>
                  </li>
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Full construction</span>
                  </li>
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Interior finishes</span>
                  </li>
                  <li className="flex items-center gap-3 text-[#F4F1EA]">
                    <Check className="w-5 h-5 text-gold" />
                    <span>Move-in ready</span>
                  </li>
                </ul>
                <div className="mb-6">
                  <span className="font-display font-black text-3xl text-gold">KSh 8,500</span>
                  <span className="text-[#B8B2A6]">/sqm</span>
                </div>
                <button onClick={() => scrollToSection(contactRef)} className="w-full btn-secondary">
                  Get Quote
                </button>
              </div>
            </div>
          </div>

          {/* Custom Project */}
          <div className="mt-12 text-center">
            <p className="text-[#B8B2A6] mb-4">Have a unique project? Let's talk.</p>
            <button onClick={() => scrollToSection(contactRef)} className="inline-flex items-center gap-2 text-gold hover:underline">
              Contact us <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 9: Contact */}
      <section ref={contactRef} className="min-h-screen bg-[#0B0B0C] py-24 px-6 lg:px-12 relative">
        {/* Map texture overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C69B3C' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Content */}
            <div className="contact-content">
              <h2 className="font-display font-black text-4xl lg:text-5xl text-[#F4F1EA] uppercase leading-tight tracking-tight mb-6">
                Start Your <span className="text-gold">Build</span>
              </h2>
              <p className="text-[#B8B2A6] text-lg mb-10 leading-relaxed">
                Tell us what you're planning. We'll reply with a clear quote and next steps.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#141414] rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-[#B8B2A6] text-sm">Call us</p>
                    <p className="text-[#F4F1EA] font-medium">+254 712 345 678</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#141414] rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-[#B8B2A6] text-sm">Email us</p>
                    <p className="text-[#F4F1EA] font-medium">build@masingablocks.co.ke</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#141414] rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-[#B8B2A6] text-sm">Visit us</p>
                    <p className="text-[#F4F1EA] font-medium">Masinga, Machakos County, Kenya</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="contact-form">
              <form className="bg-[#141414] rounded-xl p-8 border border-[#2A2A2A]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-[#B8B2A6] text-sm mb-2">Name</label>
                    <input type="text" placeholder="Your name" className="form-input" />
                  </div>
                  <div>
                    <label className="block text-[#B8B2A6] text-sm mb-2">Phone</label>
                    <input type="tel" placeholder="+254..." className="form-input" />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-[#B8B2A6] text-sm mb-2">Email</label>
                  <input type="email" placeholder="your@email.com" className="form-input" />
                </div>

                <div className="mb-6">
                  <label className="block text-[#B8B2A6] text-sm mb-2">Project Type</label>
                  <select className="form-input">
                    <option value="">Select project type</option>
                    <option value="residential">Residential Home</option>
                    <option value="farm">Farm Structure</option>
                    <option value="commercial">Commercial Building</option>
                    <option value="wall">Perimeter Wall</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-[#B8B2A6] text-sm mb-2">Message</label>
                  <textarea rows={4} placeholder="Tell us about your project..." className="form-input resize-none" />
                </div>

                <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
                  Send Inquiry <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-24 pt-8 border-t border-[#2A2A2A]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg text-gold">Masinga</span>
                <span className="font-display font-bold text-lg text-[#F4F1EA]">Blocks</span>
              </div>
              <p className="text-[#666] text-sm">
                © {new Date().getFullYear()} Masinga Interlocking Blocks. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-[#666] hover:text-gold text-sm transition-colors">Privacy</a>
                <a href="#" className="text-[#666] hover:text-gold text-sm transition-colors">Terms</a>
              </div>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}

export default App;
