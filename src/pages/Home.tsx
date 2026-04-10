import { motion } from 'motion/react';
import { Shield, Droplets, Zap, ArrowRight, Star, Clock, CheckCircle, Users, Phone, ShieldCheck } from 'lucide-react';
import AnimatedButton from '@/components/AnimatedButton';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section (Banner) */}
      <section className="relative min-h-[90vh] flex items-center px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available 24/7 for Emergency Calls
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none uppercase">
              Premium <br />
              <span className="text-zinc-500">Service</span> <br />
              Solutions
            </h1>
            <p className="text-zinc-400 text-xl max-w-lg leading-relaxed">
              ZenzaCalls provides elite locksmith, plumbing, and HVAC services. 
              Professional expertise delivered with speed and precision.
            </p>
            <div className="flex flex-wrap gap-4">
              <AnimatedButton phone="+17657035911" label="Emergency Call" />
              <Link to="/services">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full border border-white/20 font-bold hover:bg-white/5 transition-colors flex items-center gap-2"
                >
                  View Services <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Right Side: Large White Moving Icon */}
          <div className="relative hidden lg:flex h-[600px] items-center justify-center">
            <motion.div
              animate={{ 
                y: [0, -30, 0],
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 6, 
                ease: "easeInOut" 
              }}
              className="relative z-10"
            >
              <ShieldCheck className="w-64 h-64 text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.3)]" />
            </motion.div>

            {/* Decorative background elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="w-[500px] h-[500px] border border-white/5 rounded-full"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-[350px] h-[350px] border border-white/10 rounded-full"
              />
              <div className="absolute w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Quick Links Section */}
      <section className="py-24 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Our Core Services</h2>
            <div className="w-20 h-1 bg-white mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Locksmith", icon: Shield, path: "/services/locksmith", color: "text-blue-400" },
              { title: "Plumbing", icon: Droplets, path: "/services/plumbing", color: "text-cyan-400" },
              { title: "HVAC", icon: Zap, path: "/services/hvac", color: "text-yellow-400" }
            ].map((service, i) => (
              <Link key={i} to={service.path}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="p-10 rounded-[2.5rem] bg-zinc-900 border border-white/5 hover:border-white/20 transition-all text-center group"
                >
                  <service.icon className={cn("w-16 h-16 mx-auto mb-6 transition-transform group-hover:scale-110", service.color)} />
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-zinc-500 text-sm mb-6">Professional {service.title.toLowerCase()} solutions available 24/7.</p>
                  <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Fast Response", desc: "We arrive within 30 minutes for emergencies.", icon: Clock },
              { title: "Certified Pros", desc: "All our technicians are fully licensed and insured.", icon: ShieldCheck },
              { title: "Fair Pricing", desc: "Transparent quotes with no hidden fees.", icon: Star }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-3xl bg-zinc-900 border border-white/5 hover:border-white/20 transition-colors group"
              >
                <feature.icon className="w-10 h-10 text-white mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-zinc-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trust & Stats Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Satisfied Clients", value: "15k+", icon: Users },
              { label: "Expert Techs", value: "120+", icon: Award },
              { label: "Cities Covered", value: "45+", icon: Globe },
              { label: "Years Experience", value: "12+", icon: Calendar }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center"
              >
                <div className="text-4xl font-black mb-2">{stat.value}</div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final CTA Section */}
      <section className="py-24 px-6 bg-zinc-900 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Ready for <span className="text-zinc-500">Expert Help?</span></h2>
          <p className="text-zinc-400 text-lg">
            Don't wait for the problem to get worse. Our team is ready to assist you right now.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <AnimatedButton phone="+17657035911" label="Call Now: +17657035911" className="w-full sm:w-auto text-xl py-6 px-12" />
            <div className="flex items-center gap-4 text-zinc-500">
              <Phone className="w-6 h-6 animate-bounce" />
              <span className="font-bold uppercase tracking-widest text-sm">Emergency Dispatch Active</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Award, Globe, Calendar } from 'lucide-react';
