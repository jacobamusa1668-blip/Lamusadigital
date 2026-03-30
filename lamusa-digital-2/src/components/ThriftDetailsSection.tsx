import { motion } from 'motion/react';
import { Users, ShieldCheck, ArrowRight, Wallet, BadgePercent } from 'lucide-react';

interface ThriftDetailsSectionProps {
  onJoinClick: () => void;
}

export default function ThriftDetailsSection({ onJoinClick }: ThriftDetailsSectionProps) {
  return (
    <section id="thrift-details" className="relative py-24 w-full flex flex-col justify-center bg-zinc-950 text-white px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-sm font-bold tracking-widest uppercase text-emerald-500 mb-4 font-display">The Group of 8 Model</h2>
            <h3 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)]">
              Save together. <br className="hidden md:block" /> Grow together.
            </h3>
            <p className="text-lg text-zinc-400 leading-relaxed">
              Our flagship cooperative thrift program is designed for maximum transparency and mutual benefit. Join a dedicated group of 8 participants for an 8-month cycle and achieve your financial goals faster.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                <Wallet className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-1">₦500 Daily Contribution</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">Each participant contributes just ₦500 daily, generating a powerful monthly pool of ₦120,000 for the group.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-1">₦118,000 Monthly Payout</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">Every month, one participant receives a bulk payout of ₦118,000. A minimal ₦2,000 is reserved for administrative fees.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                <BadgePercent className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-1">Exclusive Loan Offers</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">Active thrift participants unlock special opportunities for low-interest loans, giving you even more financial leverage.</p>
              </div>
            </div>
          </div>

          <motion.button
            onClick={onJoinClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 px-8 py-4 bg-emerald-500 text-black font-bold rounded-xl flex items-center space-x-2 hover:bg-emerald-400 transition-colors"
          >
            <span>Join the Group of 8 Thrift</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Right Content - Visual Representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[400px] md:h-[500px] flex items-center justify-center"
        >
          {/* Central Payout Node */}
          <div className="relative z-20 w-48 h-48 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center justify-center backdrop-blur-md shadow-[0_0_40px_rgba(16,185,129,0.15)]">
            <span className="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-1">Monthly Payout</span>
            <span className="text-3xl font-bold text-white">₦118k</span>
            <span className="text-xs text-zinc-500 mt-2">+ ₦2k Admin Fee</span>
          </div>

          {/* 8 Participants Circle */}
          {[...Array(8)].map((_, i) => {
            const angle = (i * 360) / 8;
            const radius = 140; // distance from center
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <motion.div
                key={i}
                className="absolute z-10 w-14 h-14 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center shadow-lg"
                initial={{ x: 0, y: 0, opacity: 0 }}
                whileInView={{ x, y, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 + (i * 0.1), type: "spring" }}
              >
                <Users className="w-6 h-6 text-zinc-400" />
                {/* Connecting line to center */}
                <motion.div 
                  className="absolute w-1 h-full bg-gradient-to-b from-emerald-500/50 to-transparent origin-top"
                  style={{ 
                    height: radius - 40,
                    transform: `rotate(${angle + 90}deg)`,
                    top: '50%',
                    left: '50%',
                    marginTop: -2,
                    marginLeft: -2
                  }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: 1 + (i * 0.1) }}
                />
              </motion.div>
            );
          })}

          {/* Background decorative rings */}
          <div className="absolute inset-0 border border-white/5 rounded-full scale-[0.6]" />
          <div className="absolute inset-0 border border-white/5 rounded-full scale-[0.8]" />
          <div className="absolute inset-0 border border-white/5 rounded-full scale-[1]" />
        </motion.div>

      </div>
    </section>
  );
}
