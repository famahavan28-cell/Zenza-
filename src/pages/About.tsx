import { motion } from 'motion/react';
import { Shield, Users, Globe, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">
            Our <span className="text-zinc-500">Story</span>
          </h1>
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
            ZenzaCalls was founded on the principle of providing elite service with absolute transparency. 
            We've grown from a local team to a premier service network.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            { icon: Shield, title: "Trust", desc: "Built on years of reliable service." },
            { icon: Users, title: "Expertise", desc: "Only the best technicians join our team." },
            { icon: Globe, title: "Coverage", desc: "Expanding to serve more communities." },
            { icon: Award, title: "Quality", desc: "Premium results guaranteed every time." }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-zinc-900 border border-white/5 text-center">
              <item.icon className="w-12 h-12 text-white mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-zinc-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[3rem] overflow-hidden relative h-[500px] bg-zinc-900/50 border border-white/5 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
          
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 8, 
              ease: "easeInOut" 
            }}
            className="opacity-20"
          >
            <Shield className="w-96 h-96 text-white" />
          </motion.div>

          <div className="absolute inset-0 flex items-center justify-center bg-bg-dark/40 backdrop-blur-sm">
            <div className="text-center p-12 max-w-2xl">
              <h2 className="text-4xl font-bold mb-6 uppercase">Driven by Excellence</h2>
              <p className="text-zinc-200 text-lg">
                Every call we take is an opportunity to prove our commitment to quality. 
                Whether it's a simple lock change or a complex HVAC installation, 
                we bring the same level of professionalism to every task.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
