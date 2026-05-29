import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosInstance';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/button';

export default function InstitutionDashboard() {
  const [stats, setStats] = useState({ savedCount: 0, enquiriesCount: 0, repliesCount: 0 });
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [savedVendors, setSavedVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useAuthStore(state => state.user);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [savedRes, enquiriesRes] = await Promise.all([
          api.get('/institutions/me/saved'),
          api.get('/institutions/me/enquiries')
        ]);
        
        const enquiries = enquiriesRes.data;
        const replies = enquiries.filter(e => e.status === 'replied').length;
        
        setStats({
          savedCount: savedRes.data.length,
          enquiriesCount: enquiries.length,
          repliesCount: replies
        });
        
        setRecentEnquiries(enquiries.slice(0, 5));
        setSavedVendors(savedRes.data.slice(0, 5));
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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
        <p className="text-gray-500">Manage your mess vendor searches and enquiries.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <div className="text-gray-500 text-sm font-medium mb-2">Saved Vendors</div>
          <div className="text-3xl font-bold text-gray-800">{stats.savedCount}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <div className="text-gray-500 text-sm font-medium mb-2">Enquiries Sent</div>
          <div className="text-3xl font-bold text-gray-800">{stats.enquiriesCount}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <div className="text-gray-500 text-sm font-medium mb-2">Replies Received</div>
          <div className="text-3xl font-bold text-zomato-red">{stats.repliesCount}</div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8 border border-red-100 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Looking for a new mess vendor?</h2>
          <p className="text-gray-600">Search our network of verified vendors in your area and compare their services.</p>
        </div>
        <Link to="/institution/search">
          <Button className="bg-zomato-red hover:bg-red-700 text-white px-8 py-6 text-lg rounded-xl whitespace-nowrap shadow-md">
            Find Vendors Near You
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Enquiries */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[400px]">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="font-semibold text-gray-800">Recent Enquiries</h2>
            <Link to="/institution/enquiries" className="text-sm text-zomato-red font-medium hover:underline">View All</Link>
          </div>
          <div className="overflow-y-auto flex-1 p-2">
            {recentEnquiries.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-500 text-sm p-4 text-center">No enquiries sent yet.</div>
            ) : (
              <div className="divide-y divide-gray-100">
                {recentEnquiries.map(enquiry => (
                  <div key={enquiry._id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <Link to={`/vendors/${enquiry.vendorId.slug}`} className="font-medium text-gray-900 hover:text-zomato-red">
                        {enquiry.vendorId.businessName}
                      </Link>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        enquiry.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                        enquiry.status === 'replied' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {enquiry.status}
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 mb-2">{new Date(enquiry.createdAt).toLocaleDateString()}</div>
                    <div className="text-sm text-gray-600 line-clamp-2">{enquiry.message}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Saved Vendors */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[400px]">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="font-semibold text-gray-800">Saved Vendors</h2>
            <Link to="/institution/saved" className="text-sm text-zomato-red font-medium hover:underline">View All</Link>
          </div>
          <div className="overflow-y-auto flex-1 p-4">
            {savedVendors.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-500 text-sm p-4 text-center">You haven't saved any vendors yet.</div>
            ) : (
              <div className="grid gap-4">
                {savedVendors.map(vendor => (
                  <Link key={vendor._id} to={`/vendors/${vendor.slug}`} className="flex gap-4 p-3 border border-gray-100 rounded-lg hover:border-zomato-red/30 hover:shadow-sm transition-all group">
                    <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0 bg-gray-100">
                      <img src={vendor.photos?.[0] || 'https://via.placeholder.com/100'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" alt="" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 group-hover:text-zomato-red transition-colors">{vendor.businessName}</h3>
                      <div className="text-xs text-gray-500 mt-1 line-clamp-1">{vendor.cuisineTypes?.join(', ')}</div>
                      <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                        ⭐ {vendor.avgRating.toFixed(1)}
                        {vendor.isVeg && <span className="ml-2 px-1.5 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded text-[10px]">Pure Veg</span>}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
