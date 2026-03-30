import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Home, Users, Activity, ChevronRight, ArrowLeft } from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  const [clients, setClients] = useState<any[]>([]);
  const [selectedClient, setSelectedClient] = useState<any | null>(null);
  const [clientActivities, setClientActivities] = useState<any[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (user.role !== 'admin') {
      navigate('/dashboard');
      return;
    }

    fetchClients();
  }, [user, navigate, token]);

  const fetchClients = async () => {
    try {
      const res = await fetch('/api/admin/clients', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setClients(data.clients);
      }
    } catch (err) {
      console.error('Failed to fetch clients');
    }
  };

  const fetchClientActivities = async (clientId: number) => {
    try {
      const res = await fetch(`/api/admin/client/${clientId}/activities`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setClientActivities(data.activities);
      }
    } catch (err) {
      console.error('Failed to fetch client activities');
    }
  };

  const handleSelectClient = (client: any) => {
    setSelectedClient(client);
    fetchClientActivities(client.id);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/10 p-6 flex flex-col">
        <div className="mb-8">
          <h2 className="text-xl font-display font-black tracking-widest uppercase bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(239,68,68,0.3)]">
            Admin Portal
          </h2>
          <p className="text-sm text-zinc-400 mt-1">System Administrator</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          <Link to="/" className="flex items-center px-4 py-3 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            <Home className="w-5 h-5 mr-3" /> Home Page
          </Link>
          <div className="flex items-center px-4 py-3 text-red-400 bg-red-500/10 rounded-lg">
            <Users className="w-5 h-5 mr-3" /> Clients Management
          </div>
        </nav>
        
        <button onClick={handleLogout} className="flex items-center px-4 py-3 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors mt-auto">
          <LogOut className="w-5 h-5 mr-3" /> Sign Out
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          
          {!selectedClient ? (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-display font-black tracking-tight text-white drop-shadow-md">Registered Clients</h1>
                <p className="text-zinc-400 mt-2">Manage all users registered on the platform.</p>
              </div>

              <div className="bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-black/50">
                      <th className="p-4 font-medium text-zinc-400">Name</th>
                      <th className="p-4 font-medium text-zinc-400">Email</th>
                      <th className="p-4 font-medium text-zinc-400">Joined Date</th>
                      <th className="p-4 font-medium text-zinc-400 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-zinc-500">No clients registered yet.</td>
                      </tr>
                    ) : (
                      clients.map((client) => (
                        <tr key={client.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="p-4 font-medium">{client.name}</td>
                          <td className="p-4 text-zinc-400">{client.email}</td>
                          <td className="p-4 text-zinc-400">{new Date(client.createdAt).toLocaleDateString()}</td>
                          <td className="p-4 text-right">
                            <button 
                              onClick={() => handleSelectClient(client)}
                              className="inline-flex items-center text-sm text-emerald-400 hover:text-emerald-300"
                            >
                              View History <ChevronRight className="w-4 h-4 ml-1" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <>
              <div className="mb-8">
                <button 
                  onClick={() => setSelectedClient(null)}
                  className="inline-flex items-center text-zinc-400 hover:text-white mb-4 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back to Clients List
                </button>
                <h1 className="text-3xl font-display font-black tracking-tight text-white drop-shadow-md">{selectedClient.name}'s History</h1>
                <p className="text-zinc-400 mt-2">{selectedClient.email} • Joined {new Date(selectedClient.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-6">Activity Log</h3>
                
                {clientActivities.length === 0 ? (
                  <div className="text-center py-12 text-zinc-500">
                    <Activity className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>This client has no recorded activities yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {clientActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 bg-black/50 border border-white/5 rounded-xl">
                        <div>
                          <div className="flex items-center mb-1">
                            <span className={`text-xs font-bold uppercase tracking-wider mr-3 ${activity.type === 'loan' ? 'text-emerald-400' : 'text-blue-400'}`}>
                              {activity.type}
                            </span>
                            <span className="text-sm text-zinc-400">{new Date(activity.createdAt).toLocaleString()}</span>
                          </div>
                          <p className="font-medium">
                            {activity.type === 'loan' 
                              ? `Requested ₦${activity.details.amount?.toLocaleString()} (${activity.details.type}) - Interest: ₦${activity.details.interest?.toLocaleString()} - Total: ₦${activity.details.totalRepayment?.toLocaleString()}`
                              : `Joined ${activity.details.plan} Thrift Plan with ₦${Number(activity.details.amount)?.toLocaleString()}`
                            }
                          </p>
                        </div>
                        <div>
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
            </>
          )}

        </div>
      </div>
    </div>
  );
}
