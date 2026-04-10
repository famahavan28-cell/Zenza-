import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import AnimatedButton from '@/components/AnimatedButton';

export default function Contact() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">
            Get In <span className="text-zinc-500">Touch</span>
          </h1>
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
            Need immediate assistance? Our team is standing by 24/7 to help you with any emergency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Phone, title: "Phone", detail: "+1 (765) 703-5911" },
                { icon: Mail, title: "Email", detail: "support@zenzacalls.online" },
                { icon: MapPin, title: "Location", detail: "Worldwide Support" },
                { icon: Clock, title: "Hours", detail: "24/7 Emergency" }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
                  <item.icon className="w-6 h-6 text-white mb-4" />
                  <h4 className="text-zinc-500 text-xs uppercase tracking-widest mb-1">{item.title}</h4>
                  <p className="font-bold">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="p-10 rounded-[2rem] bg-zinc-900 border border-white/5 space-y-6">
              <h3 className="text-2xl font-bold uppercase">Emergency Hotline</h3>
              <p className="text-zinc-400">
                For immediate dispatch, please use our emergency line. 
                Average response time is under 30 minutes.
              </p>
              <AnimatedButton phone="+17657035911" label="Call Emergency Line" className="w-full" />
            </div>
          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-[2rem] p-10">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Name</label>
                  <input type="text" className="w-full bg-bg-dark border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Email</label>
                  <input type="email" className="w-full bg-bg-dark border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Service</label>
                <select className="w-full bg-bg-dark border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-colors appearance-none">
                  <option>Locksmith</option>
                  <option>Plumbing</option>
                  <option>HVAC</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Message</label>
                <textarea rows={4} className="w-full bg-bg-dark border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-colors" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors uppercase tracking-widest">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
