import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosInstance';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/button';

export default function VendorDashboard() {
  const [stats, setStats] = useState({ leads: 0, profileComplete: false });
  const [recentLeads, setRecentLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useAuthStore(state => state.user);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, leadsRes] = await Promise.all([
          api.get('/vendors/me/profile'),
          api.get('/vendors/me/leads')
        ]);
        
        const leads = leadsRes.data;
        const pendingLeads = leads.filter(l => l.status === 'pending').length;
        
        setStats({
          leads: pendingLeads,
          profileComplete: profileRes.data.isProfileComplete,
          slug: profileRes.data.slug
        });
        setRecentLeads(leads.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
          <p className="text-gray-500">Here's an overview of your mess business.</p>
        </div>
        
        {stats.slug && (
          <Link to={`/vendors/${stats.slug}`}>
            <Button className="bg-white border-2 border-gray-200 text-gray-800 hover:bg-gray-50 font-bold rounded-xl shadow-sm transition-all hover:border-gray-300">
              👁️ View Public Profile
            </Button>
          </Link>
        )}
      </div>

      {!stats.profileComplete && (
        <div className="bg-orange-50 border border-orange-200 text-orange-800 px-4 py-3 rounded-lg mb-8 flex justify-between items-center">
          <div>
            <span className="font-semibold">Action Required:</span> Complete your profile to appear in search results!
          </div>
          <Link to="/vendor/profile" className="bg-orange-100 hover:bg-orange-200 px-4 py-1.5 rounded-md text-sm font-medium transition-colors">
            Complete Profile
          </Link>
        </div>
      )}

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium mb-2">Profile Views</div>
          <div className="text-3xl font-bold text-gray-800">0</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium mb-2">Pending Leads</div>
          <div className="text-3xl font-bold text-zomato-red">{stats.leads}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium mb-2">Active Clients</div>
          <div className="text-3xl font-bold text-gray-800">0</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium mb-2">Completeness</div>
          <div className="text-3xl font-bold text-green-600">{stats.profileComplete ? '100%' : '60%'}</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="font-semibold text-gray-800">Recent Leads</h2>
          <Link to="/vendor/leads" className="text-sm text-zomato-red font-medium hover:underline">View All</Link>
        </div>
        
        {recentLeads.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No leads received yet.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentLeads.map(lead => (
              <div key={lead._id} className="p-6 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:bg-gray-50 transition-colors">
                <div>
                  <div className="font-medium text-gray-900">{lead.institutionId.name} <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full ml-2 uppercase tracking-wide">{lead.institutionId.type}</span></div>
                  <div className="text-sm text-gray-500 mt-1 line-clamp-1">{lead.message}</div>
                  <div className="text-xs text-gray-400 mt-2">{new Date(lead.createdAt).toLocaleDateString()}</div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    lead.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                    lead.status === 'replied' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                  </span>
                  <Link to="/vendor/leads" className="text-zomato-red text-sm font-medium hover:underline whitespace-nowrap">
                    View & Reply
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
