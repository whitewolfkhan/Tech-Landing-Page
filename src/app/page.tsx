'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, text: "Hello! Welcome to Cenith. How can I help you today?", sender: "bot", timestamp: new Date() }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'services', 'process', 'team', 'about', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }

      // Handle service cards animation
      const serviceCards = document.querySelectorAll('.service-card');
      serviceCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
          setTimeout(() => {
            card.classList.add('animate-service-card');
          }, index * 150); // Staggered animation
        }
      });

      // Handle process steps animation
      const processSteps = document.querySelectorAll('.process-step');
      processSteps.forEach((step, index) => {
        const rect = step.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
          setTimeout(() => {
            step.classList.add('animate-process-step');
          }, index * 200); // Staggered animation for process steps
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert('Thank you for your message! We\'ll get back to you soon.');
    setEmail('');
    setMessage('');
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: chatMessages.length + 1,
      text: inputMessage,
      sender: "user",
      timestamp: new Date()
    };
    
    setChatMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        "I'd be happy to help you with that! Could you provide more details?",
        "That's a great question! Let me connect you with our team.",
        "I understand your concern. Our experts can assist you with this.",
        "Thank you for your interest! I'll make sure someone gets back to you soon.",
        "I'm here to help! Could you tell me more about your project needs?",
        "Great! I can definitely help with that. What's your timeline?",
        "I appreciate you reaching out. Let me get more information for you."
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const botMessage = {
        id: chatMessages.length + 2,
        text: randomResponse,
        sender: "bot",
        timestamp: new Date()
      };
      
      setChatMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies',
      icon: '🌐',
      features: ['React & Next.js', 'Full-stack Development', 'Responsive Design']
    },
    {
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications',
      icon: '📱',
      features: ['iOS & Android', 'React Native', 'Flutter']
    },
    {
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment',
      icon: '☁️',
      features: ['AWS & Azure', 'DevOps', 'Microservices']
    },
    {
      title: 'AI Integration',
      description: 'Cutting-edge AI solutions for your business',
      icon: '🤖',
      features: ['Machine Learning', 'NLP', 'Computer Vision']
    }
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Modern e-commerce solution with real-time inventory',
      image: '/api/placeholder/400/300',
      tags: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'Healthcare Management',
      description: 'Comprehensive healthcare management system',
      image: '/api/placeholder/400/300',
      tags: ['Next.js', 'PostgreSQL', 'AI']
    },
    {
      title: 'Financial Dashboard',
      description: 'Real-time financial analytics dashboard',
      image: '/api/placeholder/400/300',
      tags: ['Vue.js', 'Python', 'D3.js']
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechCorp',
      content: 'Exceptional service and innovative solutions. Their team delivered beyond our expectations.',
      avatar: '/api/placeholder/50/50'
    },
    {
      name: 'Michael Chen',
      role: 'CTO, StartupXYZ',
      content: 'Professional, reliable, and technically brilliant. Highly recommended for any software project.',
      avatar: '/api/placeholder/50/50'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Manager, InnovateCo',
      content: 'Their attention to detail and commitment to quality is unmatched. A true partner in development.',
      avatar: '/api/placeholder/50/50'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                <img 
                  src="/cenith-logo.png" 
                  alt="Cenith Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Cenith
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'process', 'team', 'about', 'portfolio', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    scrollToSection(item);
                    setIsMenuOpen(false);
                  }}
                  className={`transition-all duration-300 hover:text-blue-400 capitalize ${
                    activeSection === item ? 'text-blue-400 font-semibold' : 'text-gray-300'
                  }`}
                >
                  {item === 'process' ? 'Our Process' : item}
                </button>
              ))}
            </div>
            
            {/* Hamburger Menu Button */}
            <button
              className="md:hidden text-white focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 relative">
                <span className={`absolute w-full h-0.5 bg-white transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 top-3' : 'top-1'
                }`}></span>
                <span className={`absolute w-full h-0.5 bg-white transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : 'top-3'
                }`}></span>
                <span className={`absolute w-full h-0.5 bg-white transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 top-3' : 'top-5'
                }`}></span>
              </div>
            </button>
            
            {/* Desktop CTA Button */}
            <Button className="hidden md:flex bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
              Get Started
            </Button>
          </div>
          
          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-96 mt-4' : 'max-h-0'
          }`}>
            <div className="bg-black/80 backdrop-blur-lg border border-white/10 rounded-lg p-4 space-y-3">
              {['home', 'services', 'process', 'team', 'about', 'portfolio', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    scrollToSection(item);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 capitalize ${
                    activeSection === item ? 'text-blue-400 font-semibold bg-white/5' : 'text-gray-300'
                  }`}
                >
                  {item === 'process' ? 'Our Process' : item}
                </button>
              ))}
              <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 mt-4">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/hero-bg.jpg" 
            alt="Tech Office Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
            Transform Your Digital Vision
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
            We build cutting-edge software solutions that drive innovation and accelerate your business growth in the digital age.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
              onClick={() => scrollToSection('contact')}
            >
              Start Your Project
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/20 hover:bg-white/10 transition-all duration-300 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
              onClick={() => scrollToSection('services')}
            >
              Our Services
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <Card 
                key={index}
                className="bg-black/40 backdrop-blur-lg border-white/10 hover:border-blue-400/50 transition-all duration-700 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 group opacity-0 translate-y-20 service-card relative overflow-hidden"
                data-index={index}
              >
                {/* Subtle background glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <CardHeader className="text-center relative z-10">
                  <div className="text-4xl sm:text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-500 filter drop-shadow-lg group-hover:drop-shadow-xl">
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg sm:text-xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-300 transform group-hover:scale-105">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400 group-hover:text-gray-200 transition-colors duration-300 text-sm">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <ul className="space-y-2 sm:space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-xs sm:text-sm text-gray-300 group-hover:text-white transition-colors duration-300 transform group-hover:translate-x-1">
                        <span className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mr-3 animate-pulse flex-shrink-0"></span>
                        <span className="group-hover:font-medium transition-all duration-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/10">
                    <div className="w-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 h-1 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full w-0 group-hover:w-full transition-all duration-700"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-16 sm:py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Our Process
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              A structured approach to deliver exceptional results
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            {/* Process Timeline */}
            <div className="relative">
              {/* Timeline removed for cleaner layout */}
              
              {/* Process Steps - Responsive layout */}
              <div className="space-y-6 sm:space-y-8 md:space-y-12 lg:space-y-16">
                {[
                  {
                    step: 1,
                    title: "Discovery",
                    description: "Understanding your business goals, target audience, and project requirements",
                    icon: "🔍",
                    color: "from-blue-400 to-blue-600",
                    details: ["Business Analysis", "Market Research", "Requirement Gathering", "Strategy Planning"]
                  },
                  {
                    step: 2,
                    title: "Design",
                    description: "Creating intuitive user interfaces and exceptional user experiences",
                    icon: "🎨",
                    color: "from-purple-400 to-purple-600",
                    details: ["Wireframing", "UI/UX Design", "Prototyping", "Design Systems"]
                  },
                  {
                    step: 3,
                    title: "Development",
                    description: "Building robust, scalable, and high-performance solutions",
                    icon: "💻",
                    color: "from-indigo-400 to-indigo-600",
                    details: ["Frontend Development", "Backend Development", "Database Design", "API Integration"]
                  },
                  {
                    step: 4,
                    title: "Testing",
                    description: "Ensuring quality, security, and performance excellence",
                    icon: "🧪",
                    color: "from-green-400 to-green-600",
                    details: ["Quality Assurance", "Security Testing", "Performance Testing", "User Testing"]
                  },
                  {
                    step: 5,
                    title: "Launch",
                    description: "Deploying your solution and making it live for your users",
                    icon: "🚀",
                    color: "from-orange-400 to-orange-600",
                    details: ["Deployment", "Go-Live Strategy", "User Training", "Documentation"]
                  },
                  {
                    step: 6,
                    title: "Support",
                    description: "Ongoing maintenance and continuous improvement",
                    icon: "🛠️",
                    color: "from-pink-400 to-pink-600",
                    details: ["24/7 Support", "Maintenance", "Updates", "Performance Monitoring"]
                  }
                ].map((process, index) => (
                  <div 
                    key={process.step}
                    className={`relative flex items-center process-step opacity-0 translate-y-10 ${
                      // Desktop: alternating layout
                      'lg:flex-row ' + (index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse') +
                      // Mobile & Tablet: always left-aligned
                      ' flex-col md:flex-row ' + (index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse')
                    }`}
                    data-step={index}
                  >
                    {/* Step Number Circle */}
                    <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br bg-black/40 backdrop-blur-lg border-2 border-white/20 rounded-full flex items-center justify-center z-10 mx-4 sm:mx-6 md:mx-8 relative">
                      <span className="text-xl sm:text-2xl md:text-3xl">{process.icon}</span>
                      {/* Glow effect */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${process.color} rounded-full opacity-30 blur-md animate-pulse`}></div>
                      {/* Number badge */}
                      <div className={`absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-r ${process.color} rounded-full flex items-center justify-center text-white text-xs sm:text-sm md:text-sm font-bold border-2 border-black/20`}>
                        {process.step}
                      </div>
                    </div>
                    
                    {/* Process Card */}
                    <Card className="flex-1 bg-black/40 backdrop-blur-lg border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 group mx-4 sm:mx-6 md:mx-0">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-10 md:h-10 bg-gradient-to-r ${process.color} rounded-full flex items-center justify-center text-white font-bold mb-2 md:mb-0 md:mr-4`}>
                            {process.step}
                          </div>
                          <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-300">
                            {process.title}
                          </h3>
                        </div>
                        <p className="text-gray-300 text-sm sm:text-base mb-4">
                          {process.description}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {process.details.map((detail, detailIndex) => (
                            <div key={detailIndex} className="flex items-center text-xs sm:text-sm text-gray-400 group-hover:text-gray-200 transition-colors duration-300">
                              <span className={`w-1.5 h-1.5 bg-gradient-to-r ${process.color} rounded-full mr-2 flex-shrink-0`}></span>
                              <span className="truncate">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Process Summary */}
            <div className="mt-16 text-center">
              <Card className="bg-black/40 backdrop-blur-lg border-white/10 max-w-2xl mx-auto">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-white mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    Why Our Process Works
                  </h3>
                  <p className="text-gray-300 mb-6">
                    Our structured approach ensures transparency, quality, and timely delivery. Each phase builds upon the previous one, creating a solid foundation for your project's success.
                  </p>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4">
                      <div className="text-3xl font-bold text-blue-400 mb-2">100%</div>
                      <div className="text-sm text-gray-400">Project Success Rate</div>
                    </div>
                    <div className="p-4">
                      <div className="text-3xl font-bold text-purple-400 mb-2">30%</div>
                      <div className="text-sm text-gray-400">Faster Delivery</div>
                    </div>
                    <div className="p-4">
                      <div className="text-3xl font-bold text-green-400 mb-2">24/7</div>
                      <div className="text-sm text-gray-400">Support Available</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The talented individuals behind our innovative solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-black/40 backdrop-blur-lg border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 group">
              <CardContent className="p-6 text-center">
                <div className="relative mb-6">
                  <img 
                    src="/team-member-1.jpg" 
                    alt="Alex Thompson" 
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-400/30 group-hover:border-blue-400 transition-colors duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    AT
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                  Alex Thompson
                </h3>
                <p className="text-blue-400 mb-4">Lead Developer</p>
                <p className="text-gray-300 text-sm mb-4">
                  Full-stack developer with 8+ years of experience in building scalable web applications and leading development teams.
                </p>
                <div className="flex justify-center space-x-3">
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-blue-400/20 transition-all duration-300 transform hover:scale-110"
                    title="Facebook"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-pink-400/20 transition-all duration-300 transform hover:scale-110"
                    title="Instagram"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-blue-600/20 transition-all duration-300 transform hover:scale-110"
                    title="LinkedIn"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-gray-400/20 transition-all duration-300 transform hover:scale-110"
                    title="X (Twitter)"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 backdrop-blur-lg border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 group">
              <CardContent className="p-6 text-center">
                <div className="relative mb-6">
                  <img 
                    src="/team-member-2.jpg" 
                    alt="Sarah Chen" 
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-purple-400/30 group-hover:border-purple-400 transition-colors duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    SC
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                  Sarah Chen
                </h3>
                <p className="text-purple-400 mb-4">UI/UX Designer</p>
                <p className="text-gray-300 text-sm mb-4">
                  Creative designer specializing in user experience and interface design, passionate about creating intuitive digital experiences.
                </p>
                <div className="flex justify-center space-x-3">
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-blue-400/20 transition-all duration-300 transform hover:scale-110"
                    title="Facebook"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-pink-400/20 transition-all duration-300 transform hover:scale-110"
                    title="Instagram"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-blue-600/20 transition-all duration-300 transform hover:scale-110"
                    title="LinkedIn"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-gray-400/20 transition-all duration-300 transform hover:scale-110"
                    title="X (Twitter)"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 backdrop-blur-lg border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 group">
              <CardContent className="p-6 text-center">
                <div className="relative mb-6">
                  <img 
                    src="/team-member-3.jpg" 
                    alt="Michael Rodriguez" 
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-green-400/30 group-hover:border-green-400 transition-colors duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    MR
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                  Michael Rodriguez
                </h3>
                <p className="text-green-400 mb-4">Project Manager</p>
                <p className="text-gray-300 text-sm mb-4">
                  Experienced project manager with a track record of delivering complex software projects on time and within budget.
                </p>
                <div className="flex justify-center space-x-3">
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-blue-400/20 transition-all duration-300 transform hover:scale-110"
                    title="Facebook"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-pink-400/20 transition-all duration-300 transform hover:scale-110"
                    title="Instagram"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-blue-600/20 transition-all duration-300 transform hover:scale-110"
                    title="LinkedIn"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-gray-400/20 transition-all duration-300 transform hover:scale-110"
                    title="X (Twitter)"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                About Cenith
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                We are a team of passionate developers, designers, and innovators dedicated to creating exceptional digital experiences. With years of expertise in cutting-edge technologies, we transform ideas into powerful software solutions.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Our mission is to empower businesses through technology, driving growth and innovation in every project we undertake.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-black/40 backdrop-blur-lg border border-white/10 rounded-lg">
                  <div className="text-3xl font-bold text-blue-400 mb-2">150+</div>
                  <div className="text-gray-400">Projects Completed</div>
                </div>
                <div className="text-center p-6 bg-black/40 backdrop-blur-lg border border-white/10 rounded-lg">
                  <div className="text-3xl font-bold text-purple-400 mb-2">50+</div>
                  <div className="text-gray-400">Happy Clients</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-3xl opacity-20"></div>
              <div className="relative bg-black/40 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                        {['🚀', '⚡', '🎯', '💡'][i]}
                      </div>
                      <div className="font-semibold text-white mb-2">
                        {['Innovation', 'Speed', 'Precision', 'Creativity'][i]}
                      </div>
                      <div className="text-sm text-gray-400">
                        {['Cutting-edge solutions', 'Rapid development', 'Attention to detail', 'Unique approaches'][i]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Our Portfolio
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore our latest projects and success stories
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="bg-black/40 backdrop-blur-lg border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <div className="w-full h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                    <div className="text-6xl opacity-50">
                      {['🛒', '🏥', '📊'][index]}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="bg-white/10 text-gray-300 hover:bg-blue-400/20 transition-colors duration-300">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="bg-black/40 backdrop-blur-lg border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-xl mr-4">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex mt-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Ready to start your project? Let's discuss how we can help you achieve your goals
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Card className="bg-black/40 backdrop-blur-lg border-white/10">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Name
                      </label>
                      <Input 
                        placeholder="Your Name"
                        className="bg-white/5 border-white/20 text-white placeholder-gray-500 focus:border-blue-400 focus:ring-blue-400/20"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email
                      </label>
                      <Input 
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-white/5 border-white/20 text-white placeholder-gray-500 focus:border-blue-400 focus:ring-blue-400/20"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Company
                    </label>
                    <Input 
                      placeholder="Your Company"
                      className="bg-white/5 border-white/20 text-white placeholder-gray-500 focus:border-blue-400 focus:ring-blue-400/20"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Message
                    </label>
                    <Textarea 
                      placeholder="Tell us about your project..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-white/5 border-white/20 text-white placeholder-gray-500 focus:border-blue-400 focus:ring-blue-400/20 min-h-[120px]"
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
                Cenith
              </div>
              <p className="text-gray-400">
                Transforming ideas into powerful digital solutions.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Web Development</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Mobile Apps</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Cloud Solutions</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">AI Integration</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">About Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Portfolio</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Careers</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-lg hover:bg-blue-400/20 transition-all duration-300 transform hover:scale-110"
                  title="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-lg hover:bg-pink-400/20 transition-all duration-300 transform hover:scale-110"
                  title="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-lg hover:bg-blue-600/20 transition-all duration-300 transform hover:scale-110"
                  title="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-lg hover:bg-gray-400/20 transition-all duration-300 transform hover:scale-110"
                  title="X (Twitter)"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <Separator className="my-8 bg-white/10" />
          
          <div className="text-center text-gray-400">
            <p>&copy; 2024 Cenith. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}