import { motion } from 'motion/react';
import { useParams, Navigate } from 'react-router-dom';
import { Shield, Droplets, Zap, CheckCircle, Clock, Star, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import AnimatedButton from '@/components/AnimatedButton';
import StickyCallButton from '@/components/StickyCallButton';

const serviceData = {
  locksmith: {
    id: 'locksmith',
    title: 'Professional Locksmith',
    desc: 'Elite security solutions for your home, office, and vehicle. Our master locksmiths are equipped with the latest technology to handle any lock or key situation with precision.',
    phone: '+18005550199',
    icon: Shield,
    color: 'text-blue-400',
    features: ['Emergency Lockout', 'Rekeying Services', 'Smart Lock Install', 'Car Key Replacement']
  },
  plumbing: {
    id: 'plumbing',
    title: 'Expert Plumbing',
    desc: 'Comprehensive plumbing services delivered by licensed professionals. From minor leaks to major installations, we ensure your water systems run flawlessly.',
    phone: '+17657035911',
    icon: Droplets,
    color: 'text-cyan-400',
    features: ['Leak Detection', 'Drain Cleaning', 'Water Heater Repair', 'Pipe Installation']
  },
  hvac: {
    id: 'hvac',
    title: 'Premium HVAC',
    desc: 'Maintain the perfect climate in your space with our premium HVAC services. We specialize in energy-efficient heating and cooling systems for year-round comfort.',
    phone: '+12568152153',
    icon: Zap,
    color: 'text-yellow-400',
    features: ['AC Maintenance', 'Heating Repair', 'Air Quality Control', 'System Upgrades']
  }
};

export default function ServiceLanding() {
  const { id } = useParams<{ id: string }>();
  const service = serviceData[id as keyof typeof serviceData];

  if (!service) return <Navigate to="/services" />;

  return (
    <div className="relative">
      {/* Hero Section Banner */}
      <section className="relative min-h-[70vh] flex items-center px-6 pt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8 relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex p-4 rounded-2xl bg-white/5 border border-white/10"
            >
              <service.icon className={`w-12 h-12 ${service.color}`} />
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              {service.title.split(' ')[0]} <br />
              <span className="text-zinc-500">{service.title.split(' ')[1]}</span>
            </h1>
            <p className="text-zinc-400 text-xl max-w-lg leading-relaxed">
              {service.desc}
            </p>
            <div className="flex flex-wrap gap-4">
              <AnimatedButton phone={service.phone} label="Emergency Call" />
              <AnimatedButton phone={service.phone} label="Get Quote" variant="outline" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative h-[500px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-zinc-900/50 flex items-center justify-center group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
            
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 5, 
                ease: "easeInOut" 
              }}
              className="relative z-10"
            >
              <service.icon className={cn("w-48 h-48", service.color, "drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]")} />
            </motion.div>

            {/* Decorative background elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-80 h-80 border border-white/5 rounded-full"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute w-64 h-64 border border-white/10 rounded-[3rem]"
            />
            
            {/* Floating Icons for Service */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 right-10 p-4 rounded-xl bg-zinc-900/80 backdrop-blur-md border border-white/10"
            >
              <service.icon className={`w-8 h-8 ${service.color}`} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold uppercase tracking-tight">Why Choose Our {service.id} Services?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-zinc-300">
                    <CheckCircle className={`w-6 h-6 ${service.color}`} />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 pt-8">
                <AnimatedButton phone={service.phone} label="Call Now" className="w-full sm:w-auto" />
                <AnimatedButton phone={service.phone} label="Get Quote" variant="secondary" className="w-full sm:w-auto" />
                <AnimatedButton phone={service.phone} label="Emergency" variant="outline" className="w-full sm:w-auto" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5 text-center">
                  <Star className="w-8 h-8 text-yellow-500 mx-auto mb-4" />
                  <div className="text-3xl font-black">4.9/5</div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Rating</div>
                </div>
                <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5 text-center">
                  <Clock className="w-8 h-8 text-green-500 mx-auto mb-4" />
                  <div className="text-3xl font-black">24/7</div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Support</div>
                </div>
              </div>
              <div className="pt-8 space-y-4">
                <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5 text-center">
                  <Shield className="w-8 h-8 text-blue-500 mx-auto mb-4" />
                  <div className="text-3xl font-black">100%</div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Insured</div>
                </div>
                <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5 text-center">
                  <Phone className="w-8 h-8 text-purple-500 mx-auto mb-4" />
                  <div className="text-3xl font-black">FAST</div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Response</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StickyCallButton phone={service.phone} />
    </div>
  );
}
