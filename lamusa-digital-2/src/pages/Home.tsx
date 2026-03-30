import { useState } from 'react';
import Navbar from '../components/Navbar';
import Section from '../components/Section';
import StatsSection from '../components/StatsSection';
import EducationSection from '../components/EducationSection';
import ManifestoSection from '../components/ManifestoSection';
import ThriftDetailsSection from '../components/ThriftDetailsSection';
import Chatbot from '../components/Chatbot';
import Modal from '../components/Modal';
import LoanCalculator from '../components/LoanCalculator';
import Footer from '../components/Footer';
import { Quote, CheckCircle2, Users, ShieldCheck, Globe } from 'lucide-react';

export default function Home() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const closeModal = () => setActiveModal(null);

  return (
    <div className="w-full bg-black overflow-x-hidden">
      <Navbar onApplyClick={() => setActiveModal('apply_choice')} />
      
      <Section
        id="home"
        title="Lamusa Digital"
        subtitle="Empowering Your Financial Future."
        description="Over ₦90 Million disbursed to empower small businesses, students, and single parents."
        bgImage="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2000&auto=format&fit=crop"
        primaryBtn="Calculate & Apply Loan"
        onPrimaryClick={() => setActiveModal('calculator')}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Secure & Transparent</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Our cooperative is built on trust. Every transaction is transparent and secured by industry-leading encryption.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Community Driven</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We are a cooperative. Our members are our owners. We grow together through shared success and support.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Financial Inclusion</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Reaching the unbanked and underbanked. We provide financial tools to those who need them most.
            </p>
          </div>
        </div>
      </div>

      <ManifestoSection />

      <Section
        id="loans"
        title="Low-Interest Loans"
        subtitle="Over ₦40 Million disbursed to those who need it most."
        description="Tailored financial assistance for small businesses, single parents, and students."
        bgImage="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2000&auto=format&fit=crop"
        primaryBtn="Calculate & Apply Loan"
        onPrimaryClick={() => setActiveModal('calculator')}
      />

      <div id="thrift" className="bg-zinc-950 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)]">Cooperative Thrift</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Join a community of savers and grow your wealth together. Over ₦50 Million disbursed to our saving community.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Daily Savings', desc: 'Perfect for daily income earners. Save small amounts every day.', icon: '₦', color: 'emerald' },
              { title: 'Weekly Savings', desc: 'Ideal for weekly wage earners and small business owners.', icon: '📅', color: 'blue' },
              { title: 'Monthly Savings', desc: 'Designed for salary earners to build long-term wealth.', icon: '🏦', color: 'purple' }
            ].map((plan, i) => (
              <div key={i} className="bg-zinc-900 border border-white/5 p-8 rounded-2xl hover:border-white/20 transition-all group">
                <div className="text-3xl mb-6">{plan.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4">{plan.title}</h3>
                <p className="text-zinc-400 text-sm mb-8 leading-relaxed">{plan.desc}</p>
                <button 
                  onClick={() => setActiveModal('join_thrift')}
                  className="w-full py-3 border border-white/10 rounded-xl text-sm font-semibold text-white hover:bg-white hover:text-black transition-all"
                >
                  Join Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ThriftDetailsSection onJoinClick={() => setActiveModal('join_thrift')} />

      <div id="impact" className="py-24 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-8 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)]">Making a Real Difference in Real Lives.</h2>
              <div className="space-y-6">
                {[
                  "Empowered 500+ small business owners with startup capital.",
                  "Supported 200+ students with educational grants and loans.",
                  "Provided emergency relief to 150+ single parents.",
                  "Built a community of 1,000+ active savers."
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    <p className="text-zinc-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-500/20 blur-3xl rounded-full" />
              <div className="relative bg-zinc-900 border border-white/10 p-12 rounded-3xl">
                <Quote className="w-12 h-12 text-emerald-500 mb-8 opacity-50" />
                <p className="text-2xl text-white font-medium italic mb-8 leading-relaxed">
                  "Lamusa Digital didn't just give me a loan; they gave me a future. My small bakery is now a thriving business thanks to their support."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-full" />
                  <div>
                    <h4 className="text-white font-bold">Amina Yusuf</h4>
                    <p className="text-zinc-500 text-sm">Bakery Owner, Lagos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EducationSection />

      <StatsSection />

      <Footer />

      <Chatbot />

      {/* Modals */}
      <Modal isOpen={activeModal === 'apply_choice'} onClose={closeModal} title="Choose an Option">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={() => setActiveModal('calculator')}
            className="p-6 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 rounded-xl text-left transition-colors group"
          >
            <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">Apply for a Loan</h4>
            <p className="text-sm text-zinc-400">Calculate your interest and apply for a low-interest loan.</p>
          </button>
          <button 
            onClick={() => setActiveModal('join_thrift')}
            className="p-6 bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 rounded-xl text-left transition-colors group"
          >
            <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">Join Thrift</h4>
            <p className="text-sm text-zinc-400">Join our Group of 8 cooperative savings program.</p>
          </button>
        </div>
      </Modal>

      <Modal isOpen={activeModal === 'calculator'} onClose={closeModal} title="Loan Calculator">
        <LoanCalculator />
      </Modal>

      <Modal isOpen={activeModal === 'join_thrift'} onClose={closeModal} title="Join Cooperative Thrift">
        <div className="space-y-4">
          <p className="text-zinc-400 text-sm">Start saving with our community today.</p>
          <input type="text" placeholder="Full Name" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500" />
          <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 appearance-none">
            <option value="">Select a Savings Plan</option>
            <option value="daily">Daily Savings</option>
            <option value="weekly">Weekly Savings</option>
            <option value="monthly">Monthly Savings</option>
          </select>
          <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors mt-4" onClick={closeModal}>
            Start Saving
          </button>
        </div>
      </Modal>

      <Modal isOpen={activeModal === 'thrift_plans'} onClose={closeModal} title="Thrift Plans">
        <div className="space-y-4">
          <div className="p-4 bg-black/50 border border-white/10 rounded-xl">
            <h4 className="font-semibold text-white mb-1">Daily Savings</h4>
            <p className="text-sm text-zinc-400">Perfect for daily income earners. Save small amounts every day.</p>
          </div>
          <div className="p-4 bg-black/50 border border-white/10 rounded-xl">
            <h4 className="font-semibold text-white mb-1">Weekly Savings</h4>
            <p className="text-sm text-zinc-400">Ideal for weekly wage earners and small business owners.</p>
          </div>
          <div className="p-4 bg-black/50 border border-white/10 rounded-xl">
            <h4 className="font-semibold text-white mb-1">Monthly Savings</h4>
            <p className="text-sm text-zinc-400">Designed for salary earners to build long-term wealth.</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}

