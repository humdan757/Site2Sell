/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent, ChangeEvent, Fragment } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Mail, 
  MessageSquare, 
  Phone, 
  Play, 
  Star, 
  TrendingUp, 
  Zap, 
  Globe, 
  ShieldCheck,
  Layout, 
  Video, 
  Target, 
  BarChart3, 
  Rocket,
  Send,
  X,
  Menu,
  Sparkles,
  Image as ImageIcon,
  Loader2,
  CreditCard,
  Landmark,
  Wallet,
  ChevronDown,
  Share2,
  Copy,
  Twitter,
  Upload,
  Download,
  RefreshCw,
  Trash2,
  Music,
  ShoppingBag,
  Users,
  Scissors,
  PenTool,
  Layers,
  Megaphone,
  PlayCircle,
  Code2,
  Film,
  GitBranch,
  Monitor,
  ShoppingCart,
  Store,
  BarChart,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { GoogleGenAI } from "@google/genai";

// --- Components ---

const Navbar = ({ onNavigate, currentPage }: { onNavigate: (page: string) => void, currentPage: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [activeMobileSection, setActiveMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Pricing', href: '#pricing', type: 'scroll' },
  ];

  const solutionLinks = [
    { name: 'Meta Ads (Facebook & Instagram)', href: 'meta-ads', internal: true },
    { name: 'Digital Marketing', href: 'digital-marketing', internal: true },
    { name: 'TikTok Ads', href: 'tiktok-ads', internal: true },
    { name: 'Website Development', href: 'website-development', internal: true },
    { name: 'E-commerce Solutions', href: 'ecommerce-solutions', internal: true },
    { name: 'Social Media Management', href: 'social-media-management', internal: true },
    { name: 'Video Editing & Creative Designing with Strategy', href: 'creative-strategy', internal: true },
    { name: 'Campaign Strategy & Design', href: 'campaign-strategy', internal: true },
    { name: 'Sales Boosting Strategy', href: 'sales-strategy', internal: true },
  ];

  const resourceLinks = [
    { name: 'Schedule Consultation', href: 'consultation' },
    { name: 'FAQs', href: 'faq' },
  ];

  const companyLinks = [
    { name: 'About Us', href: 'about-us' },
    { name: 'Partners & Certifications', href: 'partners-certs' },
  ];

  const handleLinkClick = (link: { name: string, href: string, type: string }) => {
    if (link.type === 'nav') {
      onNavigate(link.href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (currentPage !== 'home') {
        onNavigate('home');
        // Wait for home to render then scroll
        setTimeout(() => {
          document.getElementById(link.href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById(link.href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
    setIsResourcesOpen(false);
    setIsSolutionsOpen(false);
    setIsCompanyOpen(false);
  };

  const handleSolutionClick = (href: string) => {
    if (currentPage !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        document.getElementById(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(href)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsSolutionsOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b py-3 shadow-sm' : 'bg-transparent py-6'}`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex flex-col items-start cursor-pointer group" onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="flex items-center gap-1">
              <span className="text-3xl font-black tracking-tighter leading-none">S<span className="text-gold">2</span>S</span>
              <div className="w-px h-6 bg-gray-300 mx-1 rotate-12 group-hover:rotate-0 transition-transform duration-300" />
              <TrendingUp className="w-5 h-5 text-gold animate-pulse" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 -mt-1 ml-0.5">Site2Sell</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button 
              onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`hover:text-gold transition-colors ${currentPage === 'home' ? 'text-gold' : ''}`}
            >
              Home
            </button>

            {/* Solutions Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsSolutionsOpen(true)}
              onMouseLeave={() => setIsSolutionsOpen(false)}
            >
              <button 
                className={`flex items-center gap-1 hover:text-gold transition-colors ${currentPage === 'website-development' || (currentPage === 'home' && isSolutionsOpen) ? 'text-gold' : ''}`}
              >
                Solutions
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isSolutionsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isSolutionsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden py-2"
                  >
                    {solutionLinks.map((link) => (
                      <button
                        key={link.name}
                        onClick={() => {
                          if ('internal' in link && link.internal) {
                            onNavigate(link.href);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            setIsSolutionsOpen(false);
                          } else {
                            handleSolutionClick(link.href);
                          }
                        }}
                        className="w-full text-left px-6 py-3 hover:bg-gray-50 hover:text-gold transition-colors text-sm"
                      >
                        {link.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Company Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsCompanyOpen(true)}
              onMouseLeave={() => setIsCompanyOpen(false)}
            >
              <button 
                className={`flex items-center gap-1 hover:text-gold transition-colors ${['about-us', 'partners-certs'].includes(currentPage) ? 'text-gold' : ''}`}
              >
                Company
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isCompanyOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isCompanyOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden py-2"
                  >
                    {companyLinks.map((link) => (
                      <button
                        key={link.name}
                        onClick={() => {
                          onNavigate(link.href);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                          setIsCompanyOpen(false);
                        }}
                        className="w-full text-left px-6 py-3 hover:bg-gray-50 hover:text-gold transition-colors text-sm"
                      >
                        {link.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleLinkClick(link as any)}
                className={`hover:text-gold transition-colors ${currentPage === link.href ? 'text-gold' : ''}`}
              >
                {link.name}
              </button>
            ))}
            
            {/* Resources Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsResourcesOpen(true)}
              onMouseLeave={() => setIsResourcesOpen(false)}
            >
              <button 
                className={`flex items-center gap-1 hover:text-gold transition-colors ${['consultation', 'faq'].includes(currentPage) ? 'text-gold' : ''}`}
              >
                Resources
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isResourcesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isResourcesOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden py-2"
                  >
                    {resourceLinks.map((link) => (
                      <button
                        key={link.name}
                        onClick={() => {
                          onNavigate(link.href);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                          setIsResourcesOpen(false);
                        }}
                        className="w-full text-left px-6 py-3 hover:bg-gray-50 hover:text-gold transition-colors text-sm"
                      >
                        {link.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button 
              className="bg-black text-white hover:bg-black/90 rounded-full px-6"
              onClick={() => {
                if (currentPage !== 'home') onNavigate('home');
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-900 hover:text-gold transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-white flex flex-col pt-32 px-10 overflow-y-auto pb-12"
          >
            <div className="flex flex-col gap-3">
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMobileMenuOpen(false); }}
                className={`text-4xl font-bold hover:text-gold transition-colors text-left py-4 ${currentPage === 'home' ? 'text-gold' : ''}`}
              >
                Home
              </motion.button>

              {/* Accordion Sections with 12px gap between sections */}
              <div className="flex flex-col gap-[12px]">
                {/* Solutions Accordion */}
                <div className="flex flex-col">
                  <button 
                    onClick={() => setActiveMobileSection(activeMobileSection === 'solutions' ? null : 'solutions')}
                    className="flex items-center justify-between w-full text-left py-3 px-1"
                  >
                    <span className={`text-[16px] font-bold uppercase tracking-widest transition-colors ${activeMobileSection === 'solutions' || currentPage === 'website-development' ? 'text-gold' : 'text-gray-400'}`}>
                      Solutions
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeMobileSection === 'solutions' ? 'rotate-180 text-gold' : 'text-gray-400'}`} />
                  </button>
                  
                  <AnimatePresence>
                    {activeMobileSection === 'solutions' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col overflow-hidden bg-gray-50/50 rounded-xl mt-1"
                      >
                        {solutionLinks.map((link, i) => (
                          <button
                            key={link.name}
                            onClick={() => {
                              if ('internal' in link && link.internal) {
                                onNavigate(link.href);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                setIsMobileMenuOpen(false);
                              } else {
                                handleSolutionClick(link.href);
                              }
                            }}
                            className="text-left text-[14px] font-semibold hover:text-gold transition-colors py-[10px] px-[16px] border-l-2 border-transparent hover:border-gold hover:bg-gold/5"
                          >
                            {link.name}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Company Accordion */}
                <div className="flex flex-col">
                  <button 
                    onClick={() => setActiveMobileSection(activeMobileSection === 'company' ? null : 'company')}
                    className="flex items-center justify-between w-full text-left py-3 px-1"
                  >
                    <span className={`text-[16px] font-bold uppercase tracking-widest transition-colors ${activeMobileSection === 'company' ? 'text-gold' : 'text-gray-400'}`}>
                      Company
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeMobileSection === 'company' ? 'rotate-180 text-gold' : 'text-gray-400'}`} />
                  </button>

                  <AnimatePresence>
                    {activeMobileSection === 'company' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col overflow-hidden bg-gray-50/50 rounded-xl mt-1"
                      >
                        {companyLinks.map((link, i) => (
                          <button
                            key={link.name}
                            onClick={() => {
                              onNavigate(link.href);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                              setIsMobileMenuOpen(false);
                            }}
                            className="text-left text-[14px] font-semibold hover:text-gold transition-colors py-[10px] px-[16px] border-l-2 border-transparent hover:border-gold hover:bg-gold/5"
                          >
                            {link.name}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Resources Accordion */}
                <div className="flex flex-col">
                  <button 
                    onClick={() => setActiveMobileSection(activeMobileSection === 'resources' ? null : 'resources')}
                    className="flex items-center justify-between w-full text-left py-3 px-1"
                  >
                    <span className={`text-[16px] font-bold uppercase tracking-widest transition-colors ${activeMobileSection === 'resources' ? 'text-gold' : 'text-gray-400'}`}>
                      Resources
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeMobileSection === 'resources' ? 'rotate-180 text-gold' : 'text-gray-400'}`} />
                  </button>

                  <AnimatePresence>
                    {activeMobileSection === 'resources' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col overflow-hidden bg-gray-50/50 rounded-xl mt-1"
                      >
                        {resourceLinks.map((link, i) => (
                          <button
                            key={link.name}
                            onClick={() => {
                              onNavigate(link.href);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                              setIsMobileMenuOpen(false);
                            }}
                            className="text-left text-[14px] font-semibold hover:text-gold transition-colors py-[10px] px-[16px] border-l-2 border-transparent hover:border-gold hover:bg-gold/5"
                          >
                            {link.name}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {navLinks.map((link, i) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  onClick={() => handleLinkClick(link as any)}
                  className={`text-4xl font-bold hover:text-gold transition-colors text-left py-4 ${currentPage === link.href ? 'text-gold' : ''}`}
                >
                  {link.name}
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="pt-6"
              >
                <Button 
                  size="lg"
                  className="bg-black text-white hover:bg-black/90 rounded-full w-full py-7 text-xl shadow-lg"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (currentPage !== 'home') onNavigate('home');
                    setTimeout(() => {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  Contact Us
                </Button>
              </motion.div>
            </div>

            <div className="mt-auto mb-12 flex flex-col gap-6">
              <div className="h-px bg-gray-100 w-full" />
              <div className="flex items-center gap-6">
                <a href="https://www.facebook.com/profile.php?id=61581481558966" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="https://www.instagram.com/site2sell/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/humdanshah/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
              <p className="text-sm text-gray-500 font-medium">© 2024 Site2Sell. All rights reserved.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fafafa]">
      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 transform translate-x-1/4 z-0" 
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-gold/10 text-gold border-gold/20 hover:bg-gold/20 px-4 py-1">
              #1 Digital Marketing Agency
            </Badge>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8">
              We Don't Just Build Sites. <br />
              <span className="text-gold">We Build Sales.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
              Scale your business with high-converting Meta Ads, TikTok strategies, and premium E-commerce stores designed for growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-black text-white hover:bg-black/90 rounded-full h-14 px-8 text-lg group"
                onClick={() => window.open('https://wa.me/923395200712?text=Hi Site2Sell, I would like to book a free strategy call.', '_blank')}
              >
                Book Your Free Strategy Call
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t pt-10"
          >
            <div>
              <div className="text-4xl font-bold font-display">500+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Clients Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-display">10M+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Ad Spend Managed</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-display">3.5x</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Avg. ROAS</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-display">24/7</div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">Expert Support</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-muted rounded-3xl overflow-hidden">
              <img 
                src="https://picsum.photos/seed/agency/800/800" 
                alt="Agency Team" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
              className="absolute -bottom-8 -right-8 bg-gold p-8 rounded-2xl shadow-xl hidden md:block"
            >
              <div className="text-white text-center">
                <div className="text-5xl font-bold mb-1">8+</div>
                <div className="text-sm uppercase tracking-tighter">Years of Experience</div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Your Growth Partner in the Digital Age.
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Site2Sell was founded with a single mission: to help Pakistani businesses dominate the digital landscape. We don't believe in vanity metrics; we believe in results that reflect on your bottom line.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Our team of specialists combines creative storytelling with data-driven performance marketing to ensure every rupee you spend on ads brings back maximum value.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Deep understanding of the Pakistani consumer mindset",
                "Specialized in E-commerce scaling (Shopify & WordPress)",
                "Transparent reporting and weekly optimization calls",
                "End-to-end creative and campaign management"
              ].map((item, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-gold w-6 h-6 flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
            
            <Button 
              variant="link" 
              className="text-gold p-0 h-auto text-lg font-bold group"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn more about our process
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Solutions = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const services = [
    {
      id: "meta-ads",
      title: "Meta Ads (Facebook & Instagram)",
      desc: "Dominate Facebook & Instagram with laser-targeted campaigns that convert scrollers into buyers.",
      icon: <Megaphone className="w-8 h-8" />,
      tag: "Performance",
      internal: true,
      cta: "View Details"
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing",
      desc: "Data-driven digital marketing strategies to grow your brand, increase traffic, and boost conversions.",
      icon: <BarChart className="w-8 h-8" />,
      tag: "Marketing",
      internal: true,
      cta: "View Details"
    },
    {
      id: "tiktok-ads",
      title: "TikTok Ads",
      desc: "Tap into the fastest-growing platform with viral-ready video ads and creative strategies.",
      icon: <PlayCircle className="w-8 h-8" />,
      tag: "Growth",
      internal: true,
      cta: "View Details"
    },
    {
      id: "website-development",
      title: "Website Development",
      desc: "Custom Shopify, WordPress, and fully tailored websites designed for performance, scalability, SEO, and high conversions.",
      icon: <Monitor className="w-8 h-8" />,
      tag: "Web",
      internal: true,
      cta: "View Details"
    },
    {
      id: "ecommerce-solutions",
      title: "E-commerce Solutions",
      desc: "Complete eCommerce solutions including store setup, optimization, and sales growth strategies.",
      icon: <ShoppingCart className="w-8 h-8" />,
      tag: "E-commerce",
      internal: true,
      cta: "View Details"
    },
    {
      id: "social-media-management",
      title: "Social Media Management",
      desc: "Build a loyal community with consistent, high-quality content and active engagement.",
      icon: <MessageSquare className="w-8 h-8" />,
      tag: "Branding",
      internal: true,
      cta: "View Details"
    },
    {
      id: "creative-strategy",
      title: "Video Editing & Creative Designing with Strategy",
      desc: "High-converting video editing and modern creative design backed by data-driven strategy for maximum performance.",
      icon: <Layers className="w-8 h-8" />,
      tag: "Creative",
      internal: true,
      cta: "View Details"
    },
    {
      id: "campaign-strategy",
      title: "Campaign Strategy & Design",
      desc: "Data-backed campaign structures and visual designs that speak directly to your target audience.",
      icon: <GitBranch className="w-8 h-8" />,
      tag: "Design",
      internal: true,
      cta: "View Details"
    },
    {
      id: "sales-strategy",
      title: "Sales Boosting Strategy",
      desc: "A comprehensive audit and roadmap to identify leaks in your funnel and maximize ROI.",
      icon: <BarChart3 className="w-8 h-8" />,
      tag: "Strategy",
      internal: true,
      cta: "View Details"
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-[#0a0a0a] text-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Our Solutions.</h2>
          <p className="text-xl text-gray-400">
            Comprehensive digital solutions tailored for the Pakistani market to ensure your brand stands out and sells more.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              id={s.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              onClick={() => {
                if ('internal' in s && s.internal) {
                  onNavigate(s.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all group cursor-pointer scroll-mt-32"
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gold/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="text-gold relative z-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]">
                  {s.icon}
                </div>
              </div>
              <Badge variant="outline" className="mb-4 border-white/20 text-white/60">
                {s.tag}
              </Badge>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {s.desc}
              </p>
              <div className="flex items-center text-gold font-bold text-sm group-hover:translate-x-2 transition-transform">
                {s.cta || "Contact Us"} <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12">Why Pakistani Brands <br /><span className="text-gold">Trust Site2Sell.</span></h2>
            
            <div className="space-y-10">
              {[
                {
                  title: "Results-Driven Approach",
                  desc: "We focus on ROAS and ROI, not just clicks and impressions. Your success is our primary KPI.",
                  icon: <BarChart3 className="w-6 h-6" />
                },
                {
                  title: "Affordable Premium Quality",
                  desc: "Get international-standard marketing services at rates that make sense for the local market.",
                  icon: <Zap className="w-6 h-6" />
                },
                {
                  title: "Lightning Fast Delivery",
                  desc: "We understand the speed of digital. Most campaigns go live within 72 hours of onboarding.",
                  icon: <Rocket className="w-6 h-6" />
                },
                {
                  title: "Local Market Expertise",
                  desc: "We know what works in Karachi, Lahore, Islamabad, and beyond. We speak the language of your customers.",
                  icon: <Globe className="w-6 h-6" />
                }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-6"
                >
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gold/5 rounded-full blur-3xl -z-10" />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-black p-8 rounded-3xl text-white"
                >
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Client Retention</div>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gold p-8 rounded-3xl text-white"
                >
                  <div className="text-4xl font-bold mb-2">24h</div>
                  <div className="text-sm text-white/80 uppercase tracking-widest">Response Time</div>
                </motion.div>
              </div>
              <div className="space-y-4">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-muted p-8 rounded-3xl"
                >
                  <div className="text-4xl font-bold mb-2">150+</div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest">Active Ads</div>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-black p-8 rounded-3xl text-white"
                >
                  <div className="text-4xl font-bold mb-2">PKR 50M+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Revenue Generated</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Starter Plan",
      price: "39,999",
      desc: "Perfect for small businesses starting their digital journey.",
      features: [
        "Basic Social Media Management",
        "1 Platform Ad Setup (Meta)",
        "2 Creative Designs / Month",
        "Monthly Performance Report",
        "WhatsApp Support"
      ],
      cta: "Start Growing",
      popular: false
    },
    {
      name: "Growth Plan",
      price: "69,999",
      desc: "Designed for brands ready to scale and dominate.",
      features: [
        "Multi-Platform Ads (Meta & TikTok)",
        "Full Content Calendar",
        "8 Creative Designs / Month",
        "Weekly Optimization",
        "Competitor Analysis",
        "Priority Support"
      ],
      cta: "Scale Now",
      popular: true
    },
    {
      name: "Pro Plan",
      price: "99,999",
      desc: "The ultimate marketing powerhouse for established brands.",
      features: [
        "Full Marketing Management",
        "Advanced Ad Strategy & Scaling",
        "Unlimited Creative Requests",
        "Influencer Coordination",
        "E-commerce Funnel Optimization",
        "Dedicated Account Manager"
      ],
      cta: "Go Pro",
      popular: false
    }
  ];

  const handleCheckout = (plan: any) => {
    const message = `Hello, I want to get started with the ${plan.name}. Please guide me with details.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/923395200712?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="pricing" className="py-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Simple, Transparent <br /><span className="text-gold">Pricing.</span></h2>
          <p className="text-xl text-muted-foreground">
            No hidden fees. No long-term contracts. Just pure growth.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="h-full"
            >
              <Card className={`h-full relative overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl ${p.popular ? 'border-gold scale-105 z-10' : 'border-transparent'}`}>
              {p.popular && (
                <div className="absolute top-0 right-0 bg-gold text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                  MOST POPULAR
                </div>
              )}
              <CardHeader className="p-8">
                <CardTitle className="text-2xl mb-2">{p.name}</CardTitle>
                <CardDescription className="text-base mb-6">{p.desc}</CardDescription>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-bold text-muted-foreground">PKR</span>
                  <span className="text-5xl font-bold tracking-tighter">{p.price}</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <ul className="space-y-4">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-gold w-5 h-5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button 
                  className={`w-full h-14 rounded-xl text-lg font-bold transition-all duration-300 ${p.popular ? 'bg-gold text-white hover:bg-gold/90' : 'bg-black text-white hover:bg-black/90'}`}
                  onClick={() => handleCheckout(p)}
                >
                  {p.cta}
                </Button>
              </CardFooter>
            </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-bold mb-4">What Our Clients Say.</h2>
          <div className="flex justify-center gap-1 text-gold">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
          </div>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Ahmed Khan",
              role: "CEO, UrbanWear PK",
              text: "Site2Sell transformed our business. Their Meta Ads strategy brought us more sales in a month than we had in the entire previous year. Highly recommended!"
            },
            {
              name: "Sara Malik",
              role: "Founder, GlowBeauty",
              text: "The TikTok ads they created went viral! We couldn't keep up with the orders. Their team is professional, fast, and results-oriented."
            },
            {
              name: "Zainab Qureshi",
              role: "Marketing Head, TechHub",
              text: "Transparent, honest, and incredibly skilled. They handle our entire digital presence, allowing us to focus on product development."
            }
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="bg-muted/30 border-none p-8 rounded-3xl h-full">
                <CardContent className="p-0">
                  <p className="text-lg italic mb-8 text-muted-foreground">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-bold">{t.name}</div>
                      <div className="text-sm text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const formspreeId = import.meta.env.VITE_FORMSPREE_ID || "xzzbeebw";
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
      } else {
        const data = await response.json();
        if (data && data.errors) {
          setError(data.errors.map((error: any) => error.message).join(", "));
        } else {
          setError("Oops! There was a problem submitting your form. Please try again.");
        }
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Let's Build <br />Something <span className="text-gold">Great.</span></h2>
            <p className="text-xl text-gray-400 mb-12">
              Ready to scale your business? Fill out the form or reach out directly via WhatsApp.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-pointer" onClick={() => window.open('https://wa.me/923395200712', '_blank')}>
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Call / WhatsApp</div>
                  <div className="text-xl font-bold group-hover:text-gold transition-colors">+92 339 5200712</div>
                </div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer" onClick={() => window.location.href = 'mailto:site2sel@gmail.com'}>
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Email Us</div>
                  <div className="text-xl font-bold group-hover:text-gold transition-colors">site2sel@gmail.com</div>
                </div>
              </div>
            </div>
            
            <div className="mt-16 flex flex-wrap gap-4">
              <Button 
                size="icon" 
                variant="ghost" 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-gold hover:bg-gold/20 hover:text-gold transition-all"
                onClick={() => window.open('https://www.facebook.com/profile.php?id=61581481558966', '_blank')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-gold hover:bg-gold/20 hover:text-gold transition-all"
                onClick={() => window.open('https://www.instagram.com/site2sell/', '_blank')}
              >
                <Instagram className="w-5 h-5" />
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-gold hover:bg-gold/20 hover:text-gold transition-all"
                onClick={() => window.open('https://www.threads.com/@site2sell?xmt=AQF0uUk-APBkfv7ZZysxb25pavSNlpZAxRT8jD8mF0AzAsQ', '_blank')}
                title="Threads"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12.5 19.5c-4 0-6.5-2.5-6.5-7s2.5-7 6.5-7 6.5 2.5 6.5 7v1.5c0 1-.5 1.5-1 1.5s-1-.5-1-1.5v-4.5c0-2-1.5-3.5-3.5-3.5s-3.5 1.5-3.5 3.5 1.5 3.5 3.5 3.5c1 0 1.5-.5 2-1 .5 1 1 1.5 2 1.5 2 0 3.5-1.5 3.5-4s-1.5-7-6.5-7-8.5 4-8.5 9.5 4 10.5 10.5 10.5c2 0 4-.5 5.5-1.5l-1-1.5c-1.5 1-3 1-4.5 1z" />
                </svg>
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-gold hover:bg-gold/20 hover:text-gold transition-all"
                onClick={() => window.open('https://x.com/Site2Sell', '_blank')}
              >
                <X className="w-5 h-5" />
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-gold hover:bg-gold/20 hover:text-gold transition-all"
                onClick={() => window.open('https://www.linkedin.com/in/humdanshah/', '_blank')}
              >
                <Linkedin className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-black">Message Sent!</h3>
                  <p className="text-muted-foreground mb-8">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <Button variant="outline" onClick={() => setIsSubmitted(false)} className="rounded-xl">Send Another Message</Button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-widest text-black">Full Name</label>
                      <Input required name="name" placeholder="John Doe" className="h-12 rounded-xl text-black" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-widest text-black">Email Address</label>
                      <Input required name="email" type="email" placeholder="john@example.com" className="h-12 rounded-xl text-black" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-black">Phone Number</label>
                    <Input required name="phone" placeholder="+92 339 0000000" className="h-12 rounded-xl text-black" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-black">Interested Service</label>
                    <select name="service" className="w-full h-12 rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-black">
                      <option value="Meta Ads">Meta Ads</option>
                      <option value="TikTok Ads">TikTok Ads</option>
                      <option value="Shopify Development">Shopify Development</option>
                      <option value="WordPress Web Dev">WordPress Web Dev</option>
                      <option value="Social Media Management">Social Media Management</option>
                      <option value="Video Editing">Video Editing</option>
                      <option value="Sales Boost Strategy">Sales Boost Strategy</option>
                      <option value="Full Marketing Management">Full Marketing Management</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-black">Message</label>
                    <Textarea required name="message" placeholder="Tell us about your business goals..." className="min-h-[120px] rounded-xl text-black" />
                  </div>
                  
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-medium"
                    >
                      {error}
                    </motion.div>
                  )}

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-black text-white hover:bg-black/90 rounded-xl text-lg font-bold transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </div>
                    ) : "Send Message"}
                  </Button>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <footer className="py-12 bg-black border-t border-white/10 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-start cursor-pointer group" onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-black tracking-tighter leading-none text-white">S<span className="text-gold">2</span>S</span>
              <div className="w-px h-5 bg-white/20 mx-1 rotate-12" />
              <TrendingUp className="w-4 h-4 text-gold" />
            </div>
            <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-gray-400 -mt-0.5 ml-0.5">Site2Sell</span>
          </div>
          
          <div className="flex items-center gap-8 text-sm text-gray-400">
            <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold transition-colors">Home</button>
            <button onClick={() => { onNavigate('consultation'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold transition-colors">Consultation</button>
            <button onClick={() => { onNavigate('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold transition-colors">FAQs</button>
            <button onClick={() => { onNavigate('home'); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:text-gold transition-colors">Contact</button>
          </div>

          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Site2Sell. All rights reserved.
          </div>
          
          <div className="flex gap-4">
            <a href="https://www.facebook.com/profile.php?id=61581481558966" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/site2sell/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.threads.com/@site2sell?xmt=AQF0uUk-APBkfv7ZZysxb25pavSNlpZAxRT8jD8mF0AzAsQ" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12.5 19.5c-4 0-6.5-2.5-6.5-7s2.5-7 6.5-7 6.5 2.5 6.5 7v1.5c0 1-.5 1.5-1 1.5s-1-.5-1-1.5v-4.5c0-2-1.5-3.5-3.5-3.5s-3.5 1.5-3.5 3.5 1.5 3.5 3.5 3.5c1 0 1.5-.5 2-1 .5 1 1 1.5 2 1.5 2 0 3.5-1.5 3.5-4s-1.5-7-6.5-7-8.5 4-8.5 9.5 4 10.5 10.5 10.5c2 0 4-.5 5.5-1.5l-1-1.5c-1.5 1-3 1-4.5 1z" />
              </svg>
            </a>
            <a href="https://x.com/Site2Sell" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors">
              <X className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/humdanshah/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          
          <div className="flex gap-8 text-sm text-gray-400">
            <button 
              onClick={() => window.open(window.location.origin + '?page=privacy', '_blank')} 
              className="hover:text-gold transition-colors"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => window.open(window.location.origin + '?page=terms', '_blank')} 
              className="hover:text-gold transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Share Button Component ---

const ShareButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shareUrl = window.location.origin;
  const shareText = "Check out Site2Sell - Premium Digital Marketing Agency!";

  const platforms = [
    {
      name: 'WhatsApp',
      icon: <MessageSquare className="w-4 h-4" />,
      color: 'bg-[#25D366]',
      url: `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`
    },
    {
      name: 'Facebook',
      icon: <Facebook className="w-4 h-4" />,
      color: 'bg-[#1877F2]',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'Twitter',
      icon: <Twitter className="w-4 h-4" />,
      color: 'bg-[#1DA1F2]',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-4 h-4" />,
      color: 'bg-[#0A66C2]',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'Telegram',
      icon: <Send className="w-4 h-4" />,
      color: 'bg-[#0088cc]',
      url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`
    }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-full right-0 mb-4 bg-white border shadow-2xl rounded-2xl w-[240px] p-3 overflow-hidden"
          >
            <div className="text-sm font-bold text-gray-900 mb-3 px-1">Share Site2Sell</div>
            <div className="grid grid-cols-1 gap-1">
              {platforms.map((p, i) => (
                <a
                  key={i}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className={`w-8 h-8 ${p.color} text-white rounded-full flex items-center justify-center shrink-0`}>
                    {p.icon}
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-black">{p.name}</span>
                </a>
              ))}
              <button
                onClick={handleCopy}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors group w-full text-left"
              >
                <div className="w-8 h-8 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center shrink-0">
                  {copied ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-black">
                  {copied ? 'Link Copied!' : 'Copy Link'}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-12 rounded-2xl bg-transparent text-white hover:bg-white/10 flex items-center justify-center gap-2 font-bold text-xs transition-colors"
      >
        <Share2 className="w-4 h-4" />
        Share
      </Button>
    </div>
  );
};

// --- WhatsApp Contact Component ---

const WhatsAppContact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = "923395200712";

  const quickMessages = [
    {
      label: "I want more sales for my business",
      message: "Hi, I want to increase my sales through digital marketing. Can you guide me?"
    },
    {
      label: "I am not getting leads",
      message: "Hi, I am struggling to get leads for my business. I need your help."
    },
    {
      label: "Which platform is best for me?",
      message: "Hi, I want to know which platform is best for my business (Facebook or TikTok)."
    },
    {
      label: "I need a website / Shopify store",
      message: "Hi, I want to create or improve my website/store. Can you help me?"
    },
    {
      label: "I want to run ads but don’t know how",
      message: "Hi, I want to start ads but I don’t know the process. Please guide me."
    }
  ];

  const handleSendMessage = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white border shadow-2xl rounded-3xl w-[320px] overflow-hidden mb-4 p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="font-bold text-gray-900">How can we help?</div>
              <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full" onClick={() => setIsOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-2">
              {quickMessages.map((item, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(item.message)}
                  className="w-full text-left p-3 text-sm bg-gray-50 hover:bg-gold/10 hover:text-gold rounded-xl transition-all duration-200 border border-transparent hover:border-gold/20 font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t text-center">
              <button 
                onClick={() => handleSendMessage("Hi Site2Sell, I need assistance.")}
                className="text-xs text-gray-500 hover:text-gold transition-colors font-medium"
              >
                Or just say hi! 👋
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.button 
        animate={{ 
          scale: [1, 1.05, 1],
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center hover:bg-[#22c35e] transition-colors group relative"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
      </motion.button>
      
      <ShareButton />
    </div>
  );
};

// --- Image Generation Tool Component ---

const ImageGenTool = () => {
  const [prompt, setPrompt] = useState('');
  const [quality, setQuality] = useState<'low' | 'medium' | 'high'>('medium');
  const [uploadedImage, setUploadedImage] = useState<{ data: string; mimeType: string } | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const qualityMapping = {
    low: '512px',
    medium: '1K',
    high: '4K'
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("File size exceeds 5MB limit.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      setUploadedImage({ data: base64, mimeType: file.type });
      setError(null);
    };
    reader.onerror = () => setError("Failed to read file.");
    reader.readAsDataURL(file);
  };

  const generateImage = async () => {
    if (!prompt.trim() && !uploadedImage) {
      setError("Please provide a prompt or upload an image.");
      return;
    }
    
    setIsGenerating(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const parts: any[] = [];
      if (uploadedImage) {
        parts.push({
          inlineData: {
            data: uploadedImage.data,
            mimeType: uploadedImage.mimeType
          }
        });
      }
      
      const qualitySuffix = quality === 'high' ? ', ultra high resolution, 4k, highly detailed' : quality === 'medium' ? ', high definition, sharp focus' : ', standard quality';
      parts.push({ text: (prompt || (uploadedImage ? "Redesign this image with a professional aesthetic." : "")) + qualitySuffix });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: {
          imageConfig: {
            aspectRatio: "16:9"
          }
        }
      });

      if (response.candidates && response.candidates[0]?.content?.parts) {
        let found = false;
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
            found = true;
            break;
          }
        }
        if (!found) {
          setError("No image was generated. Please try a more descriptive prompt.");
        }
      } else {
        setError("Failed to generate image. Please try again.");
      }
    } catch (error) {
      console.error("Image Gen Error:", error);
      setError("An error occurred during generation. Please check your connection and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `site2sell-ai-gen-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearUpload = () => {
    setUploadedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-black">AI Ad Concept Generator</h2>
          <p className="text-sm text-muted-foreground">Transform your ideas into stunning visuals instantly.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Prompt Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
              <MessageSquare className="w-3 h-3" /> Ad Concept Prompt
            </label>
            <Textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to generate... (e.g. A luxury watch on a marble table with soft golden lighting, premium aesthetic)"
              className="min-h-[120px] rounded-2xl border-gray-200 focus:border-gold resize-none"
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
              <Upload className="w-3 h-3" /> Reference Image (Optional)
            </label>
            <div 
              onClick={() => !uploadedImage && fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-2xl p-6 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer ${
                uploadedImage ? 'border-gold/50 bg-gold/5' : 'border-gray-200 hover:border-gold/30 hover:bg-gray-50'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                accept="image/png, image/jpeg, image/webp" 
                className="hidden" 
              />
              
              {uploadedImage ? (
                <div className="w-full flex flex-col items-center gap-3">
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-gold/20">
                    <img 
                      src={`data:${uploadedImage.mimeType};base64,${uploadedImage.data}`} 
                      alt="Upload preview" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <button 
                      onClick={(e) => { e.stopPropagation(); clearUpload(); }}
                      className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs font-medium text-gold">Image uploaded successfully</p>
                </div>
              ) : (
                <>
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-700">Click to upload or drag & drop</p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG or WebP (Max 5MB)</p>
                  </div>
                </>
              )}
            </div>
            {uploadedImage && (
              <p className="text-[10px] text-gray-400 italic">AI will use this image as a reference to redesign or enhance.</p>
            )}
          </div>

          {/* Quality Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
              <BarChart3 className="w-3 h-3" /> Output Quality
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['low', 'medium', 'high'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => setQuality(q)}
                  className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                    quality === q 
                      ? 'bg-black text-white border-black shadow-md' 
                      : 'bg-gray-50 text-gray-500 border-gray-100 hover:border-gray-300'
                  }`}
                >
                  {q === 'low' ? 'Low (512p)' : q === 'medium' ? 'HD (1K)' : '4K Ultra'}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <Button 
            onClick={generateImage}
            disabled={isGenerating || (!prompt.trim() && !uploadedImage)}
            className="w-full h-14 bg-gold text-black hover:bg-gold/90 rounded-2xl text-lg font-bold shadow-lg shadow-gold/20 transition-all active:scale-[0.98] mt-4"
          >
            {isGenerating ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{uploadedImage ? 'Redesigning...' : 'Generating...'}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {uploadedImage ? <RefreshCw className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
                <span>{uploadedImage ? 'Upload & Redesign' : 'Generate Ad Concept'}</span>
              </div>
            )}
          </Button>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 flex items-center gap-2"
            >
              <X className="w-4 h-4 shrink-0" />
              {error}
            </motion.div>
          )}
        </div>

        {/* Preview Area */}
        <div className="bg-gray-50 rounded-3xl border border-gray-100 overflow-hidden flex flex-col min-h-[400px]">
          <div className="p-4 border-b bg-white flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Preview Output</span>
            {generatedImage && (
              <div className="flex items-center gap-2">
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={generateImage}
                  disabled={isGenerating}
                  className="h-8 px-3 rounded-lg text-xs font-bold hover:bg-gold/10 hover:text-gold"
                >
                  <RefreshCw className={`w-3 h-3 mr-1.5 ${isGenerating ? 'animate-spin' : ''}`} />
                  Regenerate
                </Button>
                <Button 
                  size="sm" 
                  onClick={downloadImage}
                  className="h-8 px-3 rounded-lg text-xs font-bold bg-black text-white hover:bg-black/90"
                >
                  <Download className="w-3 h-3 mr-1.5" />
                  Download
                </Button>
              </div>
            )}
          </div>
          
          <div className="flex-1 flex items-center justify-center p-6 relative">
            {isGenerating ? (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 border-4 border-gold/20 border-t-gold rounded-full animate-spin mx-auto" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-gray-900">AI is crafting your visual...</p>
                  <p className="text-xs text-gray-400 italic">This usually takes 10-20 seconds</p>
                </div>
              </div>
            ) : generatedImage ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full flex flex-col items-center justify-center"
              >
                <img 
                  src={generatedImage} 
                  alt="AI Generated Output" 
                  className="w-full h-auto max-h-full rounded-2xl shadow-2xl object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ) : (
              <div className="text-center space-y-4 max-w-[200px]">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-200 mx-auto">
                  <ImageIcon className="w-8 h-8" />
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Your generated ad concept will appear here. Describe your vision to get started.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ConsultationPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    service: '',
    message: ''
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.businessType || !formData.service || !formData.message) {
      setError("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      setIsSubmitting(false);
      return;
    }

    try {
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // WhatsApp Redirection
      const whatsappNumber = "923395200712";
      const message = `New Consultation Request:
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Message: ${formData.message}`;
      
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
      
      setIsSubmitted(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      businessType: '',
      service: '',
      message: ''
    });
  };

  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none">
            Expert Guidance
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black">Book a Free Consultation</h1>
          <p className="text-xl text-muted-foreground">Fill out the form and our team will contact you shortly.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-black">Request Submitted!</h2>
              <p className="text-muted-foreground mb-8 text-lg">We will contact you shortly. Our team will reach out to you.</p>
              <Button onClick={handleReset} className="rounded-full px-8 bg-black text-white hover:bg-black/90">Book Another Consultation</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Full Name *</label>
                  <Input 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe" 
                    required 
                    className="rounded-xl h-12 border-gray-200 focus:border-gold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Email Address *</label>
                  <Input 
                    name="email" 
                    type="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com" 
                    required 
                    className="rounded-xl h-12 border-gray-200 focus:border-gold" 
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Phone Number *</label>
                  <Input 
                    name="phone" 
                    type="tel" 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 339 0000000" 
                    required 
                    className="rounded-xl h-12 border-gray-200 focus:border-gold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Business Type *</label>
                  <Input 
                    name="businessType" 
                    value={formData.businessType}
                    onChange={handleChange}
                    placeholder="e.g. E-commerce, Real Estate" 
                    required 
                    className="rounded-xl h-12 border-gray-200 focus:border-gold" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Service Needed *</label>
                <select 
                  name="service" 
                  value={formData.service}
                  onChange={handleChange}
                  required 
                  className="w-full h-12 rounded-xl border border-gray-200 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all cursor-pointer"
                >
                  <option value="">Select a service</option>
                  <option value="Meta Ads">Meta Ads</option>
                  <option value="TikTok Ads">TikTok Ads</option>
                  <option value="Website Development">Website Development</option>
                  <option value="Full Marketing">Full Marketing</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Message / Requirement *</label>
                <Textarea 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your goals and requirements..." 
                  required 
                  className="min-h-[120px] rounded-xl border-gray-200 focus:border-gold" 
                />
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100"
                >
                  {error}
                </motion.div>
              )}

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full h-14 bg-black text-white hover:bg-black/90 rounded-xl text-lg font-bold shadow-lg shadow-black/10 transition-all active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting...</span>
                  </div>
                ) : "Book Consultation"}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const FAQPage = () => {
  const faqs = [
    {
      question: "How can digital marketing help my business?",
      answer: "It helps you reach more customers and increase sales through targeted strategies."
    },
    {
      question: "Which platform is best for me?",
      answer: "We analyze your business and suggest the best platform for maximum results."
    },
    {
      question: "What budget is required?",
      answer: "You can start small and scale based on performance."
    },
    {
      question: "How long before results?",
      answer: "Some results come quickly, others take time based on testing."
    },
    {
      question: "Do you manage everything?",
      answer: "Yes, we handle complete marketing from strategy to execution."
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none">
            Knowledge Base
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">Find answers to common questions</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-100 last:border-0 py-2">
                <AccordionTrigger className="text-left text-lg font-bold hover:text-gold transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </div>
  );
};

const AboutUsPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none">
            Our Story
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-muted-foreground">Building the future of digital marketing.</p>
        </motion.div>

        <div className="space-y-12">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
          >
            <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Site2Sell is a results-driven digital marketing agency helping businesses grow through strategic ads and high-converting websites. We specialize in the Pakistani market, understanding the local consumer behavior and business landscape.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
          >
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our mission is to help businesses scale with data-driven marketing strategies and creative execution. We believe in transparency, results, and long-term partnerships that drive real business value.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
          >
            <h2 className="text-3xl font-bold mb-4">What We Do</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              We provide a comprehensive suite of digital marketing services tailored to your business needs:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Meta Ads (Facebook & Instagram)",
                "TikTok Ads Management",
                "Shopify & WordPress Development",
                "Social Media Management",
                "Creative Designing & Strategy",
                "Sales Boosting Strategy"
              ].map((service, i) => (
                <div key={i} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-gold" />
                  <span className="font-medium">{service}</span>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
          >
            <h2 className="text-3xl font-bold mb-6">Why Choose Us</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: "Results-focused approach", desc: "We prioritize ROI and measurable growth over vanity metrics." },
                { title: "Affordable for Pakistan market", desc: "Premium services at prices that make sense for local businesses." },
                { title: "Creative & Data-driven", desc: "The perfect blend of storytelling and analytical optimization." },
                { title: "Dedicated Support", desc: "We are your partners, not just another service provider." }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <h3 className="text-xl font-bold text-gold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-black text-white rounded-3xl p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Growing Your Business Today</h2>
            <Button 
              onClick={() => {
                onNavigate('home');
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold"
            >
              Contact Us
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const PartnersCertsPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const whatsappUrl = "https://wa.me/923395200712?text=" + encodeURIComponent("Hi, I saw your Partners & Certifications page and want to know more about your services.");

  return (
    <div className="bg-white selection:bg-gold selection:text-white">
      {/* 1. Hero Section */}
      <section className="pt-40 pb-32 border-b border-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <img 
            src="https://picsum.photos/seed/digital-network/1920/1080" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
            alt="Hero Background"
          />
        </div>
        <div className="container mx-auto px-6 max-w-5xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-8 px-6 py-2 rounded-full border-none text-sm font-bold uppercase tracking-widest">
              Trust & Quality
            </Badge>
            <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter text-black leading-[1.1]">
              Powering Growth with <br className="hidden md:block" />
              <span className="text-gold">Trusted Partners</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-medium">
              At Site2Sell, we collaborate with leading platforms and certified tools to deliver high-performance marketing solutions for businesses worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Partner Logos Strip */}
      <section className="py-24 bg-[#f8f9fa] overflow-hidden border-b border-gray-100 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container mx-auto px-6 mb-16 text-center"
        >
          <span className="text-xs font-black uppercase tracking-[0.4em] text-gray-400 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">Our Strategic Ecosystem</span>
        </motion.div>
        
        <div className="relative flex w-full overflow-hidden">
          <motion.div 
            className="flex whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              repeat: Infinity, 
              duration: 30, 
              ease: "linear" 
            }}
          >
            {[
              { name: "Meta", color: "#0668E1", icon: <Facebook className="w-8 h-8" /> },
              { name: "Google Ads", color: "#4285F4", icon: <Target className="w-8 h-8" /> },
              { name: "TikTok", color: "#000000", icon: <Music className="w-8 h-8" /> },
              { name: "Shopify", color: "#95BF47", icon: <ShoppingBag className="w-8 h-8" /> },
              { name: "YouTube", color: "#FF0000", icon: <PlayCircle className="w-8 h-8" /> },
              { name: "Microsoft", color: "#00A4EF", icon: <Monitor className="w-8 h-8" /> },
              { name: "Meta", color: "#0668E1", icon: <Facebook className="w-8 h-8" /> },
              { name: "Google Ads", color: "#4285F4", icon: <Target className="w-8 h-8" /> },
              { name: "TikTok", color: "#000000", icon: <Music className="w-8 h-8" /> },
              { name: "Shopify", color: "#95BF47", icon: <ShoppingBag className="w-8 h-8" /> },
              { name: "YouTube", color: "#FF0000", icon: <PlayCircle className="w-8 h-8" /> },
              { name: "Microsoft", color: "#00A4EF", icon: <Monitor className="w-8 h-8" /> }
            ].map((logo, i) => (
              <div key={i} className="flex items-center gap-6 px-16 group">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-md group-hover:shadow-xl group-hover:-translate-y-1 bg-white"
                  style={{ color: logo.color }}
                >
                  {logo.icon}
                </div>
                <span 
                  className="text-4xl font-black tracking-tighter transition-all duration-300"
                  style={{ color: logo.name === "TikTok" ? "#000000" : logo.color }}
                >
                  {logo.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Featured Partner Image + Description */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-[40px] overflow-hidden group shadow-2xl border border-gray-100"
            >
              <motion.img 
                src="https://picsum.photos/seed/analytics-dashboard/1200/1200" 
                alt="Partner Growth"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="absolute bottom-10 left-10 text-white z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-gold font-bold uppercase tracking-widest text-xs mb-3">Growth Partner</p>
                <h3 className="text-3xl font-bold tracking-tight">Scaling with Excellence</h3>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="bg-gold/10 text-gold mb-6 px-4 py-1 rounded-full border-none">Global Expertise</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter">Scalable & Data-Driven Solutions</h2>
              <p className="text-xl text-gray-500 leading-relaxed mb-10">
                We leverage powerful platforms like Meta, Google, and TikTok to create high-converting campaigns for our clients. Our partnerships allow us to deliver scalable and data-driven marketing solutions that drive real business results.
              </p>
              <Button 
                onClick={() => window.open(whatsappUrl, '_blank')}
                className="bg-black text-white hover:bg-gold transition-colors rounded-full px-12 h-16 font-bold text-lg"
              >
                Discuss Growth <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Why Our Credentials Matter */}
      <section className="py-24 md:py-32 bg-[#fafafa]">
        <div className="container mx-auto px-6 text-center mb-20">
          <Badge className="bg-white shadow-sm text-gold border-none mb-4">Quality Assurance</Badge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">Why Our Credentials Matter</h2>
        </div>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                "Certified ad specialists across multiple platforms",
                "Proven experience in scaling e-commerce brands",
                "Data-driven strategies for consistent growth",
                "Trusted by clients for performance marketing"
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-5 p-8 bg-white rounded-3xl shadow-sm border border-gray-100 group hover:border-gold transition-all duration-300 hover:shadow-xl hover:shadow-gold/5">
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-300">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-bold text-xl text-black leading-tight">{point}</p>
                    <p className="text-gray-400 mt-2 text-sm">We maintain the highest standards of platform-specific certifications to ensure your success.</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
               <div className="absolute -inset-10 bg-gold/5 blur-[120px] rounded-full animate-pulse" />
               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 transition={{ duration: 0.4 }}
                 className="relative rounded-[50px] overflow-hidden shadow-2xl z-10 border-[12px] border-white"
               >
                  <img 
                    src="https://picsum.photos/seed/expert-analytics/1000/1200" 
                    alt="Credentials"
                    className="w-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
               </motion.div>
               <div className="absolute -bottom-10 -left-10 bg-black text-white p-10 rounded-3xl z-20 shadow-2xl hidden md:block">
                  <Star className="text-gold w-10 h-10 mb-4 fill-gold" />
                  <p className="text-2xl font-bold">100% Certified</p>
                  <p className="text-gray-400">Verified Agency Expertise</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

       {/* 5. Strategic Partnerships */}
       <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-6 order-2 md:order-1"
            >
              <div className="space-y-6">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="h-64 bg-gray-100 rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:border-gold transition-all duration-300"
                >
                  <img src="https://picsum.photos/seed/business-handshake/600/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" alt="Strategic 1" />
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="h-48 bg-gold rounded-3xl flex items-center justify-center p-8 text-white shadow-xl shadow-gold/20"
                >
                  <TrendingUp className="w-20 h-20" />
                </motion.div>
              </div>
              <div className="space-y-6 pt-12">
                 <motion.div 
                   whileHover={{ scale: 1.05 }}
                   className="h-48 bg-black rounded-3xl flex items-center justify-center p-8 text-white shadow-2xl"
                 >
                  <Zap className="w-20 h-20 text-gold shadow-gold" />
                </motion.div>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="h-64 bg-gray-100 rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:border-gold transition-all duration-300"
                >
                  <img src="https://picsum.photos/seed/team-collaboration/600/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" alt="Strategic 2" />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
               <Badge className="bg-gold/10 text-gold mb-6 px-4 py-1 rounded-full border-none">Collaborations</Badge>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter text-black">Strategic Partnerships</h2>
              <p className="text-xl text-gray-500 leading-relaxed mb-10">
                Our partnerships with top platforms and tools help us deliver better targeting, higher ROI, and faster scaling for your business. We go beyond simple tool usage; we focus on deep platform integrations to maximize your reach.
              </p>
              <Button 
                onClick={() => window.open(whatsappUrl, '_blank')}
                className="bg-gold text-white hover:bg-black rounded-full px-12 h-16 font-bold text-lg transition-all"
              >
                Learn More About Our Network
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Consultation CTA Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="bg-black rounded-[60px] overflow-hidden p-8 md:p-24 relative shadow-[0_50px_100px_-20px_rgba(184,134,11,0.2)]">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 blur-[150px] rounded-full -mr-64 -mt-64" />
             <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 blur-[100px] rounded-full -ml-32 -mb-32" />

             <div className="grid lg:grid-cols-2 gap-20 relative z-10 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <Badge className="bg-gold text-white border-none mb-6 px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-bold">Ready to scale?</Badge>
                   <h2 className="text-4xl md:text-6xl font-bold mb-10 tracking-tighter leading-[1.1] text-white">
                    Simplifying Marketing, <br />
                    <span className="text-gold">Empowering Business</span>
                   </h2>
                   
                   <div className="relative rounded-3xl overflow-hidden mb-12 hidden md:block border border-white/10 group">
                      <img 
                        src="https://picsum.photos/seed/consultant/800/400" 
                        alt="Consultation"
                        className="w-full h-48 object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
                   </div>

                   <p className="text-xl text-gray-400 mb-12 max-w-md leading-relaxed">
                    Let’s discuss how we can grow your business with the right strategy. Experience the difference of working with a certified growth agency.
                   </p>
                   
                   <div className="space-y-8">
                      <div className="flex items-center gap-6 group">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold transition-all duration-300 group-hover:text-white">
                           <Mail className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-[0.2em] font-bold mb-1">Email Us</p>
                          <p className="text-xl font-bold text-white">site2sel@gmail.com</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 group">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold transition-all duration-300 group-hover:text-white">
                           <MessageSquare className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-[0.2em] font-bold mb-1">WhatsApp</p>
                          <p className="text-xl font-bold text-white">+92 339 5200712</p>
                        </div>
                      </div>
                   </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-[40px] p-8 md:p-14 shadow-2xl relative"
                >
                   <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      window.open(whatsappUrl, '_blank');
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Full Name</label>
                        <Input required placeholder="Enter full name" className="h-16 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all ring-offset-foreground focus-visible:ring-gold" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Company</label>
                        <Input required placeholder="Enter company name" className="h-16 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all ring-offset-foreground focus-visible:ring-gold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Email Address</label>
                      <Input required type="email" placeholder="example@domain.com" className="h-16 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all ring-offset-foreground focus-visible:ring-gold" />
                    </div>
                     <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Phone Number</label>
                      <Input required placeholder="+92 XXX XXXXXXX" className="h-16 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all ring-offset-foreground focus-visible:ring-gold" />
                    </div>
                     <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Service Needed</label>
                      <select className="flex h-16 w-full rounded-2xl border border-gray-100 bg-gray-50 px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all appearance-none cursor-pointer">
                        <option>Website Development</option>
                        <option>Digital Marketing (Performance)</option>
                        <option>E-commerce Solutions (A to Z)</option>
                        <option>Social Media Management</option>
                        <option>Strategy & Consultation</option>
                      </select>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Your Message</label>
                      <Textarea className="min-h-[140px] rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all ring-offset-foreground focus-visible:ring-gold p-4" placeholder="Tell us about your project or business goals..." />
                    </div>
                    <div className="md:col-span-2 pt-4">
                      <Button type="submit" className="w-full h-18 rounded-2xl bg-gold hover:bg-black text-white text-xl font-black transition-all shadow-2xl shadow-gold/30 uppercase tracking-widest">
                        Send via WhatsApp
                      </Button>
                      <p className="text-center text-[10px] text-gray-400 mt-6 uppercase tracking-widest leading-relaxed">We usually respond within 2-4 hours. Your data is protected by our privacy policy.</p>
                    </div>
                  </form>
                </motion.div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const TermsOfServicePage = () => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none">
            Legal
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Terms of Services</h1>
          <p className="text-xl text-muted-foreground">Please read these terms carefully before using our services.</p>
        </motion.div>

        <div className="space-y-8">
          {[
            {
              title: "Services Overview",
              content: "Site2Sell provides digital marketing and web development services based on agreed plans and strategies. Our services include Meta Ads, TikTok Ads, Shopify and WordPress development, and full marketing management."
            },
            {
              title: "Client Responsibilities",
              content: "Clients must provide accurate information, timely feedback, and necessary access to platforms (e.g., Ad Managers, Website Admin) to ensure successful project execution. Cooperation is essential for meeting deadlines."
            },
            {
              title: "Payments",
              content: "All payments must be made as per the agreed plan before or during service delivery. We accept various payment methods as discussed during the onboarding process. Failure to make timely payments may result in service suspension."
            },
            {
              title: "No Guarantee Clause",
              content: "While we aim for the best possible results and use data-driven strategies, we do not guarantee specific outcomes (e.g., exact sales figures or lead counts) due to market variables, platform algorithm changes, and external factors beyond our control."
            },
            {
              title: "Revisions and Support",
              content: "We provide revisions and ongoing support as per the selected plan. Specific turnaround times and the number of revisions will be outlined in your service agreement."
            }
          ].map((section, i) => (
            <motion.section
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100"
            >
              <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            </motion.section>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-black text-white rounded-3xl p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-6">Ready to grow your business?</h2>
            <Button 
              onClick={() => window.open('https://wa.me/923395200712', '_blank')}
              className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold"
            >
              Get Started
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const SalesBoostingStrategyPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            Sales Optimization
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Turn Traffic Into Sales with a Proven Strategy</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            We don’t just bring visitors — we build systems that convert them into paying customers and scale your revenue.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg shadow-gold/20"
          >
            Get Free Strategy Plan
          </Button>
        </motion.div>

        {/* Why You’re Not Getting Sales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white p-12 rounded-[40px] mb-24"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-gold">Why You’re Not Getting Sales</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Getting traffic but no conversions",
              "No clear sales funnel in place",
              "Weak offers that don’t convert",
              "Poor customer journey experience",
              "No proper testing or scaling strategy"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[40px] mb-24 border border-gray-100 shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold mb-6">How Sales Actually Grow</h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            Sales don’t increase by chance — they grow through a structured system. From attracting the right audience, presenting the right offer, guiding them through a conversion funnel, and optimizing every step — this is what turns visitors into customers.
          </p>
        </motion.div>

        {/* Our Sales Boosting System */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Sales Boosting System</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Funnel Strategy Design",
                desc: "We create a step-by-step customer journey designed to convert visitors into buyers.",
                icon: <Layout className="w-10 h-10 text-gold" />
              },
              {
                title: "Offer Optimization",
                desc: "We refine your offer to make it more attractive and high-converting.",
                icon: <Zap className="w-10 h-10 text-gold" />
              },
              {
                title: "Landing Page Optimization",
                desc: "We improve your pages to increase conversion rates.",
                icon: <Globe className="w-10 h-10 text-gold" />
              },
              {
                title: "Ad & Traffic Alignment",
                desc: "We align your ads with your funnel for better results.",
                icon: <RefreshCw className="w-10 h-10 text-gold" />
              },
              {
                title: "Testing & Scaling",
                desc: "We test different strategies and scale what works best.",
                icon: <BarChart3 className="w-10 h-10 text-gold" />
              }
            ].map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
              >
                <div className="mb-6">{sol.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{sol.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{sol.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Your Sales Funnel Structure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[40px] mb-24 border border-gray-100 shadow-sm"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Your Sales Funnel Structure</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            {[
              "Audience Targeting",
              "Ad Creative & Messaging",
              "Landing Page Experience",
              "Lead Capture",
              "Follow-Up & Retargeting"
            ].map((step, i) => (
              <Fragment key={i}>
                <div className="bg-[#fafafa] p-6 rounded-2xl border border-gray-100 flex-1 text-center font-bold">
                  {step}
                </div>
                {i < 4 && <div className="hidden md:block text-gold font-bold">→</div>}
              </Fragment>
            ))}
          </div>
        </motion.div>

        {/* What You Get & Why This Works */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">What You Get</h2>
            <div className="space-y-6">
              {[
                "Complete Sales Funnel Strategy",
                "Conversion Optimization Plan",
                "Offer Improvement Guidance",
                "Ad-to-Funnel Alignment",
                "Performance Tracking & Scaling Plan"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="w-6 h-6 text-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">Why This Works</h2>
            <div className="space-y-6">
              {[
                "Focus on real conversions, not just traffic",
                "Data-driven strategy approach",
                "Built for scalability and growth",
                "Tailored to your specific business model"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Zap className="w-6 h-6 text-gold fill-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Common Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">Common Questions</h2>
          <div className="space-y-4">
            {[
              {
                question: "Why am I getting traffic but no sales?",
                answer: "Because traffic alone doesn’t convert. You need a proper funnel and strategy, which we build for you."
              },
              {
                question: "Do I need ads for this to work?",
                answer: "Ads help, but the main focus is building a system that converts any traffic into sales."
              },
              {
                question: "Will this help increase sales?",
                answer: "Yes, our strategy focuses on building a high-converting customer journey."
              },
              {
                question: "How long does it take to see results?",
                answer: "Initial improvements can be seen quickly, with stronger results as we test and optimize."
              }
            ].map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-lg hover:bg-gray-50 transition-colors">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="p-6 pt-0 text-muted-foreground leading-relaxed text-lg">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </motion.div>

        {/* Results Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[40px] mb-24 border border-gray-100 shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold mb-8">Results You Can Expect</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Higher conversion rates",
              "More consistent sales",
              "Better ROI",
              "Scalable revenue growth"
            ].map((item, i) => (
              <div key={i} className="p-6 bg-[#fafafa] rounded-2xl border border-gray-100">
                <Star className="w-8 h-8 text-gold mx-auto mb-4" />
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gold text-white p-12 md:p-20 rounded-[40px] text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Increase Your Sales?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Build a high-converting system today and start scaling your revenue.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-white text-gold hover:bg-white/90 rounded-full px-12 h-16 text-xl font-bold"
          >
            Contact Us
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

const CampaignStrategyPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            Strategy & Design
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Smart Campaign Strategies That Drive Real Growth</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            We don’t just run ads — we build complete campaign strategies designed to attract, engage, and convert your ideal customers.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg shadow-gold/20"
          >
            Get Free Strategy Call
          </Button>
        </motion.div>

        {/* Why Most Campaigns Fail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white p-12 rounded-[40px] mb-24"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-gold">Why Most Campaigns Fail</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Running ads without a clear strategy",
              "Targeting the wrong audience",
              "No proper funnel or customer journey",
              "Random creatives with no direction",
              "No testing or scaling plan"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[40px] mb-24 border border-gray-100 shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold mb-6">What a Real Campaign Strategy Looks Like</h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            A successful campaign is not just ads — it’s a complete system. From understanding your audience to crafting the right message, designing creatives, setting up funnels, and continuously optimizing performance — everything works together to drive results.
          </p>
        </motion.div>

        {/* Our Campaign Strategy Process */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Campaign Strategy Process</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Audience Research",
                desc: "We deeply analyze your target market to understand behavior, interests, and buying intent.",
                icon: <Target className="w-10 h-10 text-gold" />
              },
              {
                title: "Offer & Funnel Design",
                desc: "We create a clear journey that converts visitors into leads and customers.",
                icon: <RefreshCw className="w-10 h-10 text-gold" />
              },
              {
                title: "Creative Direction",
                desc: "We plan high-performing creatives aligned with your campaign goals.",
                icon: <PenTool className="w-10 h-10 text-gold" />
              },
              {
                title: "Campaign Structure",
                desc: "We build optimized campaign structures for testing and scaling.",
                icon: <Layout className="w-10 h-10 text-gold" />
              },
              {
                title: "Testing & Optimization",
                desc: "We continuously test and refine campaigns for better performance.",
                icon: <BarChart3 className="w-10 h-10 text-gold" />
              }
            ].map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
              >
                <div className="mb-6">{sol.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{sol.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{sol.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* What You Get & Why This Matters */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">What You Get</h2>
            <div className="space-y-6">
              {[
                "Complete Campaign Strategy Plan",
                "Audience Targeting Framework",
                "Ad Funnel Design",
                "Creative Strategy Guidelines",
                "Performance Optimization Plan"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="w-6 h-6 text-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">Why This Matters</h2>
            <div className="space-y-6">
              {[
                "Eliminates wasted ad spend",
                "Creates a clear growth roadmap",
                "Improves conversion rates",
                "Builds scalable marketing systems"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Zap className="w-6 h-6 text-gold fill-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Common Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">Common Questions</h2>
          <div className="space-y-4">
            {[
              {
                question: "Do I really need a campaign strategy?",
                answer: "Yes. Without a strategy, ads are just guesswork. A proper strategy ensures consistent and scalable results."
              },
              {
                question: "How is this different from just running ads?",
                answer: "Running ads is execution. Strategy defines what to run, who to target, and how to convert."
              },
              {
                question: "Will this help reduce my ad costs?",
                answer: "Yes. A well-structured campaign reduces wasted budget and improves ROI."
              },
              {
                question: "Can this work for any business?",
                answer: "Yes, we tailor strategies based on your specific business model and goals."
              }
            ].map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-lg hover:bg-gray-50 transition-colors">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="p-6 pt-0 text-muted-foreground leading-relaxed text-lg">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </motion.div>

        {/* Results Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[40px] mb-24 border border-gray-100 shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold mb-8">Results You Can Expect</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Better campaign performance",
              "Higher conversion rates",
              "More qualified leads",
              "Scalable business growth"
            ].map((item, i) => (
              <div key={i} className="p-6 bg-[#fafafa] rounded-2xl border border-gray-100">
                <Star className="w-8 h-8 text-gold mx-auto mb-4" />
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gold text-white p-12 md:p-20 rounded-[40px] text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Build a Winning Campaign?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Take the guesswork out of your marketing and start growing with a strategy that works.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-white text-gold hover:bg-white/90 rounded-full px-12 h-16 text-xl font-bold"
          >
            Contact Us
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

const CreativeStrategyPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            Creative Strategy
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">High-Converting Creatives That Drive Real Results</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            We don’t just design creatives — we build strategic video content that grabs attention, engages users, and converts them into customers.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg shadow-gold/20"
          >
            Get Started
          </Button>
        </motion.div>

        {/* Pain Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white p-12 rounded-[40px] mb-24"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-gold">Struggling with Your Creatives?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Ads are not converting despite good targeting",
              "Creatives look good but don’t generate sales",
              "Don’t know what type of content works",
              "Low engagement on videos",
              "No clear creative testing strategy"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Our Creative Strategy Approach */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Creative Strategy Approach</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Data-Driven Strategy",
                desc: "We create content based on what actually works, not guesswork.",
                icon: <Target className="w-10 h-10 text-gold" />
              },
              {
                title: "High-Quality Editing",
                desc: "Professional editing with attention-grabbing hooks and storytelling.",
                icon: <Video className="w-10 h-10 text-gold" />
              },
              {
                title: "Modern Design",
                desc: "Trendy, scroll-stopping visuals designed for today’s platforms.",
                icon: <ImageIcon className="w-10 h-10 text-gold" />
              },
              {
                title: "Creative Testing",
                desc: "We test multiple variations to find winning creatives.",
                icon: <RefreshCw className="w-10 h-10 text-gold" />
              },
              {
                title: "Performance Optimization",
                desc: "We continuously improve creatives based on real data.",
                icon: <BarChart3 className="w-10 h-10 text-gold" />
              }
            ].map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
              >
                <div className="mb-6">{sol.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{sol.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{sol.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Creatives Matter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[40px] mb-24 border border-gray-100 shadow-sm"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Why Creatives Matter More Than Ever</h2>
          <p className="text-xl text-center text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            In today’s digital marketing world, creatives are the #1 factor for success. The right video and design can make or break your campaign. We focus on building creatives that stop the scroll and drive action.
          </p>
        </motion.div>

        {/* What You Get & Results */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">What You Get</h2>
            <div className="space-y-6">
              {[
                "Short-Form Video Editing (Reels, TikTok Ads)",
                "Ad Creative Design",
                "Hook & Script Optimization",
                "Multiple Creative Variations for Testing",
                "Trend-Based Content Creation"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="w-6 h-6 text-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">Results You Can Expect</h2>
            <div className="grid grid-cols-2 gap-6">
              {[
                "Higher engagement on videos",
                "Better ad performance",
                "Lower cost per conversion",
                "More sales and leads"
              ].map((item, i) => (
                <div key={i} className="p-6 bg-[#fafafa] rounded-2xl border border-gray-100 text-center">
                  <Star className="w-6 h-6 text-gold mx-auto mb-2" />
                  <span className="font-bold text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Common Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">Common Questions</h2>
          <div className="space-y-4">
            {[
              {
                question: "Why are my ads not working even with good targeting?",
                answer: "Most of the time, the issue is weak creatives. We fix this by testing high-performing content styles."
              },
              {
                question: "Do you provide scripts and ideas?",
                answer: "Yes, we help with hooks, scripts, and full creative direction."
              },
              {
                question: "How many creatives do you test?",
                answer: "We create multiple variations to quickly find winning creatives."
              },
              {
                question: "Will this improve my ad performance?",
                answer: "Yes, strong creatives directly improve engagement, CTR, and conversions."
              }
            ].map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-lg hover:bg-gray-50 transition-colors">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="p-6 pt-0 text-muted-foreground leading-relaxed text-lg">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gold text-white p-12 md:p-20 rounded-[40px] text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Create High-Performing Content?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Scale your business with strategic creatives designed for maximum conversion and impact.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-white text-gold hover:bg-white/90 rounded-full px-12 h-16 text-xl font-bold"
          >
            Contact Us
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

const SocialMediaManagementPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            Management
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Grow Your Brand with Professional Social Media Management</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            We manage, optimize, and scale your social media presence to attract the right audience and turn them into loyal customers.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg shadow-gold/20"
          >
            Get Started
          </Button>
        </motion.div>

        {/* Pain Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white p-12 rounded-[40px] mb-24"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-gold">Struggling to Grow on Social Media?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Posting regularly but not getting engagement",
              "No clear content strategy",
              "Low followers and reach",
              "Inconsistent branding",
              "Not converting followers into customers"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* How We Help You Grow */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold mb-12 text-center">How We Help You Grow</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Content Strategy",
                desc: "We create a clear content plan tailored to your business goals.",
                icon: <Target className="w-10 h-10 text-gold" />
              },
              {
                title: "Content Creation",
                desc: "Engaging posts, reels, and visuals designed to capture attention.",
                icon: <Scissors className="w-10 h-10 text-gold" />
              },
              {
                title: "Account Management",
                desc: "We handle posting, scheduling, and daily account activity.",
                icon: <Users className="w-10 h-10 text-gold" />
              },
              {
                title: "Audience Engagement",
                desc: "We interact with your audience to build trust and loyalty.",
                icon: <MessageSquare className="w-10 h-10 text-gold" />
              },
              {
                title: "Data Optimization",
                desc: "We analyze data and improve content for better results.",
                icon: <BarChart3 className="w-10 h-10 text-gold" />
              }
            ].map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
              >
                <div className="mb-6">{sol.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{sol.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{sol.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* What You Get & Why Choose Us */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">What You Get</h2>
            <div className="space-y-6">
              {[
                "Content Calendar Planning",
                "Post & Reel Creation",
                "Hashtag Strategy",
                "Community Management",
                "Monthly Performance Reports"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="w-6 h-6 text-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">Why Choose Us</h2>
            <div className="space-y-6">
              {[
                "Proven strategies that deliver results",
                "Consistent brand growth approach",
                "Data-driven decision making",
                "Focus on real engagement, not fake metrics"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Zap className="w-6 h-6 text-gold fill-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Common Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">Common Questions</h2>
          <div className="space-y-4">
            {[
              {
                question: "How long does it take to see results?",
                answer: "Social media growth is a process. You can start seeing improvements within weeks, with stronger results over time."
              },
              {
                question: "Do you create content for us?",
                answer: "Yes, we handle content planning and creation tailored to your brand."
              },
              {
                question: "Which platforms do you manage?",
                answer: "We manage platforms like Instagram, Facebook, and others based on your business needs."
              },
              {
                question: "Will this help increase sales?",
                answer: "Yes, our strategy focuses on converting followers into customers through targeted content and engagement."
              }
            ].map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-lg hover:bg-gray-50 transition-colors">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="p-6 pt-0 text-muted-foreground leading-relaxed text-lg">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </motion.div>

        {/* Results Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[40px] mb-24 border border-gray-100 shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold mb-8">Results You Can Expect</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Higher engagement rates",
              "Consistent brand growth",
              "More qualified leads",
              "Better customer connection"
            ].map((item, i) => (
              <div key={i} className="p-6 bg-[#fafafa] rounded-2xl border border-gray-100">
                <Star className="w-8 h-8 text-gold mx-auto mb-4" />
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gold text-white p-12 md:p-20 rounded-[40px] text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Grow Your Social Media?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Take the first step towards building a loyal community and increasing your brand's reach.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-white text-gold hover:bg-white/90 rounded-full px-12 h-16 text-xl font-bold"
          >
            Contact Us
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

const TikTokAdsPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-[#ff0050]/10 text-[#ff0050] hover:bg-[#ff0050]/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            TikTok Ads
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Go Viral & Drive Sales with TikTok Ads</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            We create scroll-stopping TikTok ad campaigns that turn views into real customers and revenue.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-black hover:bg-black/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg"
          >
            Start Your Campaign
          </Button>
        </motion.div>

        {/* Pain Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[40px] mb-24 border border-gray-100 shadow-sm"
        >
          <h2 className="text-3xl font-bold mb-10 text-center">Facing These Issues with TikTok Ads?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Getting views but no conversions",
              "Don’t know what type of content works",
              "Wasting budget on the wrong audience",
              "Low engagement on ads",
              "Confused about TikTok ad strategy"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-4 bg-[#fafafa] p-6 rounded-2xl border border-gray-100">
                <AlertCircle className="w-5 h-5 text-[#ff0050] shrink-0" />
                <span className="font-medium text-gray-700">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Our TikTok Ads Strategy */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold mb-12 text-center font-sans">Our TikTok Ads Strategy</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Viral Content Creation",
                desc: "We create engaging, native TikTok-style videos that grab attention instantly.",
                icon: <Zap className="w-10 h-10 text-[#ff0050]" />
              },
              {
                title: "Smart Targeting",
                desc: "Reach the right audience based on behavior and interests.",
                icon: <Target className="w-10 h-10 text-[#00f2ea]" />
              },
              {
                title: "Creative Testing",
                desc: "We test multiple creatives to find winning ads fast.",
                icon: <Code2 className="w-10 h-10 text-gold" />
              },
              {
                title: "Scaling Winners",
                desc: "We scale high-performing ads to maximize ROI.",
                icon: <TrendingUp className="w-10 h-10 text-green-500" />
              }
            ].map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="mb-6 transform group-hover:scale-110 transition-transform">{sol.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{sol.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">{sol.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* What You Get & Results */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-black text-white p-12 rounded-[40px] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff0050]/20 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
            <h2 className="text-3xl font-bold mb-8 relative z-10">What You Get</h2>
            <div className="space-y-6 relative z-10">
              {[
                "TikTok Ad Account Setup",
                "Content Strategy & Script Ideas",
                "Video Ad Creation Guidance",
                "Campaign Setup & Optimization",
                "Performance Tracking & Reports"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#00f2ea]" />
                  <span className="text-lg font-medium opacity-90">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">Results You Can Expect</h2>
            <div className="space-y-6">
              {[
                "Higher engagement and reach",
                "More qualified leads",
                "Increased conversions",
                "Scalable ad performance"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Star className="w-6 h-6 text-gold fill-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">Common Questions</h2>
          <div className="space-y-4">
            {[
              {
                question: "Do TikTok ads really work for my business?",
                answer: "Yes, with the right creative strategy and targeting, TikTok ads can generate massive reach and conversions."
              },
              {
                question: "Do I need to create videos myself?",
                answer: "We guide you with scripts and ideas, or help you create high-converting ad creatives."
              },
              {
                question: "How much budget do I need?",
                answer: "We help you start with a test budget and scale based on performance."
              }
            ].map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-lg hover:bg-gray-50 transition-colors">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="p-6 pt-0 text-muted-foreground leading-relaxed text-lg">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-black to-[#1a1a1a] text-white p-12 md:p-20 rounded-[40px] text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#ff0050]/10 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#00f2ea]/10 blur-3xl translate-x-1/2 translate-y-1/2"></div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Ready to Scale with TikTok Ads?</h2>
          <p className="text-xl mb-10 opacity-80 max-w-2xl mx-auto relative z-10 font-medium">
            Join the viral movement. Let's create high-converting TikTok campaigns that drive real impact.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-[#ff0050] hover:bg-[#ff0050]/90 text-white rounded-full px-12 h-16 text-xl font-bold shadow-xl shadow-[#ff0050]/20 relative z-10"
          >
            Contact Us
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

const MetaAdsPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            Meta Ads
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Scale Your Business with High-Converting Meta Ads</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            Stop wasting money on ads that don’t convert. We create data-driven Facebook & Instagram campaigns that bring real results.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg shadow-gold/20"
          >
            Get Free Audit
          </Button>
        </motion.div>

        {/* Pain Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white p-12 rounded-[40px] mb-24"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-gold">Struggling with Your Ads?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Spending money but not getting sales",
              "Low conversion rates",
              "High cost per result",
              "Wrong audience targeting",
              "No clear strategy or scaling plan"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                <X className="w-5 h-5 text-red-500 shrink-0" />
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* How We Fix It */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold mb-12 text-center">How We Fix It</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Advanced Audience Targeting",
                desc: "We find and target the right audience that is ready to convert.",
                icon: <Target className="w-10 h-10 text-gold" />
              },
              {
                title: "High-Converting Ad Creatives",
                desc: "Scroll-stopping visuals and copy designed to drive action.",
                icon: <ImageIcon className="w-10 h-10 text-gold" />
              },
              {
                title: "Data-Driven Optimization",
                desc: "We continuously test and optimize campaigns for maximum ROI.",
                icon: <BarChart3 className="w-10 h-10 text-gold" />
              },
              {
                title: "Scaling Strategy",
                desc: "We scale winning campaigns to increase revenue efficiently.",
                icon: <TrendingUp className="w-10 h-10 text-gold" />
              }
            ].map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex gap-6 items-start"
              >
                <div className="shrink-0">{sol.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">{sol.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{sol.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* What You Get & Results */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">What You Get</h2>
            <div className="space-y-6">
              {[
                "Facebook & Instagram Ad Setup",
                "Campaign Strategy & Funnel Planning",
                "Creative Testing & Optimization",
                "Retargeting Campaigns",
                "Weekly Performance Reports"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="w-6 h-6 text-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">Results You Can Expect</h2>
            <div className="space-y-6">
              {[
                "Higher ROI on ad spend",
                "More qualified leads and sales",
                "Lower cost per acquisition",
                "Consistent business growth"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Zap className="w-6 h-6 text-gold fill-gold" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gold text-white p-12 md:p-20 rounded-[40px] text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Turn Ads Into Profit?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Take the first step towards scaling your business. Book a consultation and let's discuss your Meta Ads strategy.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-white text-gold hover:bg-white/90 rounded-full px-12 h-16 text-xl font-bold"
          >
            Contact Us
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

const DigitalMarketingPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            Digital Marketing
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Grow Your Business with Digital Marketing</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            We help you attract, engage, and convert your ideal audience with proven data-driven strategies.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg shadow-gold/20"
          >
            Get Started
          </Button>
        </motion.div>

        {/* Services Breakdown */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            {
              title: "Social Media Marketing",
              desc: "Grow your brand presence across all major platforms with engaging content and community management.",
              icon: <Megaphone className="w-10 h-10 text-gold" />
            },
            {
              title: "Paid Advertising",
              desc: "High-converting ad campaigns on Meta and TikTok designed for maximum ROI.",
              icon: <Target className="w-10 h-10 text-gold" />
            },
            {
              title: "SEO Optimization",
              desc: "Improve your search engine rankings and drive consistent organic traffic to your website.",
              icon: <TrendingUp className="w-10 h-10 text-gold" />
            }
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all h-full"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Features & CTA */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-black text-white p-12 rounded-[40px]"
          >
            <h2 className="text-3xl font-bold mb-8">Strategic Features</h2>
            <div className="space-y-6 text-lg">
              {[
                "Targeted Campaigns",
                "Analytics & Reporting",
                "Conversion Optimization",
                "Audience Research",
                "A/B Testing & Scaling"
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-gold" />
                  </div>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gold text-white p-12 rounded-[40px] flex flex-col items-center justify-center text-center"
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Scale Your Business?</h2>
            <p className="text-xl mb-10 opacity-90">Let's build a strategy that works for you.</p>
            <Button 
              onClick={() => {
                onNavigate('home');
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="bg-white text-gold hover:bg-white/90 rounded-full px-12 h-16 text-xl font-bold"
            >
              Contact Us
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const EcommerceSolutionsPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            E-commerce
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Build & Grow Your Online Store</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            From store setup to scaling sales, we handle everything for your eCommerce success in the digital marketplace.
          </p>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg shadow-gold/20"
          >
            Start Your Store
          </Button>
        </motion.div>

        {/* Services Breakdown */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            {
              title: "Store Setup",
              desc: "Professional Shopify and WooCommerce store setup with premium themes and essential apps.",
              icon: <Store className="w-10 h-10 text-gold" />
            },
            {
              title: "Conversion Optimization",
              desc: "Analyze and optimize your store's user journey to turn visitors into recurring customers.",
              icon: <Zap className="w-10 h-10 text-gold" />
            },
            {
              title: "Product & UX Design",
              desc: "Clean, user-focused design to improve shopping experience and build brand trust.",
              icon: <Layers className="w-10 h-10 text-gold" />
            }
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all h-full"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Features & CTA */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-black text-white p-12 rounded-[40px]"
          >
            <h2 className="text-3xl font-bold mb-8">E-commerce Features</h2>
            <div className="space-y-6 text-lg">
              {[
                "Mobile Optimized Experience",
                "Fast Loading Speed",
                "Secure Payment Integration",
                "Scalable Infrastructure",
                "Abandoned Cart Recovery"
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-gold" />
                  </div>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gold text-white p-12 rounded-[40px] flex flex-col items-center justify-center text-center"
          >
            <h2 className="text-4xl font-bold mb-6">Launch Your Business Today</h2>
            <p className="text-xl mb-10 opacity-90">Your high-converting online store is just one click away.</p>
            <Button 
              onClick={() => {
                onNavigate('home');
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="bg-white text-gold hover:bg-white/90 rounded-full px-12 h-16 text-xl font-bold"
            >
              Contact Us
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const WebsiteDevelopmentPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none uppercase tracking-widest font-bold text-xs">
            Web Development
          </Badge>
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Professional Website Development خدمات</h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            We build high-performing, scalable, and conversion-focused websites tailored to your business needs.
          </p>
          <Button 
            onClick={() => {
              onNavigate('consultation');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-lg shadow-gold/20"
          >
            Get a Free Consultation
          </Button>
        </motion.div>

        {/* Services Breakdown */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            {
              title: "Shopify Development",
              desc: "High-converting eCommerce stores optimized for sales and user experience.",
              icon: <ShoppingBag className="w-10 h-10 text-gold" />
            },
            {
              title: "WordPress Development",
              desc: "Flexible and scalable websites built for performance, SEO, and easy management.",
              icon: <Globe className="w-10 h-10 text-gold" />
            },
            {
              title: "Custom Web Solutions",
              desc: "Fully custom-built websites tailored to your unique business goals.",
              icon: <Layout className="w-10 h-10 text-gold" />
            }
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all h-full"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Features & Process */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-black text-white p-12 rounded-[40px]"
          >
            <h2 className="text-3xl font-bold mb-8">Premium Features</h2>
            <div className="space-y-6 text-lg">
              {[
                "Mobile Responsive Design",
                "Fast Loading Speed",
                "SEO Optimized Structure",
                "User-Friendly UI/UX",
                "Secure & Scalable Architecture"
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-gold" />
                  </div>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-8">Our Process</h2>
            <div className="space-y-8 relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-100" />
              {[
                "Requirement Analysis",
                "Design & Wireframing",
                "Development",
                "Testing & Optimization",
                "Launch & Support"
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-6 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-gold text-white flex items-center justify-center font-bold text-xl shrink-0">
                    {i + 1}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-bold mb-1">{s}</h3>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gold text-white p-12 md:p-20 rounded-[40px] text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Build Your Website?</h2>
          <Button 
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-white text-gold hover:bg-white/90 rounded-full px-12 h-16 text-xl font-bold"
          >
            Contact Us
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

const PrivacyPolicyPage = () => {
  return (
    <div className="pt-32 pb-24 bg-[#fafafa]">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge className="bg-gold/10 text-gold hover:bg-gold/20 mb-4 px-4 py-1 rounded-full border-none">
            Privacy
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl text-muted-foreground">Your privacy is important to us. Here is how we handle your data.</p>
        </motion.div>

        <div className="space-y-8">
          {[
            {
              title: "Information We Collect",
              content: "We collect personal information such as your name, email address, and phone number when you contact us, book a consultation, or use our services. We may also collect business-related data necessary for campaign management."
            },
            {
              title: "How We Use Information",
              content: "We use the collected information to provide and manage our services, communicate with you regarding your projects, send updates, and improve our overall marketing performance and user experience."
            },
            {
              title: "Data Protection",
              content: "We implement industry-standard security measures to ensure that your data is protected. We do not sell, trade, or share your personal information with third parties without your explicit consent, except as required by law."
            },
            {
              title: "Cookies",
              content: "Our website may use cookies to enhance your browsing experience, track website performance, and analyze traffic patterns. You can choose to disable cookies through your browser settings."
            },
            {
              title: "Contact Us",
              content: "If you have any questions or concerns regarding your privacy or how your data is handled, please feel free to contact us via email or WhatsApp. We are committed to resolving any privacy-related issues promptly."
            }
          ].map((section, i) => (
            <motion.section
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100"
            >
              <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            </motion.section>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-black text-white rounded-3xl p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-6">Have questions about your data?</h2>
            <Button 
              onClick={() => window.open('https://wa.me/923395200712', '_blank')}
              className="bg-gold hover:bg-gold/90 text-white rounded-full px-10 h-14 text-lg font-bold"
            >
              Contact Us
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const page = params.get('page');
    if (page && ['home', 'consultation', 'faq', 'about-us', 'partners-certs', 'privacy', 'terms', 'website-development', 'digital-marketing', 'ecommerce-solutions', 'meta-ads', 'tiktok-ads', 'social-media-management', 'creative-strategy', 'campaign-strategy', 'sales-strategy'].includes(page)) {
      setCurrentPage(page);
    }
  }, []);

  return (
    <div className="selection:bg-gold selection:text-white">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      
      {currentPage === 'home' ? (
        <>
          <Hero />
          <About />
          <Solutions onNavigate={setCurrentPage} />
          <WhyChooseUs />
          <ImageGenTool />
          <Pricing />
          <Testimonials />
          <Contact />
        </>
      ) : currentPage === 'consultation' ? (
        <ConsultationPage />
      ) : currentPage === 'about-us' ? (
        <AboutUsPage onNavigate={setCurrentPage} />
      ) : currentPage === 'partners-certs' ? (
        <PartnersCertsPage onNavigate={setCurrentPage} />
      ) : currentPage === 'privacy' ? (
        <PrivacyPolicyPage />
      ) : currentPage === 'terms' ? (
        <TermsOfServicePage />
      ) : currentPage === 'website-development' ? (
        <WebsiteDevelopmentPage onNavigate={setCurrentPage} />
      ) : currentPage === 'meta-ads' ? (
        <MetaAdsPage onNavigate={setCurrentPage} />
      ) : currentPage === 'tiktok-ads' ? (
        <TikTokAdsPage onNavigate={setCurrentPage} />
      ) : currentPage === 'campaign-strategy' ? (
        <CampaignStrategyPage onNavigate={setCurrentPage} />
      ) : currentPage === 'sales-strategy' ? (
        <SalesBoostingStrategyPage onNavigate={setCurrentPage} />
      ) : currentPage === 'creative-strategy' ? (
        <CreativeStrategyPage onNavigate={setCurrentPage} />
      ) : currentPage === 'social-media-management' ? (
        <SocialMediaManagementPage onNavigate={setCurrentPage} />
      ) : currentPage === 'digital-marketing' ? (
        <DigitalMarketingPage onNavigate={setCurrentPage} />
      ) : currentPage === 'ecommerce-solutions' ? (
        <EcommerceSolutionsPage onNavigate={setCurrentPage} />
      ) : (
        <FAQPage />
      )}
      
      <Footer onNavigate={setCurrentPage} />
      <WhatsAppContact />
    </div>
  );
}
