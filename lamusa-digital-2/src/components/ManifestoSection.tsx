import { motion } from 'motion/react';
import { Wallet, Building2, Users } from 'lucide-react';

export default function ManifestoSection() {
  return (
    <section id="manifesto" className="relative py-24 w-full flex flex-col justify-center bg-zinc-950 text-white px-6 md:px-12 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 max-w-3xl"
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-emerald-500 mb-4 font-display">Our Manifesto</h2>
          <h3 className="text-3xl md:text-5xl font-display font-black tracking-tight mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)]">
            Bridging the gap between those who save and those who build.
          </h3>
          <p className="text-lg text-zinc-400 leading-relaxed">
            We believe financial access is a fundamental right. Lamusa Digital Limited was born from a simple idea: community wealth can empower individual dreams. By creating a transparent ecosystem where thrift savings fuel low-interest loans, we empower students, single parents, and small businesses to thrive.
          </p>
        </motion.div>

        {/* Ecosystem Animation */}
        <div className="relative w-full max-w-4xl h-64 mt-8 flex items-center justify-between">
          
          {/* Top Line (Forward Flow: Deposits & Loans) */}
          <div className="absolute top-[40%] left-0 w-full h-[2px] bg-gradient-to-r from-zinc-800 via-emerald-500/30 to-zinc-800 z-0" />
          
          {/* Bottom Line (Return Flow: Repayments & Payouts) */}
          <div className="absolute top-[60%] left-0 w-full h-[2px] bg-gradient-to-r from-zinc-800 via-blue-500/30 to-zinc-800 z-0" />
          
          {/* Forward Particles (Green) */}
          <motion.div
            className="absolute top-[40%] w-2.5 h-2.5 bg-emerald-400 rounded-full shadow-[0_0_12px_#34d399] z-10 -translate-y-1/2"
            animate={{ left: ["15%", "45%"], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute top-[40%] w-2.5 h-2.5 bg-emerald-400 rounded-full shadow-[0_0_12px_#34d399] z-10 -translate-y-1/2"
            animate={{ left: ["55%", "85%"], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
          />

          {/* Return Particles (Blue) */}
          <motion.div
            className="absolute top-[60%] w-2.5 h-2.5 bg-blue-400 rounded-full shadow-[0_0_12px_#60a5fa] z-10 -translate-y-1/2"
            animate={{ left: ["85%", "55%"], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute top-[60%] w-2.5 h-2.5 bg-blue-400 rounded-full shadow-[0_0_12px_#60a5fa] z-10 -translate-y-1/2"
            animate={{ left: ["45%", "15%"], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
          />

          {/* Nodes */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-20 flex flex-col items-center w-32"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-zinc-900 border-2 border-zinc-700 flex items-center justify-center mb-4 shadow-xl">
              <Wallet className="w-8 h-8 text-zinc-300" />
            </div>
            <div className="text-center">
              <h4 className="font-semibold text-white">Thrift Community</h4>
              <p className="text-xs text-zinc-500 mt-1">Pooling Resources</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative z-20 flex flex-col items-center w-32"
          >
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(16,185,129,0.2)] backdrop-blur-sm">
              <Building2 className="w-10 h-10 text-emerald-400" />
            </div>
            <div className="text-center">
              <h4 className="font-semibold text-white text-lg">Lamusa Digital</h4>
              <p className="text-xs text-emerald-500/80 mt-1">The Bridge</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="relative z-20 flex flex-col items-center w-32"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-zinc-900 border-2 border-zinc-700 flex items-center justify-center mb-4 shadow-xl">
              <Users className="w-8 h-8 text-zinc-300" />
            </div>
            <div className="text-center">
              <h4 className="font-semibold text-white">Empowered Borrowers</h4>
              <p className="text-xs text-zinc-500 mt-1">SMEs & Students</p>
            </div>
          </motion.div>

        </div>
        
        {/* Legend */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center space-x-6 mt-12 text-sm text-zinc-400"
        >
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span>Deposits & Loans</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
            <span>Repayments & Payouts</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
