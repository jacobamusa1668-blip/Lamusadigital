import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Home, Activity, CreditCard, PiggyBank, Plus } from 'lucide-react';
import Modal from '../components/Modal';
import LoanCalculator from '../components/LoanCalculator';

export default function ClientDashboard() {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  const [activities, setActivities] = useState<any[]>([]);
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [isThriftModalOpen, setIsThriftModalOpen] = useState(false);
  const [thriftPlan, setThriftPlan] = useState('');
  const [thriftAmount, setThriftAmount] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (user.role === 'admin') {
      navigate('/admin');
      return;
    }

    fetchActivities();
  }, [user, navigate, token]);

  const fetchActivities = async () => {
    try {
      const res = await fetch('/api/client/activities', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setActivities(data.activities);
      }
    } catch (err) {
      console.error('Failed to fetch activities');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleJoinThrift = async () => {
    if (!thriftPlan || !thriftAmount) return;
    
    try {
      const res = await fetch('/api/client/join-thrift', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ plan: thriftPlan, amount: thriftAmount })
      });
      
      if (res.ok) {
        setIsThriftModalOpen(false);
        setThriftPlan('');
        setThriftAmount('');
        fetchActivities();
      }
    } catch (err) {
      console.error('Failed to join thrift');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/10 p-6 flex flex-col">
        <div className="mb-8">
          <h2 className="text-xl font-display font-black tracking-widest uppercase bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]">
            Lamusa Portal
          </h2>
          <p className="text-sm text-zinc-400 mt-1">Welcome, {user.name}</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          <Link to="/" className="flex items-center px-4 py-3 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            <Home className="w-5 h-5 mr-3" /> Home Page
          </Link>
          <div className="flex items-center px-4 py-3 text-emerald-400 bg-emerald-500/10 rounded-lg">
            <Activity className="w-5 h-5 mr-3" /> My Dashboard
          </div>
        </nav>
        
        <button onClick={handleLogout} className="flex items-center px-4 py-3 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors mt-auto">
          <LogOut className="w-5 h-5 mr-3" /> Sign Out
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-display font-black tracking-tight text-white drop-shadow-md">Dashboard</h1>
            <div className="flex space-x-4">
              <button 
                onClick={() => setIsLoanModalOpen(true)}
                className="flex items-center px-4 py-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 rounded-lg transition-colors"
              >
                <CreditCard className="w-4 h-4 mr-2" /> Apply for Loan
              </button>
              <button 
                onClick={() => setIsThriftModalOpen(true)}
                className="flex items-center px-4 py-2 bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 rounded-lg transition-colors"
              >
                <PiggyBank className="w-4 h-4 mr-2" /> Join Thrift
              </button>
            </div>
          </div>

          <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
            
            {activities.length === 0 ? (
              <div className="text-center py-12 text-zinc-500">
                <Activity className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No activities yet. Apply for a loan or join a thrift to get started.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 bg-black/50 border border-white/5 rounded-xl">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${activity.type === 'loan' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        {activity.type === 'loan' ? <CreditCard className="w-5 h-5" /> : <PiggyBank className="w-5 h-5" />}
                      </div>
                      <div>
                        <h4 className="font-medium capitalize">{activity.type} Application</h4>
                        <p className="text-sm text-zinc-400">
                          {new Date(activity.createdAt).toLocaleDateString()} • 
                          {activity.type === 'loan' 
                            ? ` ₦${activity.details.amount.toLocaleString()} (${activity.details.type}) - Interest: ₦${activity.details.interest?.toLocaleString()} - Total: ₦${activity.details.totalRepayment?.toLocaleString()}`
                            : ` ${activity.details.plan} Plan - ₦${Number(activity.details.amount).toLocaleString()}`
                          }
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        activity.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 
                        activity.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : 
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {activity.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={isLoanModalOpen} onClose={() => setIsLoanModalOpen(false)} title="Apply for Loan">
        <div className="mb-4 text-sm text-zinc-400">
          Use the calculator to determine your terms and submit your application.
        </div>
        <LoanCalculator onSubmit={(data) => {
          fetch('/api/client/apply-loan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify(data)
          }).then(() => {
            setIsLoanModalOpen(false);
            fetchActivities();
          }).catch((err) => {
            console.error('Failed to apply for loan', err);
          });
        }} />
      </Modal>

      <Modal isOpen={isThriftModalOpen} onClose={() => setIsThriftModalOpen(false)} title="Join Cooperative Thrift">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Savings Plan</label>
            <select 
              value={thriftPlan}
              onChange={(e) => setThriftPlan(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 appearance-none"
            >
              <option value="">Select a Plan</option>
              <option value="Daily">Daily Savings</option>
              <option value="Weekly">Weekly Savings</option>
              <option value="Monthly">Monthly Savings</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Amount (₦)</label>
            <input 
              type="number" 
              value={thriftAmount}
              onChange={(e) => setThriftAmount(e.target.value)}
              placeholder="e.g. 5000"
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button 
            onClick={handleJoinThrift}
            disabled={!thriftPlan || !thriftAmount}
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors mt-4"
          >
            Start Saving
          </button>
        </div>
      </Modal>
    </div>
  );
}
