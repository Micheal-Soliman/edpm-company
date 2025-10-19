"use client"
import { motion, useScroll, useTransform } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [activeProject, setActiveProject] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 });
  const [isMounted, setIsMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Show loading toast
    const loadingToast = toast.loading('Sending your message...', {
      position: 'top-center',
      style: {
        background: '#0a1628',
        color: '#fff',
        border: '1px solid #c5a572',
        padding: '16px',
        borderRadius: '12px',
      },
    });

    // Replace this URL with your Google Apps Script Web App URL
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyM5LytWaohCHTAPPpYgu5mHV9PzSyvHzt1zSri4YIDs9E1ygTpwBbXtST81Ugcv8EZwA/exec';

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          timestamp: new Date().toISOString()
        })
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      // Show success toast
      toast.success('Thank you for your interest! We will contact you soon.', {
        duration: 5000,
        position: 'top-center',
        style: {
          background: '#0a1628',
          color: '#fff',
          border: '1px solid #c5a572',
          padding: '16px',
          borderRadius: '12px',
        },
        iconTheme: {
          primary: '#c5a572',
          secondary: '#0a1628',
        },
      });
    } catch (error) {
      console.error('Error:', error);
      
      // Dismiss loading toast
      toast.dismiss(loadingToast);
      
      // Show error toast
      toast.error('Something went wrong. Please try again or contact us directly.', {
        duration: 5000,
        position: 'top-center',
        style: {
          background: '#0a1628',
          color: '#fff',
          border: '1px solid #ff4444',
          padding: '16px',
          borderRadius: '12px',
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const projects = [
    {
      name: "Jaya East",
      shortDesc: "The new generation of harmonious modern urban development",
      fullDesc: "Project represents the new generation of harmonious modern urban development, distinguished by its strategic location in one of the most densely populated areas in Shorouk City. This facilitates easy access for residents of neighboring residential areas.",
      facilities: [
        "The first commercial, administrative, medical and entertainment building in the city",
        "Designed according to the latest modern construction systems",
        "Smart, environmentally friendly building technologies",
        "Ground floor and 3 floors",
        "Construction rate is 30%, approximately 1850 square meters",
        "The first entertainment mall located in Shorouk",
        "Plaza on an area of 4200 meters"
      ],
      location: "Just minutes away from Madinty and the New Administrative Capital, situated on Gamal Abdel Nasser Axis"
    },
    {
      name: "Jaya Business Complex",
      shortDesc: "Innovative office spaces with modern architectural designs",
      fullDesc: "In a rapidly changing world, your employees need a place that makes them feel connected. Welcome to Jaya Business Complex by Egyptian developers; innovative office spaces with modern architectural designs, Modern commercial shops and luxury clinic spaces.",
      facilities: [
        "Landscape",
        "Security System & Security Camera",
        "Meeting Room",
        "Sustainability",
        "Kids Area",
        "Food court",
        "Management & operation company",
        "Generators & Elevators & Escalators",
        "Coffee Area",
        "Central Satellite",
        "Water Feature"
      ],
      location: "1 minute from the regional ring road, Sheikh Bin Zayed axis, and high-speed train. Located on two main streets in Downtown."
    },
    {
      name: "Bloom Mall",
      shortDesc: "Unique administrative, commercial, and medical center",
      fullDesc: "Distinguished as the unique administrative, commercial, and medical center in the area, serving as a multi-purpose commercial hub that integrates administrative, commercial, and medical aspects in one place.",
      facilities: [
        "Camera control",
        "Garage",
        "Security and guarding system",
        "Operating company",
        "Gym and entertainment centers",
        "Rest places",
        "Clean energy",
        "Artificial intelligence support systems"
      ],
      location: "Just a minute from the city's main link road, 5 minutes from Central Ring Road and Ismailia Desert Road, 9 minutes from Suez Road and Madinaty"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a1628]">
      {/* Toast Notifications */}
      <Toaster />
      {/* Navigation */}
      <nav className="bg-[#0a1628]/95 backdrop-blur-md border-b border-[#c5a572]/20 fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 md:py-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center"
            >
              <img src="/logo.webp" alt="Egyptian Developers" className="h-12 md:h-16 w-auto" />
            </motion.div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'Projects', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-[#c5a572] hover:text-white font-semibold transition-colors relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#c5a572] group-hover:w-full transition-all duration-300"></span>
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#c5a572] p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t border-[#c5a572]/20"
            >
              {['Home', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-[#c5a572] hover:text-white font-semibold transition-colors"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center px-4 overflow-hidden pt-24">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto transform -translate-x-1/2 -translate-y-1/2 object-cover"
          >
            <source src="https://res.cloudinary.com/dmt7nqvc0/video/upload/v1760911539/1_jrbrxb.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Dark Overlay for better text visibility */}
        <div className="absolute inset-0 bg-[#0a1628]/70" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/60 via-transparent to-[#0a1628]/80" />

        {/* Animated Background Particles */}
        {isMounted && (
          <div className="absolute inset-0 z-10">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-[#c5a572] rounded-full"
                initial={{
                  x: Math.random() * windowSize.width,
                  y: Math.random() * windowSize.height,
                  opacity: Math.random() * 0.3
                }}
                animate={{
                  y: [null, Math.random() * windowSize.height],
                  opacity: [null, Math.random() * 0.5, 0]
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            ))}
          </div>
        )}

        <div className="max-w-7xl mx-auto relative z-10 h-full flex flex-col justify-between py-14">
          {/* Luxury Badge - Top */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
              <div className="px-4 md:px-6 py-2 border border-[#c5a572] rounded-full backdrop-blur-sm bg-[#0a1628]/30">
                <span className="text-[#c5a572] text-xs md:text-sm tracking-widest uppercase">Since 2019 • 25+ Years Experience</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4 mb-20"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(197, 165, 114, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 md:px-10 py-3 md:py-4 bg-[#c5a572] text-[#0a1628] rounded-lg text-base md:text-lg font-bold overflow-hidden w-full sm:w-auto text-center"
              >
                <span className="relative z-10">Explore Projects</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#d4b583] to-[#c5a572]"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 md:px-10 py-3 md:py-4 border-2 border-[#c5a572] text-[#c5a572] rounded-lg text-base md:text-lg font-bold hover:bg-[#c5a572]/10 transition-all duration-300 w-full sm:w-auto text-center"
              >
                Get In Touch
              </motion.a>
            </motion.div>
        </div>

        {/* Scroll Indicator - Outside main content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[#c5a572] rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-[#c5a572] rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20 px-4 bg-[#0f1f3a] relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/low-angle-view-skyscrapers-scaled.webp"
            alt="Buildings"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f1f3a]/70 via-[#0f1f3a]/80 to-[#0f1f3a]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-[#c5a572]">Who We Are</h2>
            <div className="w-16 md:w-24 h-1 bg-[#c5a572] mx-auto mb-6 md:mb-8"></div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl border border-[#c5a572]/20 p-6 md:p-8 lg:p-12"
          >
            <p className="text-base md:text-lg text-white/80 leading-relaxed mb-4 md:mb-6">
              Egyptian Developers for Real Estate Development aims to focus on development and well-being, catering to various lifestyles, and elevating them while adhering to the highest standards of quality and efficiency for its investment projects.
            </p>
            <p className="text-base md:text-lg text-white/80 leading-relaxed mb-4 md:mb-6">
              The company has strategically chosen the most distinguished locations to establish many of its commercial complexes in promising areas and popular neighborhoods across the country, including the New Administrative Capital, Al-Shorouk, and Sheikh Zayed City.
            </p>
            <p className="text-base md:text-lg text-white/80 leading-relaxed">
              Placing clients at the forefront, Egyptian Developers emphasizes ensuring the highest levels of service, providing invaluable investment insights, in addition to exceptional post-sale services through professional advice from a qualified team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 md:py-24 lg:py-32 px-4 bg-gradient-to-b from-[#0a1628] to-[#0f1f3a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16 lg:mb-20"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100px" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-1 bg-[#c5a572] mx-auto mb-4 md:mb-6"
            />
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-[#c5a572]">Our Projects</h2>
            <p className="text-white/60 text-base md:text-xl max-w-2xl mx-auto px-4">Discover our portfolio of exceptional developments across Egypt</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ y: -10 }}
                onClick={() => setActiveProject(index)}
                className="relative bg-white/5 backdrop-blur-sm border border-[#c5a572]/20 rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#c5a572]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative p-6 md:p-8">
                  <div className="mb-6">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-[#c5a572]/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl md:text-3xl text-[#c5a572]">{index + 1}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-[#c5a572] mb-3 group-hover:text-[#d4b583] transition-colors">{project.name}</h3>
                    <p className="text-sm md:text-base text-white/70 leading-relaxed">{project.shortDesc}</p>
                  </div>
                  
                  <motion.div
                    className="flex items-center text-[#c5a572] font-semibold"
                    whileHover={{ x: 10 }}
                  >
                    <span>Learn More</span>
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Project Details */}
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/5 backdrop-blur-sm border border-[#c5a572]/20 rounded-2xl p-6 md:p-8 lg:p-12"
          >
            {/* Project Image */}
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative h-64 md:h-96 rounded-xl overflow-hidden"
              >
                <img
                  src={
                    activeProject === 0 ? '/jaya11.webp' :
                    activeProject === 1 ? '/jaya-bussiness-complex.webp' :
                    '/bloom1.webp'
                  }
                  alt={projects[activeProject].name}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#c5a572] mb-4 md:mb-6">{projects[activeProject].name}</h3>
                <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6 md:mb-8">{projects[activeProject].fullDesc}</p>
                
                <div>
                  <h4 className="text-xl md:text-2xl font-bold text-[#c5a572] mb-3 md:mb-4 flex items-center">
                    <span className="w-2 h-2 bg-[#c5a572] rounded-full mr-3"></span>
                    Location
                  </h4>
                  <p className="text-sm md:text-base text-white/70 leading-relaxed pl-5">{projects[activeProject].location}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xl md:text-2xl font-bold text-[#c5a572] mb-4 md:mb-6 flex items-center">
                  <span className="w-2 h-2 bg-[#c5a572] rounded-full mr-3"></span>
                  Facilities
                </h4>
                <div className="space-y-3">
                  {projects[activeProject].facilities.map((facility, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-start group"
                    >
                      <svg className="w-5 h-5 text-[#c5a572] mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-white/70 group-hover:text-white transition-colors">{facility}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chairman Message */}
      <section className="py-16 md:py-24 lg:py-32 px-4 bg-[#0f1f3a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#c5a572] rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#c5a572] rounded-full filter blur-3xl" />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100px" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-1 bg-[#c5a572] mx-auto mb-6"
            />
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-[#c5a572]">Chairman's Message</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border border-[#c5a572]/20 rounded-2xl p-6 md:p-8 lg:p-12"
          >
            <div className="relative">
              <svg className="absolute top-0 left-0 w-12 h-12 md:w-16 md:h-16 text-[#c5a572]/20 -mt-4 -ml-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              
              <div className="relative z-10">
                <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed mb-4 md:mb-6 italic">
                  Egyptian Developers Company is in a position that we want in the first place since the real estate sector in the year 2019. With more than 25 years of real estate experience, despite the rapid development that the world is going through in the presence of technology, we strive to maintain our established values.
                </p>
                <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed mb-4 md:mb-6 italic">
                  Our real estate area is distinguished by its excellent location, easy access, hand-crafted, and wonderful science. We build our relationships with customers on trust and loyalty, which contributes to strengthening this strength over the years.
                </p>
                <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 italic">
                  The work team works hard as a family, and this is what drives us to face the expected challenges of the future.
                </p>
                
                <div className="flex items-center justify-end">
                  <div className="text-right">
                    <div className="text-xl md:text-2xl font-bold text-[#c5a572] mb-1">Eng. Abdul Rahman Abu Zaid</div>
                    <div className="text-sm md:text-base text-white/60">Chairman of the Board</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 md:py-24 lg:py-32 px-4 bg-gradient-to-b from-[#0a1628] to-[#0f1f3a]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100px" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-1 bg-[#c5a572] mx-auto mb-6"
            />
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-[#c5a572]">Our Achievements</h2>
            <p className="text-white/60 text-base md:text-xl max-w-2xl mx-auto px-4">Numbers that speak for our excellence</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { label: 'Customer Satisfaction', value: '100%' },
              { label: 'Number of Projects', value: '300+' },
              { label: 'Number of Units', value: '1,000+' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative bg-white/5 backdrop-blur-sm border border-[#c5a572]/20 rounded-2xl p-8 md:p-10 lg:p-12 text-center group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#c5a572]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    className="text-5xl md:text-6xl lg:text-7xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-[#c5a572] to-[#d4b583] bg-clip-text text-transparent"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-lg md:text-xl text-white/80">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-20 px-4 bg-[#0a1628]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-[#c5a572]">Get In Touch</h2>
            <div className="w-16 md:w-24 h-1 bg-[#c5a572] mx-auto mb-6 md:mb-8"></div>
            <p className="text-white/70 text-base md:text-lg">Ready to invest in your future? Contact us today.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border border-[#c5a572]/20 rounded-2xl p-6 md:p-8 lg:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 md:py-3 bg-white/10 border border-[#c5a572]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#c5a572] focus:border-transparent text-sm md:text-base"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2 md:py-3 bg-white/10 border border-[#c5a572]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#c5a572] focus:border-transparent text-sm md:text-base"
                  required
                />
              </div>
              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 bg-white/10 border border-[#c5a572]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#c5a572] focus:border-transparent"
                required
              />
              <textarea
                placeholder="Message"
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 bg-white/10 border border-[#c5a572]/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-[#c5a572] focus:border-transparent"
                required
              ></textarea>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#c5a572] text-[#0a1628] py-3 md:py-4 rounded-lg font-bold text-base md:text-lg hover:bg-[#d4b583] transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050b14] border-t border-[#c5a572]/20 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-[#c5a572]">Quick Links</h3>
              <ul className="space-y-2">
                {['Home', 'Projects', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-white/70 hover:text-[#c5a572] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-[#c5a572]">Office</h3>
              <p className="text-white/70">4 Delta Towers, Al Nasr Road</p>
              <p className="text-white/70">Nasr City, Cairo</p>
              <p className="text-white/70 mt-2">15734</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-[#c5a572]">Contact</h3>
              <p className="text-white/70">info@edpm.com.eg</p>
              <p className="text-white/70 mt-2">+20 123 456 7890</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-[#c5a572]/20 text-center">
            <p className="text-white/60">© 2025 Egyptian Developers. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
