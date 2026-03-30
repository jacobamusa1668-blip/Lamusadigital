import { motion } from 'motion/react';

export default function StatsSection() {
  return (
    <section id="stats" className="relative py-24 w-full flex flex-col justify-center overflow-hidden bg-zinc-900 text-white">
      <div className="absolute inset-0 w-full h-full z-0 opacity-30">
        <img
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop"
          alt="Impact"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 flex flex-col justify-center max-w-6xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)]">Our Impact</h2>
          <p className="text-lg text-zinc-300 max-w-2xl mx-auto">
            Since our inception last year, we've been committed to financial growth and empowering our community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="text-5xl md:text-6xl font-display font-black mb-3 bg-clip-text text-transparent bg-gradient-to-br from-emerald-300 to-emerald-600 drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">₦50M+</div>
            <div className="text-sm font-medium text-zinc-300 uppercase tracking-widest mb-2">Thrift Disbursed</div>
            <div className="text-sm text-zinc-400">To participants actively growing their savings.</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="text-5xl md:text-6xl font-display font-black mb-3 bg-clip-text text-transparent bg-gradient-to-br from-emerald-300 to-emerald-600 drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">₦40M+</div>
            <div className="text-sm font-medium text-zinc-300 uppercase tracking-widest mb-2">Loans Granted</div>
            <div className="text-sm text-zinc-400">Assisting small businesses, single parents, and students.</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="text-5xl md:text-6xl font-display font-black mb-3 bg-clip-text text-transparent bg-gradient-to-br from-emerald-300 to-emerald-600 drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">Low</div>
            <div className="text-sm font-medium text-zinc-300 uppercase tracking-widest mb-2">Interest Rates</div>
            <div className="text-sm text-zinc-400">Making financial assistance accessible and fair for everyone.</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
