import { motion } from 'motion/react';

interface SectionProps {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  primaryBtn?: string;
  secondaryBtn?: string;
  bgImage: string;
  darkText?: boolean;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export default function Section({
  id,
  title,
  subtitle,
  description,
  primaryBtn,
  secondaryBtn,
  bgImage,
  darkText = false,
  onPrimaryClick,
  onSecondaryClick,
}: SectionProps) {
  const textColor = darkText ? 'text-gray-900' : 'text-white';
  const btnPrimary = darkText
    ? 'bg-gray-900 text-white hover:bg-gray-800'
    : 'bg-white text-gray-900 hover:bg-gray-200';
  const btnSecondary = darkText
    ? 'bg-white/50 backdrop-blur-sm text-gray-900 hover:bg-white/70'
    : 'bg-black/50 backdrop-blur-sm text-white hover:bg-black/70';

  return (
    <section
      id={id}
      className="relative min-h-[80vh] w-full flex flex-col justify-center overflow-hidden py-24"
    >
      {/* Background Image with Scale Animation */}
      <motion.div 
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <img
          src={bgImage}
          alt={title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Subtle overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Content */}
      <div className={`relative z-10 flex flex-col items-center px-4 text-center ${textColor} mb-12`}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-8xl font-display font-black tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-emerald-200 to-emerald-500 drop-shadow-[0_0_30px_rgba(16,185,129,0.4)]"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl font-medium max-w-3xl drop-shadow-md"
        >
          {subtitle}
        </motion.p>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-base md:text-lg mt-6 max-w-2xl opacity-90 drop-shadow-md leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>

      {/* Buttons */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
        {primaryBtn && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.button
              onClick={onPrimaryClick}
              animate={{ 
                boxShadow: ['0px 0px 0px rgba(255,255,255,0)', '0px 0px 20px rgba(255,255,255,0.5)', '0px 0px 0px rgba(255,255,255,0)'] 
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full sm:w-64 py-3.5 rounded-lg text-sm font-semibold transition-all ${btnPrimary}`}
            >
              {primaryBtn}
            </motion.button>
          </motion.div>
        )}
        {secondaryBtn && (
          <motion.button
            onClick={onSecondaryClick}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full sm:w-64 py-3.5 rounded-lg text-sm font-semibold transition-all shadow-lg ${btnSecondary}`}
          >
            {secondaryBtn}
          </motion.button>
        )}
      </div>
    </section>
  );
}
