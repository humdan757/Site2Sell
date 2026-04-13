/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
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
  Layout, 
  Video, 
  Target, 
  BarChart3, 
  Rocket,
  Send,
  X,
  Sparkles,
  Image as ImageIcon,
  Loader2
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

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
            <TrendingUp className="text-gold w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter">Site2<span className="text-gold">Sell</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#services" className="hover:text-gold transition-colors">Services</a>
          <a href="#about" className="hover:text-gold transition-colors">About</a>
          <a href="#pricing" className="hover:text-gold transition-colors">Pricing</a>
          <a href="#portfolio" className="hover:text-gold transition-colors">Results</a>
          <Button variant="default" className="bg-black text-white hover:bg-black/90 rounded-full px-6">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fafafa]">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 transform translate-x-1/4 z-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-gold/10 text-gold border-gold/20 hover:bg-gold/20 px-4 py-1">
              #1 Digital Marketing Agency in Pakistan
            </Badge>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8">
              We Don't Just Build Sites. <br />
              <span className="text-gold">We Build Sales.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
              Scale your business with high-converting Meta Ads, TikTok strategies, and premium E-commerce stores designed for the Pakistani market.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-black text-white hover:bg-black/90 rounded-full h-14 px-8 text-lg group">
                Book Your Free Strategy Call
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg">
                View Our Results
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
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square bg-muted rounded-3xl overflow-hidden">
              <img 
                src="https://picsum.photos/seed/agency/800/800" 
                alt="Agency Team" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-gold p-8 rounded-2xl shadow-xl hidden md:block">
              <div className="text-white text-center">
                <div className="text-5xl font-bold mb-1">8+</div>
                <div className="text-sm uppercase tracking-tighter">Years of Experience</div>
              </div>
            </div>
          </div>
          
          <div>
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
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold w-6 h-6 flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            
            <Button variant="link" className="text-gold p-0 h-auto text-lg font-bold group">
              Learn more about our process
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Meta Ads",
      desc: "Dominate Facebook & Instagram with laser-targeted campaigns that convert scrollers into buyers.",
      icon: <Facebook className="w-8 h-8" />,
      tag: "Performance"
    },
    {
      title: "TikTok Ads",
      desc: "Tap into the fastest-growing platform in Pakistan with viral-ready video ads and creative strategies.",
      icon: <Video className="w-8 h-8" />,
      tag: "Growth"
    },
    {
      title: "Google Ads",
      desc: "Be there when they search. High-intent PPC campaigns for lead generation and direct sales.",
      icon: <Target className="w-8 h-8" />,
      tag: "Search"
    },
    {
      title: "Shopify Development",
      desc: "Premium, fast-loading Shopify stores optimized for high conversion rates and mobile users.",
      icon: <Rocket className="w-8 h-8" />,
      tag: "E-commerce"
    },
    {
      title: "WordPress Web Dev",
      desc: "Custom corporate and e-commerce websites built for speed, SEO, and scalability.",
      icon: <Globe className="w-8 h-8" />,
      tag: "Web"
    },
    {
      title: "Social Media Management",
      desc: "Build a loyal community with consistent, high-quality content and active engagement.",
      icon: <MessageSquare className="w-8 h-8" />,
      tag: "Branding"
    },
    {
      title: "Video Editing",
      desc: "Professional ad creatives and social content designed to grab attention in the first 3 seconds.",
      icon: <Play className="w-8 h-8" />,
      tag: "Creative"
    },
    {
      title: "Sales Boost Strategy",
      desc: "A comprehensive audit and roadmap to identify leaks in your funnel and maximize ROI.",
      icon: <TrendingUp className="w-8 h-8" />,
      tag: "Strategy"
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0a0a0a] text-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Our Expertise.</h2>
          <p className="text-xl text-gray-400">
            Comprehensive digital solutions tailored for the Pakistani market to ensure your brand stands out and sells more.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all group"
            >
              <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <Badge variant="outline" className="mb-4 border-white/20 text-white/60">
                {s.tag}
              </Badge>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {s.desc}
              </p>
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
          <div>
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
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gold/5 rounded-full blur-3xl -z-10" />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="bg-black p-8 rounded-3xl text-white">
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Client Retention</div>
                </div>
                <div className="bg-gold p-8 rounded-3xl text-white">
                  <div className="text-4xl font-bold mb-2">24h</div>
                  <div className="text-sm text-white/80 uppercase tracking-widest">Response Time</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-muted p-8 rounded-3xl">
                  <div className="text-4xl font-bold mb-2">150+</div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest">Active Ads</div>
                </div>
                <div className="bg-black p-8 rounded-3xl text-white">
                  <div className="text-4xl font-bold mb-2">PKR 50M+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Revenue Generated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Starter Plan",
      price: "25,000",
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
      price: "55,000",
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
      price: "95,000",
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

  return (
    <section id="pricing" className="py-24 bg-[#fafafa]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Simple, Transparent <br /><span className="text-gold">Pricing.</span></h2>
          <p className="text-xl text-muted-foreground">
            No hidden fees. No long-term contracts. Just pure growth.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <Card key={i} className={`relative overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl ${p.popular ? 'border-gold scale-105 z-10' : 'border-transparent'}`}>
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
                <Button className={`w-full h-12 rounded-full font-bold ${p.popular ? 'bg-gold text-white hover:bg-gold/90' : 'bg-black text-white hover:bg-black/90'}`}>
                  {p.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Real Results. <br />Real Growth.</h2>
            <p className="text-xl text-gray-400">
              We've helped hundreds of brands scale from zero to millions in monthly revenue. Here's a glimpse of what we do.
            </p>
          </div>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8">
            View All Case Studies
          </Button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Fashion Brand Scaling",
              metric: "8.4x ROAS",
              desc: "Scaled a local clothing brand from PKR 200k to 5M monthly revenue in 4 months.",
              img: "https://picsum.photos/seed/fashion/800/500"
            },
            {
              title: "Tech Gadget Launch",
              metric: "1,200+ Orders",
              desc: "Generated massive buzz and sales for a new electronics store launch via TikTok Ads.",
              img: "https://picsum.photos/seed/tech/800/500"
            }
          ].map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <Button className="bg-white text-black hover:bg-white/90 rounded-full">
                    View Case Study
                  </Button>
                </div>
                <div className="absolute top-6 right-6 bg-gold text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  {item.metric}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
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
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">What Our Clients Say.</h2>
          <div className="flex justify-center gap-1 text-gold">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
          </div>
        </div>
        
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
            <Card key={i} className="bg-muted/30 border-none p-8 rounded-3xl">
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
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Let's Build <br />Something <span className="text-gold">Great.</span></h2>
            <p className="text-xl text-gray-400 mb-12">
              Ready to scale your business? Fill out the form or reach out directly via WhatsApp.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gold">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Call / WhatsApp</div>
                  <div className="text-xl font-bold">+92 300 1234567</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gold">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Email Us</div>
                  <div className="text-xl font-bold">hello@site2sell.pk</div>
                </div>
              </div>
            </div>
            
            <div className="mt-16 flex gap-4">
              <Button size="icon" variant="outline" className="w-12 h-12 rounded-xl border-white/10 hover:bg-white/10">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="outline" className="w-12 h-12 rounded-xl border-white/10 hover:bg-white/10">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="outline" className="w-12 h-12 rounded-xl border-white/10 hover:bg-white/10">
                <Linkedin className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          <Card className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest">Full Name</label>
                  <Input placeholder="John Doe" className="h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest">Email Address</label>
                  <Input placeholder="john@example.com" className="h-12 rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest">Phone Number</label>
                <Input placeholder="+92 300 0000000" className="h-12 rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest">Interested Service</label>
                <select className="w-full h-12 rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <option>Meta Ads</option>
                  <option>TikTok Ads</option>
                  <option>Shopify Development</option>
                  <option>Full Marketing Management</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest">Message</label>
                <Textarea placeholder="Tell us about your business goals..." className="min-h-[120px] rounded-xl" />
              </div>
              <Button className="w-full h-14 bg-black text-white hover:bg-black/90 rounded-xl text-lg font-bold">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/10 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold rounded flex items-center justify-center">
              <TrendingUp className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-display font-bold tracking-tighter">Site2<span className="text-gold">Sell</span></span>
          </div>
          
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Site2Sell Digital Marketing Agency. All rights reserved.
          </div>
          
          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Gemini Chatbot Component ---

const GeminiChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Hi! I\'m the Site2Sell AI assistant. How can I help you scale your business today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: `You are the AI assistant for Site2Sell, a premium digital marketing agency in Pakistan. Your goal is to help visitors understand our services (Meta Ads, TikTok Ads, Shopify Dev, etc.) and encourage them to book a strategy call. Be professional, helpful, and results-oriented. The user says: ${userMsg}` }] }
        ],
        config: {
          systemInstruction: "You are a professional marketing consultant for Site2Sell agency. You are helpful, concise, and focused on business growth in Pakistan.",
        }
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || "I'm sorry, I couldn't process that. Please try again." }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting right now. Please reach out to us via WhatsApp for immediate assistance!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white border shadow-2xl rounded-3xl w-[350px] md:w-[400px] h-[500px] flex flex-col overflow-hidden mb-4"
          >
            <div className="bg-black p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-bold text-sm">Site2Sell AI</div>
                  <div className="text-[10px] text-gold uppercase tracking-widest">Online</div>
                </div>
              </div>
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/10" onClick={() => setIsOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-gold text-white rounded-tr-none' : 'bg-muted text-foreground rounded-tl-none'}`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-muted p-3 rounded-2xl rounded-tl-none">
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            
            <div className="p-4 border-t flex gap-2">
              <Input 
                placeholder="Type your message..." 
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="rounded-full"
              />
              <Button size="icon" className="bg-black text-white rounded-full shrink-0" onClick={handleSend}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <Button 
        size="lg" 
        className="w-16 h-16 rounded-full bg-black text-white shadow-2xl hover:bg-black/90 group relative"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MessageSquare className="w-8 h-8 group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full border-2 border-white animate-pulse" />
      </Button>
    </div>
  );
};

// --- Image Generation Tool Component ---

const ImageGenTool = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateImage = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
            imageSize: size
          }
        }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error("Image Gen Error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-24 bg-gold/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gold/10">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gold/10 text-gold border-gold/20">AI Creative Studio</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Visualize Your Brand.</h2>
            <p className="text-muted-foreground">Try our AI-powered creative tool to generate high-quality ad concepts instantly.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest">Ad Concept Prompt</label>
                <Textarea 
                  placeholder="e.g. A luxury watch on a marble table with soft golden lighting, premium aesthetic, high resolution..." 
                  className="min-h-[150px] rounded-2xl border-2 focus:border-gold transition-colors"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest">Resolution</label>
                <div className="flex gap-2">
                  {(['1K', '2K', '4K'] as const).map((s) => (
                    <Button 
                      key={s} 
                      variant={size === s ? 'default' : 'outline'} 
                      className={`flex-1 rounded-xl ${size === s ? 'bg-gold hover:bg-gold/90' : ''}`}
                      onClick={() => setSize(s)}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
              
              <Button 
                className="w-full h-14 bg-black text-white hover:bg-black/90 rounded-2xl text-lg font-bold group"
                onClick={generateImage}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Magic...
                  </>
                ) : (
                  <>
                    <ImageIcon className="mr-2 h-5 w-5" />
                    Generate Ad Concept
                  </>
                )}
              </Button>
            </div>
            
            <div className="aspect-video bg-muted rounded-3xl overflow-hidden flex items-center justify-center relative border-2 border-dashed border-muted-foreground/20">
              {generatedImage ? (
                <img src={generatedImage} alt="Generated Concept" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="text-center p-8">
                  <Sparkles className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground/60 text-sm">Your AI-generated ad concept will appear here.</p>
                </div>
              )}
              {isGenerating && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <Loader2 className="w-10 h-10 animate-spin text-gold mx-auto mb-4" />
                    <p className="font-bold text-black">Creating your vision...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="selection:bg-gold selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <ImageGenTool />
      <Pricing />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
      <GeminiChat />
    </div>
  );
}
