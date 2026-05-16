"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [facultyIndex, setFacultyIndex] = useState(0);
  const [alumniIndex, setAlumniIndex] = useState(0);
  const carouselInterval = useRef(null);
  const testimonialInterval = useRef(null);
  const facultyInterval = useRef(null);
  const alumniInterval = useRef(null);

  // Carousel images data
  const carouselImages = [
    {
      src: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2070&auto=format&fit=crop",
      alt: "Campus Life",
      caption: "State-of-the-art Campus",
    },
    {
      src: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop",
      alt: "Library",
      caption: "24/7 Digital Library",
    },
    {
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2070&auto=format&fit=crop",
      alt: "Students",
      caption: "Diverse Student Community",
    },
    {
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK5lu0fMJUBZN8Zv8aqmxDp3we3zYKp5delQ&s",
      alt: "Graduation",
      caption: "Global Graduation Ceremony",
    },
    {
      src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=2070&auto=format&fit=crop",
      alt: "Tech Lab",
      caption: "AI & Robotics Labs",
    },
    {
      src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop",
      alt: "Sports",
      caption: "World-class Sports Facilities",
    },
  ];

  // Alumni Testimonials data
  const alumniTestimonials = [
    {
      name: "Sumit Khurana",
      position: "General Manager, Ahmedabad Mirror & NavGujarat Samay",
      degree: "B.Com",
      text: "My education at JG has been instrumental in shaping my career, and I am proud to acknowledge that. The comprehensive academic program and exceptional faculty provided me with a solid grounding in my chosen field of study. As the General Manager, I use the skills and knowledge that I acquired at JG on a daily basis. I am deeply appreciative of the invaluable support and guidance that my professors and peers offered me, which have contributed to my success as a media professional.",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      name: "Jigardan Gadhvi",
      position: "Celebrity Singer",
      degree: "Performing Arts",
      text: "As a celebrity singer today, I owe a great deal to JG for shaping me into the person I am. It fills me with pride to say that I am an alumnus of JG. The faculty members were more than just teachers; they served as mentors who supported and guided us at every step of our academic journey. At JG, we were given a nurturing environment where we could explore our passions and interests freely. This experience instilled in me the virtues of discipline and hard work, which have proved to be invaluable in my career. Even today, the values and principles that I imbibed at JG continue to serve as a guiding light for me.",
      image: "https://randomuser.me/api/portraits/men/33.jpg",
    },
    {
      name: "Dr. Priya Sharma",
      position: "Tech Lead at Google",
      degree: "Computer Science",
      text: "I am honored to share my experience as an alumnus of JG. My time at JG was one of my most fulfilling and life-changing experiences. They offer an exceptional academic curriculum that emphasizes both theoretical and practical learning. The faculty members are highly experienced and knowledgeable in their fields, always pushing us to achieve more.",
      image: "https://randomuser.me/api/portraits/women/55.jpg",
    },
  ];

  // Partners data
  const partners = [
    { name: "dev", icon: "💻", color: "from-blue-500 to-cyan-500" },
    { name: "aventure", icon: "🚀", color: "from-purple-500 to-pink-500" },
    { name: "samy", icon: "🤝", color: "from-green-500 to-emerald-500" },
    { name: "asian-african", icon: "🌍", color: "from-orange-500 to-red-500" },
    { name: "virtual-height", icon: "📊", color: "from-indigo-500 to-blue-500" },
    { name: "Coding Pro", icon: "👨‍💻", color: "from-yellow-500 to-orange-500" },
    { name: "IBM", icon: "🔵", color: "from-blue-600 to-blue-800" },
    { name: "isro", icon: "🛰️", color: "from-red-600 to-orange-600" },
    { name: "sac", icon: "🏢", color: "from-teal-500 to-cyan-500" },
    { name: "yudiz", icon: "🎮", color: "from-fuchsia-500 to-purple-500" },
  ];

  // Campus features
  const campusFeatures = [
    { name: "Wi-Fi Enabled Campus", icon: "📡", desc: "High-speed internet connectivity across campus" },
    { name: "IIoT Lab", icon: "🏭", desc: "Industrial Internet of Things research lab" },
    { name: "R&D + Incubation", icon: "🔬", desc: "Startup incubation and research facilities" },
    { name: "Tech-enabled Library", icon: "📚", desc: "Digital library with global resources" },
    { name: "Smart Classrooms", icon: "📱", desc: "Technology-integrated learning spaces" },
    { name: "Sports Complex", icon: "⚽", desc: "World-class indoor and outdoor sports" },
    { name: "Hostel Facilities", icon: "🏠", desc: "Comfortable accommodation for students" },
    { name: "Cafeteria", icon: "🍽️", desc: "Multi-cuisine food court" },
    { name: "Auditorium", icon: "🎭", desc: "State-of-the-art event spaces" },
    { name: "Medical Center", icon: "🏥", desc: "24/7 healthcare facilities" },
    { name: "Transportation", icon: "🚌", desc: "Campus bus service" },
    { name: "Banking Facility", icon: "🏦", desc: "In-campus banking services" },
  ];

  // Salient features
  const salientFeatures = [
    { icon: "📜", title: "NEP 2020 & UGC Compliant", desc: "Programmes designed as per National Education Policy" },
    { icon: "👨‍🏫", title: "Expert Faculty", desc: "Faculty Members with Industry Experience and Academic Expertise" },
    { icon: "🌐", title: "Global Collaboration", desc: "Collaboration with Foreign Universities for Curriculum, Delivery, and Student Exchange" },
    { icon: "💼", title: "Hands-on Experience", desc: "Hands-on Experience using Industry Use-Cases and Emerging Tech" },
    { icon: "💰", title: "On-Job Training", desc: "Full Pay On-The-Job Training Opportunities" },
    { icon: "🔄", title: "Cross-Cultural Internships", desc: "Cross-Cultural and Cross-Sectoral Internships" },
    { icon: "📊", title: "Capstone Projects", desc: "Course-Embedded Capstone Projects" },
    { icon: "⏰", title: "24/7 Accessibility", desc: "24*7 Accessibility of Facilities to Students and Faculty Members" },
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
  }, []);

  // Auto-scroll faculty
  useEffect(() => {
    facultyInterval.current = setInterval(() => {
      setFacultyIndex((prev) => (prev + 1) % facultyMembers.length);
    }, 4000);
    return () => clearInterval(facultyInterval.current);
  }, []);

  // Auto-scroll alumni
  useEffect(() => {
    alumniInterval.current = setInterval(() => {
      setAlumniIndex((prev) => (prev + 1) % alumniTestimonials.length);
    }, 6000);
    return () => clearInterval(alumniInterval.current);
  }, []);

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

  const nextFaculty = () => {
    setFacultyIndex((prev) => (prev + 1) % facultyMembers.length);
    resetFacultyTimer();
  };

  const prevFaculty = () => {
    setFacultyIndex((prev) => (prev - 1 + facultyMembers.length) % facultyMembers.length);
    resetFacultyTimer();
  };

  const resetFacultyTimer = () => {
    clearInterval(facultyInterval.current);
    facultyInterval.current = setInterval(() => {
      setFacultyIndex((prev) => (prev + 1) % facultyMembers.length);
    }, 4000);
  };

  const nextAlumni = () => {
    setAlumniIndex((prev) => (prev + 1) % alumniTestimonials.length);
    resetAlumniTimer();
  };

  const prevAlumni = () => {
    setAlumniIndex((prev) => (prev - 1 + alumniTestimonials.length) % alumniTestimonials.length);
    resetAlumniTimer();
  };

  const resetAlumniTimer = () => {
    clearInterval(alumniInterval.current);
    alumniInterval.current = setInterval(() => {
      setAlumniIndex((prev) => (prev + 1) % alumniTestimonials.length);
    }, 6000);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
    { name: "Campus", href: "#campus", id: "campus" },
    { name: "Partners", href: "#partners", id: "partners" },
    { name: "Faculty", href: "#faculty", id: "faculty" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  const programs = [
    {
      name: "Engineering",
      icon: "⚙️",
      bgImage: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=2070&auto=format",
      duration: "4 Years",
      price: "₹4,50,000/year",
      details: "Robotics, AI, core engineering with hands-on labs and industry internships.",
    },
    {
      name: "Artificial Intelligence",
      icon: "🧠",
      bgImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format",
      duration: "4 Years",
      price: "₹5,20,000/year",
      details: "Machine learning, deep learning, computer vision, and NLP with real-world projects.",
    },
    {
      name: "Management",
      icon: "📊",
      bgImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format",
      duration: "2 Years",
      price: "₹3,80,000/year",
      details: "Leadership, finance, marketing, strategy with global case studies.",
    },
    {
      name: "Design",
      icon: "🎨",
      bgImage: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format",
      duration: "4 Years",
      price: "₹3,90,000/year",
      details: "UI/UX, product design, creative innovation with studio-based learning.",
    },
  ];

  const strengths = [
    {
      icon: "🔄",
      title: "Interdisciplinary Approach",
      desc: "Students from a wide range of backgrounds connect, ideate and solve problems with different conceptual structures and methods of understanding",
    },
    {
      icon: "🎓",
      title: "Immersive & Experiential Learning",
      desc: "Exposure to real-life projects to develop hands-on expertise",
    },
    {
      icon: "🧠",
      title: "Whole Brain Learning Pedagogy",
      desc: "Pedagogy that empowers learners to acquire future-proof technical skills and moulds them into creative thinkers",
    },
    {
      icon: "👨‍🏫",
      title: "Faculty from Academia & Industry",
      desc: "Inspiration by dynamic, brilliant scholars with vast academic knowledge and real-world experience",
    },
  ];

  const facultyMembers = [
    {
      name: "Dr. Sarah Johnson",
      position: "Head of AI Research",
      qualification: "Ph.D. - MIT",
      experience: "15+ years in Machine Learning",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      bio: "Former AI researcher at Google Brain, published 50+ research papers.",
    },
    {
      name: "Prof. Michael Chen",
      position: "Dean - Engineering",
      qualification: "Ph.D. - Stanford",
      experience: "20+ years in Academia & Industry",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: "Specializes in robotics and automation, led multiple international projects.",
    },
    {
      name: "Dr. Priya Sharma",
      position: "Head - Business School",
      qualification: "Ph.D. - Harvard",
      experience: "18+ years in Corporate Leadership",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      bio: "Former McKinsey consultant, expert in strategic management.",
    },
    {
      name: "Prof. David Williams",
      position: "Design Innovation Lead",
      qualification: "M.Des - RCA London",
      experience: "12+ years in Product Design",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
      bio: "Award-winning designer, worked with top global brands.",
    },
  ];

  const testimonials = [
    {
      name: "Riya Mehta",
      course: "AI & Machine Learning",
      text: "The curriculum and mentorship at JG University gave me hands-on experience with real-world AI models. I landed my dream job at a top tech firm!",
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
      text: "Modern labs, international collaborations, and constant support — JG University redefined my creativity and career path.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* NAVBAR - FULLY RESPONSIVE FOR ALL SCREENS */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm transition-all duration-300">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 py-3 md:py-4 flex items-center justify-between">
          {/* Logo - Always visible */}
          <div className="flex items-center gap-2 cursor-pointer group shrink-0" onClick={() => scrollToSection("home")}>
            <div className="h-8 w-8 sm:h-9 sm:w-9 bg-linear-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
              <span className="text-white font-black text-base sm:text-xl">J</span>
            </div>
            <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-extrabold tracking-tight bg-linear-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105 whitespace-nowrap">
              JG University
            </h1>
          </div>

          {/* Desktop Navigation - Hidden on tablet and mobile, visible on large screens */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-8 font-medium">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 text-sm xl:text-base whitespace-nowrap"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Apply Now Button - Hidden on tablet, visible on desktop */}
          <div className="hidden lg:block">
            <button
              onClick={() => scrollToSection("cta")}
              className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 text-white px-4 xl:px-6 py-2 xl:py-2.5 rounded-full font-semibold shadow-md hover:shadow-lg transform hover:scale-105 hover:-translate-y-0.5 text-sm xl:text-base whitespace-nowrap"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile/Tablet Menu Button - Visible on lg and below */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition z-50 relative"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800 transition-transform duration-300 hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile + Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 shadow-xl py-3 px-4 sm:px-6 flex flex-col gap-2 animate-fade-up max-h-[70vh] overflow-y-auto">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-gray-800 font-medium py-2.5 px-3 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 hover:translate-x-2 text-sm sm:text-base"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                scrollToSection("cta");
                setMobileMenuOpen(false);
              }}
              className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-full font-semibold w-full mt-2 shadow-md transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Apply Now
            </button>
          </div>
        )}
      </nav>

      {/* HERO CAROUSEL */}
      <section id="home" className="pt-14 sm:pt-16 md:pt-20 w-full relative">
        <div className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] xl:h-[80vh] w-full overflow-hidden">
          {carouselImages.map((img, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${idx === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-110"
                }`}
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover" priority={idx === 0} />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute bottom-4 sm:bottom-6 md:bottom-10 left-0 right-0 text-center text-white z-10 px-4">
                <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold drop-shadow-lg animate-pulse">{img.caption}</h2>
              </div>
            </div>
          ))}
          <button onClick={prevSlide} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full p-1.5 sm:p-2 md:p-3 transition-all duration-300 hover:scale-110 hover:-rotate-10">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={nextSlide} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full p-1.5 sm:p-2 md:p-3 transition-all duration-300 hover:scale-110 hover:rotate-10">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="absolute bottom-12 sm:bottom-16 md:bottom-20 lg:bottom-24 left-0 right-0 flex justify-center gap-1 sm:gap-1.5 md:gap-2 z-20">
            {carouselImages.map((_, idx) => (
              <button key={idx} onClick={() => { setCurrentSlide(idx); resetCarouselTimer(); }} className={`transition-all duration-300 rounded-full hover:scale-125 ${idx === currentSlide ? "w-4 sm:w-5 md:w-6 lg:w-8 h-1 sm:h-1.5 md:h-2 bg-white" : "w-1.5 sm:w-2 h-1 sm:h-1.5 md:h-2 bg-white/50 hover:bg-white/80"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* UNIVERSITY INTRODUCTION */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 bg-linear-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-5xl mx-auto text-center">
          <div className="fade-target">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-linear-to-r from-blue-800 to-indigo-800 bg-clip-text text-transparent mb-4 sm:mb-6">
              Welcome to JG University
              <span className="block text-blue-600 text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-2">The Best University in Ahmedabad</span>
            </h1>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-4xl mx-auto px-2">
              JG University is a New Age Tech-Driven University offering programmes that evolve as per future industry demand,
              thus enabling its students to get into employment or self-employment seamlessly. It is a UGC approved University
              sponsored by the ASIA Charitable Trust, which has been in the field of education since 1965, successfully managing
              17 colleges and 3 schools.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16 fade-target">
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-xl transition-all duration-500 hover:scale-105 group">
              <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/QuRupPh1kAU" title="JG University Campus Tour" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-xl transition-all duration-500 hover:scale-105 group">
              <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/P5sIw2tbjYQ" title="JG University Student Life" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section id="programs" className="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-linear-to-br from-slate-50 to-blue-50/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-16 fade-target">
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-xs sm:text-sm inline-block hover:animate-pulse">Flagship Programs</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mt-2 sm:mt-3 bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Popular Programs</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
            {programs.map((program) => (
              <div key={program.name} className="group relative rounded-xl sm:rounded-2xl overflow-hidden shadow-xl cursor-pointer fade-target hover:animate-pulse">
                <div className="relative h-48 sm:h-52 md:h-56 lg:h-60 xl:h-64 w-full overflow-hidden">
                  <Image src={program.bgImage} alt={program.name} fill className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <div className="text-4xl sm:text-5xl md:text-6xl mb-1 sm:mb-2 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125">{program.icon}</div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center px-2">{program.name}</h3>
                  </div>
                  <div className="absolute inset-0 bg-linear-to-br from-indigo-900/95 via-purple-900/90 to-pink-900/95 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-3 sm:p-4 md:p-6 transform group-hover:scale-100 scale-0 group-hover:rotate-0 rotate-12 origin-center">
                    <div className="space-y-1 sm:space-y-2 text-white animate-slide-up">
                      <h3 className="text-base sm:text-lg md:text-xl font-bold">{program.name}</h3>
                      <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-2 text-xs">
                        <span className="bg-white/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-center">⏱️ {program.duration}</span>
                        <span className="bg-yellow-500/30 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-center">💰 {program.price}</span>
                      </div>
                      <p className="text-xs text-gray-200">{program.details}</p>
                      <button onClick={() => alert(`📚 ${program.name}\nDuration: ${program.duration}\nFees: ${program.price}`)} className="mt-1 sm:mt-2 bg-white text-indigo-700 px-2 sm:px-3 py-1 rounded-full text-xs font-semibold hover:scale-105 transition">Enroll Now →</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR STRENGTHS */}
      <section id="strengths" className="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-16 fade-target">
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-xs sm:text-sm">Our Strengths</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3">What Makes Us <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Different</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
            {strengths.map((strength, idx) => (
              <div key={idx} className="group bg-linear-to-br from-white to-gray-50 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 fade-target cursor-pointer">
                <div className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 inline-block">{strength.icon}</div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors">{strength.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{strength.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS MARQUEE */}
      <section id="partners" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-12 bg-linear-to-r from-gray-900 via-indigo-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=2029&auto=format')] bg-cover bg-fixed opacity-10"></div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 fade-target">
            <span className="text-yellow-400 font-semibold uppercase tracking-wider text-xs sm:text-sm">Our Trusted Partners</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3 text-white">Global <span className="bg-linear-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Collaborations</span></h2>
          </div>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap py-3 sm:py-4">
              {[...partners, ...partners].map((partner, idx) => (
                <div key={idx} className="inline-block mx-2 sm:mx-3 md:mx-4 group">
                  <div className={`bg-linear-to-r ${partner.color} p-3 sm:p-4 md:p-5 lg:p-6 rounded-xl sm:rounded-2xl shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-3 cursor-pointer w-20 sm:w-24 md:w-28 lg:w-36 text-center`}>
                    <div className="text-2xl sm:text-3xl md:text-4xl mb-1 sm:mb-2">{partner.icon}</div>
                    <p className="text-white font-semibold text-xs sm:text-sm capitalize truncate">{partner.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAMPUS FEATURES */}
      <section id="campus" className="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-linear-to-br from-teal-50 via-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-16 fade-target">
            <span className="text-teal-600 font-semibold uppercase tracking-[2px] sm:tracking-[3px] text-xs sm:text-sm">Explore Campus</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3 leading-tight">
              State-of-the-Art{" "}
              <span className="bg-linear-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Facilities
              </span>
            </h2>
            <p className="text-gray-500 mt-3 sm:mt-4 max-w-2xl mx-auto text-xs sm:text-sm md:text-base px-2">
              Experience world-class infrastructure designed to empower innovation, creativity, learning, and student success.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {campusFeatures.map((feature, idx) => (
              <div key={idx} className="group bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 text-center border border-white/40 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 fade-target cursor-pointer">
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-2 sm:mb-3 inline-block transition-transform duration-300 group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-gray-800 font-semibold text-xs sm:text-sm md:text-base">{feature.name}</h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed hidden sm:block">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SALIENT FEATURES */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-linear-to-br from-purple-50 via-pink-50 to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-16 fade-target">
            <span className="text-purple-600 font-semibold uppercase tracking-wider text-xs sm:text-sm">Why Choose Us</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3">JG University <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Salient Features</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {salientFeatures.map((feature, idx) => (
              <div key={idx} className="group bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 fade-target cursor-pointer border-l-4 border-purple-500">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 inline-block">{feature.icon}</div>
                <h3 className="text-sm sm:text-base md:text-lg font-bold mb-1 sm:mb-2 group-hover:text-purple-600 transition-colors">{feature.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACULTY SLIDER */}
      <section id="faculty" className="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-16 fade-target">
            <span className="text-purple-600 font-semibold uppercase tracking-wider text-xs sm:text-sm">Meet Our Mentors</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3">Distinguished <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Faculty</span></h2>
          </div>
          <div className="relative">
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${facultyIndex * 100}%)` }}>
                {facultyMembers.map((faculty, idx) => (
                  <div key={idx} className="w-full shrink-0 px-2 sm:px-4">
                    <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 shadow-2xl mx-auto max-w-3xl transition-all duration-500 hover:shadow-3xl hover:scale-105">
                      <div className="flex flex-col md:flex-row gap-4 sm:gap-5 md:gap-6 items-center md:items-start">
                        <div className="relative h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-32 lg:w-32 rounded-full overflow-hidden bg-linear-to-tr from-purple-400 to-pink-500 transition-all duration-300 hover:scale-110 hover:rotate-12 shrink-0">
                          <Image src={faculty.image} alt={faculty.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                          <h3 className="text-lg sm:text-xl md:text-2xl font-bold">{faculty.name}</h3>
                          <p className="text-purple-600 font-semibold text-sm sm:text-base mb-2">{faculty.position}</p>
                          <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center md:justify-start mb-2 sm:mb-3">
                            <span className="bg-blue-100 text-blue-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs">{faculty.qualification}</span>
                            <span className="bg-green-100 text-green-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs">{faculty.experience}</span>
                          </div>
                          <p className="text-gray-600 text-xs sm:text-sm">{faculty.bio}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={prevFaculty} className="absolute -left-3 sm:-left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 sm:p-2 md:p-3 shadow-lg transition-all duration-300 hover:scale-110 text-sm sm:text-base">❮</button>
            <button onClick={nextFaculty} className="absolute -right-3 sm:-right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 sm:p-2 md:p-3 shadow-lg transition-all duration-300 hover:scale-110 text-sm sm:text-base">❯</button>
            <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
              {facultyMembers.map((_, idx) => (
                <button key={idx} onClick={() => { setFacultyIndex(idx); resetFacultyTimer(); }} className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 ${idx === facultyIndex ? "w-4 sm:w-5 md:w-6 bg-purple-600" : "w-1 sm:w-1.5 bg-gray-400"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ALUMNI TESTIMONIALS */}
      <section id="alumni" className="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-linear-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-16 fade-target">
            <span className="text-orange-600 font-semibold uppercase tracking-wider text-xs sm:text-sm">Success Stories</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3">JG Alumni <span className="bg-linear-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Testimonials</span></h2>
          </div>
          <div className="relative">
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${alumniIndex * 100}%)` }}>
                {alumniTestimonials.map((alumni, idx) => (
                  <div key={idx} className="w-full shrink-0 px-2 sm:px-4">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 shadow-2xl mx-auto max-w-4xl transition-all duration-500 hover:shadow-3xl hover:scale-105">
                      <div className="flex flex-col md:flex-row gap-4 sm:gap-5 md:gap-6 items-start">
                        <div className="relative h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28 rounded-full overflow-hidden bg-linear-to-tr from-orange-400 to-red-500 transition-all duration-300 hover:scale-110 hover:rotate-12 shrink-0 mx-auto md:mx-0">
                          <Image src={alumni.image} alt={alumni.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                          <div className="flex gap-0.5 sm:gap-1 text-yellow-400 text-sm sm:text-base md:text-lg mb-2 sm:mb-3 justify-center md:justify-start">★★★★★</div>
                          <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed italic">“{alumni.text.substring(0, 250)}...”</p>
                          <div className="mt-3 sm:mt-4">
                            <h4 className="font-bold text-base sm:text-lg md:text-xl text-orange-700">{alumni.name}</h4>
                            <p className="text-gray-500 text-xs sm:text-sm">{alumni.position} | {alumni.degree}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={prevAlumni} className="absolute -left-3 sm:-left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 sm:p-2 md:p-3 shadow-lg transition-all duration-300 hover:scale-110 text-sm sm:text-base">❮</button>
            <button onClick={nextAlumni} className="absolute -right-3 sm:-right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 sm:p-2 md:p-3 shadow-lg transition-all duration-300 hover:scale-110 text-sm sm:text-base">❯</button>
            <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
              {alumniTestimonials.map((_, idx) => (
                <button key={idx} onClick={() => { setAlumniIndex(idx); resetAlumniTimer(); }} className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 ${idx === alumniIndex ? "w-4 sm:w-5 md:w-6 bg-orange-600" : "w-1 sm:w-1.5 bg-gray-400"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REGULAR TESTIMONIALS */}
      <section id="testimonials" className="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 bg-linear-to-br from-indigo-100 via-purple-100 to-pink-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-14 fade-target">
            <span className="text-indigo-600 font-bold tracking-wider text-xs sm:text-sm">Student Voices</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2">What Our <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Students Say</span></h2>
          </div>
          <div className="relative">
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}>
                {testimonials.map((t, idx) => (
                  <div key={idx} className="w-full shrink-0 px-2 sm:px-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 shadow-2xl mx-auto max-w-2xl transition-all duration-500 hover:scale-105">
                      <div className="flex justify-center mb-3 sm:mb-4"><div className="flex gap-0.5 sm:gap-1 text-yellow-400 text-lg sm:text-xl md:text-2xl">★★★★★</div></div>
                      <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed italic text-center">“{t.text}”</p>
                      <div className="flex items-center justify-center gap-3 sm:gap-4 mt-4 sm:mt-5 md:mt-6 pt-3 sm:pt-4">
                        <div className="relative h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 rounded-full overflow-hidden bg-linear-to-tr from-indigo-400 to-purple-500 transition-all duration-300 hover:scale-110 hover:rotate-12">
                          <Image src={t.image} alt={t.name} fill className="object-cover" />
                        </div>
                        <div><h4 className="font-bold text-base sm:text-lg md:text-xl">{t.name}</h4><p className="text-gray-500 text-xs sm:text-sm">{t.course}</p></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={prevTestimonial} className="absolute -left-3 sm:-left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 sm:p-2 md:p-3 shadow-lg transition-all duration-300 hover:scale-110 text-sm sm:text-base">❮</button>
            <button onClick={nextTestimonial} className="absolute -right-3 sm:-right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 sm:p-2 md:p-3 shadow-lg transition-all duration-300 hover:scale-110 text-sm sm:text-base">❯</button>
            <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
              {testimonials.map((_, idx) => (
                <button key={idx} onClick={() => { setTestimonialIndex(idx); resetTestimonialTimer(); }} className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 ${idx === testimonialIndex ? "w-4 sm:w-5 md:w-6 bg-indigo-600" : "w-1 sm:w-1.5 bg-gray-400"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="cta" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format" alt="cta background" fill className="object-cover brightness-50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-3 sm:mb-4 md:mb-5 transition-all duration-300 hover:scale-105 hover:animate-pulse">Start Your Journey Today</h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-100 mb-5 sm:mb-6 md:mb-8 max-w-2xl mx-auto">Join thousands of students building successful careers with industry-leading programs.</p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <button className="bg-white text-blue-700 hover:bg-gray-100 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full font-extrabold text-sm sm:text-base md:text-lg shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-1">Apply Now</button>
            <button className="border-2 border-white/80 text-white hover:bg-white/20 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full font-semibold backdrop-blur-sm text-sm sm:text-base md:text-lg transition-all duration-300 hover:scale-105">Request Info</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-gray-950 text-white pt-10 sm:pt-12 md:pt-16 lg:pt-20 pb-6 sm:pb-8 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-8 sm:pb-10 md:pb-12 border-b border-gray-800">
            <div className="fade-target group">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="h-7 w-7 sm:h-8 sm:w-8 bg-linear-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-sm sm:text-base transition-all duration-300 group-hover:rotate-12">J</div>
                <h2 className="text-xl sm:text-2xl font-extrabold">JG University</h2>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm">New Age Tech-Driven University since 1965. UGC Approved.</p>
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-5">
                {["🐦", "📘", "📷", "💼"].map((icon, idx) => (<div key={idx} className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-linear-to-r hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 cursor-pointer hover:scale-110 text-sm">{icon}</div>))}
              </div>
            </div>
            <div><h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Quick Links</h3><ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm">{["Home", "Programs", "Campus", "Faculty", "Testimonials"].map(item => (<li key={item}><button onClick={() => scrollToSection(item.toLowerCase())} className="hover:text-white hover:translate-x-1 transition-all inline-block">{item}</button></li>))}</ul></div>
            <div><h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Programs</h3><ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm"><li>Engineering (B.Tech)</li><li>Artificial Intelligence</li><li>MBA (Management)</li><li>Design (B.Des)</li></ul></div>
            <div><h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Contact</h3><ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm"><li>📍 Ahmedabad, Gujarat</li><li>📧 admissions@jguniversity.edu</li><li>📞 +91 98765 43210</li></ul></div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-5 sm:pt-6 text-gray-500 text-xs"><p>© 2026 JG University. All rights reserved. ASIA Charitable Trust Est. 1965</p><div className="flex gap-3 sm:gap-4 mt-2 md:mt-0"><button className="hover:text-white transition">Privacy</button><button className="hover:text-white transition">Terms</button></div></div>
        </div>
      </footer>

      <style jsx>{`
        .animate-fade-up { animation: fadeUp 0.8s ease forwards; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .fade-target { opacity: 0; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 25s linear infinite; }
        .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
        @keyframes slide-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </main>
  );
}