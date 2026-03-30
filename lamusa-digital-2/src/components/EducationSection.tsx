import { motion } from 'motion/react';
import { BookOpen, TrendingUp, ShieldCheck } from 'lucide-react';

export default function EducationSection() {
  const articles = [
    {
      icon: <TrendingUp className="w-6 h-6 text-emerald-400" />,
      title: "Smart Borrowing",
      description: "Learn how to leverage low-interest loans to scale your small business effectively without falling into debt traps."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      title: "The Power of Thrift",
      description: "Discover how cooperative saving builds discipline and provides a safety net for unexpected expenses."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-emerald-400" />,
      title: "Financial Literacy 101",
      description: "Master the basics of budgeting, saving, and investing to secure a better financial future for your family."
    }
  ];

  return (
    <section id="education" className="relative py-24 w-full flex flex-col justify-center bg-zinc-950 text-white px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)]">Learn with Lamusa</h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            We believe in empowering our community not just with funds, but with the knowledge to sustain and grow their wealth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="p-8 rounded-2xl bg-zinc-900 border border-white/5 hover:border-emerald-500/30 hover:bg-zinc-800/50 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {article.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{article.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {article.description}
              </p>
              <div className="mt-6 text-emerald-400 text-sm font-medium flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                Read Article <span className="ml-2">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
