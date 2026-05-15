"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const carouselInterval = useRef(null);
  const testimonialInterval = useRef(null);

  // Carousel images data
  const carouselImages = [
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm9JHgXPg3Xk4Wig2ou1TA0j0f2AnfV46uRA&s",
      alt: "Campus Life",
      caption: "State-of-the-art Campus",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUuc3IbFwgqNt8Bu6lAvie1cjxexcekE37AA&s",
      alt: "Library",
      caption: "24/7 Digital Library",
    },
    {
      src: "https://www.birlaopenminds.com/assets/img/blog/diverse-learners.jpg",
      alt: "Students",
      caption: "Diverse Student Community",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnccR2IsDOaHvbIB7BdsDBYqxy-K9rvQNwsA&s",
      alt: "Graduation",
      caption: "Global Graduation Ceremony",
    },
    {
      src: "https://xavo.com/hs-fs/hubfs/figure1_lab_automation_robotics.png?width=908&height=518&name=figure1_lab_automation_robotics.png",
      alt: "Tech Lab",
      caption: "AI & Robotics Labs",
    },
    {
      src: "https://cdn-attachments.timesofmalta.com/52bc461dbb980e0471bd01fe4bfa422c-574295289-1301804590-4d97f62e-620x348.jpg",
      alt: "Sports",
      caption: "World-class Sports Facilities",
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      name: "Riya Mehta",
      course: "AI & Machine Learning",
      text: "The curriculum and mentorship at JGUNI gave me hands-on experience with real-world AI models. I landed my dream job at a top tech firm!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Arjun Nair",
      course: "Business Analytics",
      text: "Incredible faculty and startup culture. The industry projects boosted my confidence and helped me build a stellar portfolio.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sophia Roy",
      course: "Product Design",
      text: "Modern labs, international collaborations, and constant support — JGUNI redefined my creativity and career path.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      name: "Vikram Singh",
      course: "Computer Science",
      text: "The hackathons and coding competitions helped me grow exponentially. I've received multiple offers from FAANG companies.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      name: "Neha Gupta",
      course: "Digital Marketing",
      text: "Real-world projects and industry mentors gave me an edge. The placement cell is extremely supportive!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/89.jpg",
    },
  ];

  // Auto-scroll carousel
  useEffect(() => {
    carouselInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(carouselInterval.current);
  }, [carouselImages.length]);

  // Auto-scroll testimonials
  useEffect(() => {
    testimonialInterval.current = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(testimonialInterval.current);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    resetCarouselTimer();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    resetCarouselTimer();
  };

  const resetCarouselTimer = () => {
    clearInterval(carouselInterval.current);
    carouselInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
  };

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    resetTestimonialTimer();
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    resetTestimonialTimer();
  };

  const resetTestimonialTimer = () => {
    clearInterval(testimonialInterval.current);
    testimonialInterval.current = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  // Smooth scroll handler
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Intersection Observer for fade-up animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".fade-target").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Programs", href: "#programs", id: "programs" },
    { name: "About", href: "#about", id: "about" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
    { name: "Contact", href: "#contact", id: "contact" },
    { name: "Careers", href: "/careers", isExternal: true },
  ];

  // Program data with images, details on hover
  const programs = [
    {
      name: "Engineering",
      icon: "⚙️",
      bgImage: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=2070&auto=format",
      duration: "4 Years",
      price: "$12,500/year",
      details: "Robotics, AI, core engineering with hands-on labs and industry internships.",
    },
    {
      name: "Artificial Intelligence",
      icon: "🧠",
      bgImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format",
      duration: "4 Years",
      price: "$14,800/year",
      details: "Machine learning, deep learning, computer vision, and NLP with real-world projects.",
    },
    {
      name: "Management",
      icon: "📊",
      bgImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format",
      duration: "2 Years",
      price: "$11,200/year",
      details: "Leadership, finance, marketing, strategy with global case studies.",
    },
    {
      name: "Design",
      icon: "🎨",
      bgImage: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format",
      duration: "4 Years",
      price: "$10,900/year",
      details: "UI/UX, product design, creative innovation with studio-based learning.",
    },
  ];

  // Features with different hover animations
  const features = [
    { icon: "🚀", title: "Industry Exposure", desc: "Real-world projects with top companies", hoverClass: "hover:animate-pulse hover:scale-105" },
    { icon: "🏛️", title: "Modern Campus", desc: "State-of-the-art infrastructure", hoverClass: "hover:animate-bounce" },
    { icon: "👩‍🏫", title: "Expert Faculty", desc: "Learn from industry leaders", hoverClass: "hover:animate-spin-slow hover:bg-linear-to-r" },
    { icon: "💡", title: "Practical Learning", desc: "Hands-on experience with live projects", hoverClass: "hover:animate-wiggle" },
    { icon: "🌍", title: "Global Collaboration", desc: "International partnerships & exchange", hoverClass: "hover:animate-pulse" },
    { icon: "🎯", title: "Career Support", desc: "100% placement assistance", hoverClass: "hover:animate-shake" },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* NAVBAR - Sticky with backdrop blur */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => scrollToSection("home")}>
            <div className="h-8 w-8 sm:h-9 sm:w-9 bg-linear-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
              <span className="text-white font-black text-base sm:text-xl">J</span>
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight bg-linear-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">
              JGUNI
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8 font-medium">
            {navLinks.map((link) =>
              link.isExternal ? (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-110 hover:translate-y-0.5 inline-block text-sm lg:text-base"
                >
                  {link.name}
                </a>
              ) : (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className="text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-110 hover:translate-y-0.5 text-sm lg:text-base"
                >
                  {link.name}
                </button>
              )
            )}
          </div>

          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("cta")}
              className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 text-white px-5 py-2 lg:px-6 lg:py-2.5 rounded-full font-semibold shadow-md hover:shadow-lg transform hover:scale-105 hover:-translate-y-0.5 text-sm lg:text-base"
            >
              Apply Now
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition z-50 relative"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-800 transition-transform duration-300 hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200 shadow-xl py-4 px-4 flex flex-col gap-3 animate-fade-up max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) =>
              link.isExternal ? (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-800 font-medium py-3 px-2 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 hover:translate-x-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ) : (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-gray-800 font-medium py-3 px-2 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 hover:translate-x-2"
                >
                  {link.name}
                </button>
              )
            )}
            <button
              onClick={() => {
                scrollToSection("cta");
                setMobileMenuOpen(false);
              }}
              className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-full font-semibold w-full mt-2 shadow-md transition-all duration-300 hover:scale-105"
            >
              Apply Now
            </button>
          </div>
        )}
      </nav>

      {/* IMAGE CAROUSEL - Full width below navbar */}
      <section id="home" className="pt-16 sm:pt-20 w-full relative">
        <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] w-full overflow-hidden">
          {carouselImages.map((img, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                idx === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-110"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                priority={idx === 0}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute bottom-6 sm:bottom-10 left-0 right-0 text-center text-white z-10 px-4">
                <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold drop-shadow-lg animate-pulse">{img.caption}</h2>
              </div>
            </div>
          ))}

          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110 hover:rotate-[-10deg]"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110 hover:rotate-10"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 left-0 right-0 flex justify-center gap-1.5 sm:gap-2 z-20 px-2 flex-wrap">
            {carouselImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentSlide(idx);
                  resetCarouselTimer();
                }}
                className={`transition-all duration-300 rounded-full hover:scale-125 ${
                  idx === currentSlide ? "w-6 sm:w-8 h-1.5 sm:h-2 bg-white" : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION - Cards with swirl and flip animations */}
      <section id="programs" className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-linear-to-br from-slate-50 to-blue-50/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16 fade-target">
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm inline-block hover:animate-pulse">Flagship Programs</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-3 bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Popular Programs
            </h2>
            <p className="text-gray-500 mt-3 sm:mt-4 text-base sm:text-lg max-w-2xl mx-auto px-4">
              Hover on cards to see swirling details
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {programs.map((program, idx) => (
              <div
                key={program.name}
                className="group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer fade-target hover:animate-pulse"
              >
                <div className="relative h-56 sm:h-60 md:h-64 w-full overflow-hidden">
                  <Image
                    src={program.bgImage}
                    alt={program.name}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <div className="text-5xl sm:text-6xl mb-2 sm:mb-3 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125">{program.icon}</div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white text-center px-2">{program.name}</h3>
                  </div>

                  {/* Swirling hover overlay */}
                  <div className="absolute inset-0 bg-linear-to-br from-indigo-900/95 via-purple-900/90 to-pink-900/95 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4 sm:p-6 transform group-hover:scale-100 scale-0 group-hover:rotate-0 rotate-12 origin-center">
                    <div className="space-y-2 sm:space-y-3 text-white animate-slide-up">
                      <h3 className="text-xl sm:text-2xl font-bold">{program.name}</h3>
                      <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-3 text-xs sm:text-sm">
                        <span className="bg-white/20 px-2 sm:px-3 py-1 rounded-full text-center hover:scale-105 transition">⏱️ {program.duration}</span>
                        <span className="bg-yellow-500/30 px-2 sm:px-3 py-1 rounded-full text-center hover:scale-105 transition">💰 {program.price}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">{program.details}</p>
                      <button
                        onClick={() => {
                          alert(`📚 ${program.name}\nDuration: ${program.duration}\nFees: ${program.price}\n\nJoin us for an exciting journey!`);
                        }}
                        className="mt-2 sm:mt-3 bg-white text-indigo-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold hover:bg-indigo-100 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                      >
                        Enroll Now →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION - with glow and scale animations */}
      <section id="about" className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-indigo-900 via-purple-800 to-pink-700 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format')] bg-cover bg-fixed mix-blend-overlay opacity-20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="fade-target order-2 lg:order-1 group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] group-hover:scale-105">
              <Image
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format"
                alt="campus life"
                width={800}
                height={600}
                className="object-cover w-full h-auto rounded-3xl transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2 text-white fade-target">
            <p className="text-yellow-300 uppercase tracking-wider font-semibold mb-3 text-sm hover:animate-pulse inline-block">About Us</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight transition-all duration-300 hover:scale-105 hover:translate-x-2">
              Building Future Leaders Through <span className="text-yellow-300">Modern Education</span>
            </h2>
            <p className="text-gray-100 text-base sm:text-lg leading-relaxed mt-4 sm:mt-6 transition-all duration-300 hover:translate-x-1">
              JGUNI empowers students with practical knowledge, innovation-driven
              learning, industry mentorship, and global collaborations. We blend
              academic excellence with real-world experience to craft the next
              generation of changemakers.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
              {["🌍 Global Exposure", "💼 100% Placement Support", "🚀 Live Projects", "👨‍🏫 Industry Mentors"].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-2.5 sm:p-3 text-sm sm:text-base transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:translate-x-1 cursor-pointer">
                  <span className="text-xl sm:text-2xl">{item.slice(0, 2)}</span>
                  <span>{item.slice(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:rotate-1 text-sm sm:text-base">
                Discover More
              </button>
              <button className="border-2 border-white/60 hover:bg-white/20 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl text-sm sm:text-base">
                Virtual Tour
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION - Different animations for each card */}
      <section className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16 fade-target">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">Why Choose <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent hover:animate-pulse">JGUNI</span></h2>
            <p className="text-gray-500 mt-3 sm:mt-4 text-base sm:text-lg">The pillars of our modern learning ecosystem</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`group bg-linear-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-6 sm:p-8 transition-all duration-500 fade-target ${feature.hoverClass} cursor-pointer hover:shadow-2xl hover:border-transparent`}
              >
                <div className={`text-4xl sm:text-5xl mb-3 sm:mb-4 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 inline-block`}>{feature.icon}</div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 transition-all duration-300 group-hover:text-blue-600">{feature.title}</h3>
                <p className="text-gray-500 text-xs sm:text-sm transition-all duration-300 group-hover:text-gray-700">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - with bounce and shine animations */}
      <section id="testimonials" className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-linear-to-br from-indigo-100 via-purple-100 to-pink-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-14 fade-target">
            <span className="text-indigo-600 font-bold tracking-wider text-sm inline-block hover:animate-bounce">Voices of success</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-2">Student <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Testimonials</span></h2>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}
              >
                {testimonials.map((t, idx) => (
                  <div key={idx} className="w-full shrink-0 px-2 sm:px-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl mx-auto max-w-2xl transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-105 hover:rotate-1">
                      <div className="flex justify-center mb-3 sm:mb-4">
                        <div className="flex gap-1 text-yellow-400 text-xl sm:text-2xl hover:animate-pulse">★★★★★</div>
                      </div>
                      <p className="text-gray-700 text-base sm:text-lg leading-relaxed italic text-center transition-all duration-300 hover:scale-105">“{t.text}”</p>
                      <div className="flex items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 pt-3 sm:pt-4">
                        <div className="relative h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 rounded-full overflow-hidden bg-linear-to-tr from-indigo-400 to-purple-500 transition-all duration-300 hover:scale-110 hover:rotate-12">
                          <Image src={t.image} alt={t.name} fill className="object-cover" />
                        </div>
                        <div className="text-center">
                          <h4 className="font-bold text-base sm:text-lg md:text-xl transition-all duration-300 hover:text-indigo-600">{t.name}</h4>
                          <p className="text-gray-500 text-xs sm:text-sm">{t.course}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevTestimonial}
              className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 sm:p-3 shadow-lg transition-all duration-300 hover:scale-110 hover:-translate-x-1"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 sm:p-3 shadow-lg transition-all duration-300 hover:scale-110 hover:translate-x-1"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="flex justify-center gap-1.5 sm:gap-2 mt-6 sm:mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setTestimonialIndex(idx);
                    resetTestimonialTimer();
                  }}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 hover:scale-150 ${
                    idx === testimonialIndex ? "w-6 sm:w-8 bg-indigo-600" : "w-1.5 sm:w-2 bg-gray-400 hover:bg-indigo-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION - with shake and glow */}
      <section id="cta" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format"
            alt="cta background"
            fill
            className="object-cover brightness-50 transition-all duration-700 hover:brightness-75"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-5 transition-all duration-300 hover:scale-105 hover:animate-pulse">Start Your Journey Today</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-100 mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto transition-all duration-300 hover:scale-105">
            Join thousands of students building successful careers with industry-leading programs.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
            <button className="bg-white text-blue-700 hover:bg-gray-100 px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full font-extrabold text-base sm:text-lg shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:rotate-1">
              Apply Now
            </button>
            <button className="border-2 border-white/80 text-white hover:bg-white/20 px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full font-semibold backdrop-blur-sm text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Request Info
            </button>
          </div>
          <p className="text-xs sm:text-sm text-blue-100 mt-6 sm:mt-8 hover:animate-pulse">Limited seats for 2026 batch • Early offer available</p>
        </div>
      </section>

      {/* FOOTER - with slide and fade animations */}
      <footer id="contact" className="bg-gray-950 text-white pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-10 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 pb-10 sm:pb-12 md:pb-16 border-b border-gray-800">
            <div className="fade-target group">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-7 w-7 sm:h-8 sm:w-8 bg-blue-600 rounded-lg flex items-center justify-center text-sm sm:text-base transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">J</div>
                <h2 className="text-2xl sm:text-3xl font-extrabold transition-all duration-300 group-hover:translate-x-1">JGUNI</h2>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base transition-all duration-300 group-hover:text-gray-300">
                Modern university focused on innovation, creativity, and practical learning since 2010.
              </p>
              <div className="flex gap-3 sm:gap-4 mt-5 sm:mt-6">
                {["🐦", "📘", "📷"].map((icon, idx) => (
                  <div key={idx} className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-all duration-300 cursor-pointer text-sm hover:scale-110 hover:rotate-12">
                    {icon}
                  </div>
                ))}
              </div>
            </div>
            <div className="fade-target">
              <h3 className="font-bold text-lg sm:text-xl mb-4 sm:mb-5 transition-all duration-300 hover:translate-x-1">Quick Links</h3>
              <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
                <li><button onClick={() => scrollToSection("home")} className="hover:text-white transition-all duration-300 hover:translate-x-2 inline-block">Home</button></li>
                <li><button onClick={() => scrollToSection("programs")} className="hover:text-white transition-all duration-300 hover:translate-x-2 inline-block">Programs</button></li>
                <li><button onClick={() => scrollToSection("about")} className="hover:text-white transition-all duration-300 hover:translate-x-2 inline-block">About Us</button></li>
                <li><button onClick={() => scrollToSection("testimonials")} className="hover:text-white transition-all duration-300 hover:translate-x-2 inline-block">Testimonials</button></li>
              </ul>
            </div>
            <div className="fade-target">
              <h3 className="font-bold text-lg sm:text-xl mb-4 sm:mb-5 transition-all duration-300 hover:translate-x-1">Programs</h3>
              <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
                {["Engineering", "Artificial Intelligence", "Management", "Design & Innovation"].map((item, idx) => (
                  <li key={idx} className="transition-all duration-300 hover:translate-x-2 hover:text-gray-300 cursor-pointer">{item}</li>
                ))}
              </ul>
            </div>
            <div className="fade-target">
              <h3 className="font-bold text-lg sm:text-xl mb-4 sm:mb-5 transition-all duration-300 hover:translate-x-1">Contact & Career</h3>
              <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
                <li className="transition-all duration-300 hover:translate-x-1">📍 Ahmedabad, India</li>
                <li className="transition-all duration-300 hover:translate-x-1">📧 contact@jguni.edu</li>
                <li className="transition-all duration-300 hover:translate-x-1">📞 +91 98765 43210</li>
                <li><a href="/careers" className="hover:text-blue-400 transition-all duration-300 hover:translate-x-1 inline-block">✨ Careers at JGUNI</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-6 sm:pt-8 text-gray-500 text-xs sm:text-sm gap-3 sm:gap-0">
            <p className="transition-all duration-300 hover:text-gray-400">© 2026 JGUNI. All rights reserved. Designed for future leaders.</p>
            <div className="flex gap-4 sm:gap-6">
              <button className="hover:text-white transition-all duration-300 hover:scale-105">Privacy Policy</button>
              <button className="hover:text-white transition-all duration-300 hover:scale-105">Terms of Use</button>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .animate-fade-up {
          animation: fadeUp 0.8s ease forwards;
        }
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fade-target {
          opacity: 0;
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .hover\\:animate-spin-slow:hover {
          animation: spin-slow 0.5s ease-in-out;
        }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }
        .hover\\:animate-wiggle:hover {
          animation: wiggle 0.3s ease-in-out;
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .hover\\:animate-shake:hover {
          animation: shake 0.3s ease-in-out;
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out forwards;
        }
      `}</style>
    </main>
  );
}