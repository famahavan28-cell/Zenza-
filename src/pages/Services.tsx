import { motion } from 'motion/react';
import { Shield, Droplets, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'locksmith',
    title: 'Locksmith',
    desc: 'Emergency lockout services, rekeying, and high-security lock installations.',
    icon: Shield,
    color: 'from-blue-500/20 to-blue-900/20',
    iconColor: 'text-blue-400',
    path: '/services/locksmith'
  },
  {
    id: 'plumbing',
    title: 'Plumbing',
    desc: 'Expert leak repairs, drain cleaning, and full plumbing system maintenance.',
    icon: Droplets,
    color: 'from-cyan-500/20 to-cyan-900/20',
    iconColor: 'text-cyan-400',
    path: '/services/plumbing'
  },
  {
    id: 'hvac',
    title: 'HVAC',
    desc: 'Heating and cooling solutions, AC repair, and furnace maintenance.',
    icon: Zap,
    color: 'from-yellow-500/20 to-yellow-900/20',
    iconColor: 'text-yellow-400',
    path: '/services/hvac'
  }
];

export default function Services() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">
            Our <span className="text-zinc-500">Expertise</span>
          </h1>
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
            Specialized solutions for your home and business. Professional, reliable, and available 24/7.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <Link to={service.path}>
                <div className={`h-full rounded-[2.5rem] bg-zinc-900 border border-white/5 overflow-hidden transition-all duration-500 hover:border-white/20 hover:-translate-y-2`}>
                  <div className="h-48 overflow-hidden relative flex items-center justify-center bg-zinc-950">
                    <motion.div
                      animate={{ 
                        y: [0, -10, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 4, 
                        ease: "easeInOut",
                        delay: i * 0.2
                      }}
                      className="relative z-10"
                    >
                      <service.icon className={`w-24 h-24 ${service.iconColor} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
                    </motion.div>
                    <div className={`absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-60`} />
                    
                    {/* Decorative rings */}
                    <div className="absolute w-32 h-32 border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
                    <div className="absolute w-40 h-40 border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                  </div>
                  
                  <div className="p-10 relative">
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    <div className="relative z-10">
                      <motion.div 
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: i * 0.5 }}
                        className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-white transition-all duration-500"
                      >
                        <service.icon className={`w-8 h-8 ${service.iconColor} group-hover:text-black transition-colors`} />
                      </motion.div>
                      <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                      <p className="text-zinc-500 mb-8 leading-relaxed">
                        {service.desc}
                      </p>
                      <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-widest group-hover:gap-4 transition-all">
                        Learn More <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
