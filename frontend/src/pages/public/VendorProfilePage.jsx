import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StarIcon, CheckCircle2, Heart } from 'lucide-react';
import { toast } from 'sonner';
import api from '../../api/axiosInstance';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

export default function VendorProfilePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);

  // Enquiry form state
  const [enquiry, setEnquiry] = useState({
    message: '', studentCount: '', budgetPerDay: '', startDate: ''
  });

  useEffect(() => {
    api.get(`/vendors/${slug}`)
      .then(res => { setVendor(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [slug]);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/enquiries', {
        vendorId: vendor._id,
        ...enquiry
      });
      toast.success('Enquiry sent successfully! ✨');
      setEnquiry({ message: '', studentCount: '', budgetPerDay: '', startDate: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send enquiry');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!vendor) return <div className="p-8 text-center text-red-500">Vendor not found</div>;

  return (
    <div className="bg-surface min-h-screen pb-16">
      {/* Photo Gallery Header */}
      <div className="h-72 md:h-[450px] w-full relative bg-gray-900 overflow-hidden">
        <img 
          src={vendor.photos?.[0] || 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=1920'} 
          className="w-full h-full object-cover opacity-90 transition-transform duration-[20s] hover:scale-110" 
          alt="Kitchen" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 max-w-7xl mx-auto animate-fade-up">
          <h1 className="text-4xl md:text-6xl font-bold text-white flex items-center gap-4 drop-shadow-lg tracking-tight mb-2">
            {vendor.businessName}
            {vendor.isVerified && <CheckCircle2 className="w-8 h-8 md:w-10 md:h-10 text-blue-400 drop-shadow-md" />}
          </h1>
          <div className="text-gray-200 text-lg md:text-xl font-medium drop-shadow-md flex items-center gap-2">
            <span>📍</span> {vendor.address}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-6 grid md:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="md:col-span-2">
          {/* Info Panel */}
          <div className="bg-white p-6 rounded-xl shadow-sm mb-6 flex flex-wrap gap-4 justify-between items-start">
            <div>
              <div className="flex gap-2 flex-wrap mb-4">
                {vendor.cuisineTypes?.map(c => <span key={c} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">{c}</span>)}
              </div>
              <div className="flex items-center gap-6 text-gray-600">
                <div>
                  <span className="font-semibold text-gray-900">₹{vendor.pricePerStudentDay?.min} - ₹{vendor.pricePerStudentDay?.max}</span> /day
                </div>
                <div>
                  Capacity: <span className="font-semibold text-gray-900">{vendor.capacityMax}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <span className="text-2xl font-bold">{vendor.avgRating.toFixed(1)}</span>
              <StarIcon className="w-5 h-5 fill-current" />
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm p-2">
            <Tabs defaultValue="menu">
              <TabsList className="w-full border-b rounded-none bg-transparent justify-start gap-6 px-4">
                <TabsTrigger value="menu" className="data-[state=active]:border-b-2 data-[state=active]:border-zomato-red data-[state=active]:text-zomato-red rounded-none pb-3">Menu</TabsTrigger>
                <TabsTrigger value="about" className="data-[state=active]:border-b-2 data-[state=active]:border-zomato-red data-[state=active]:text-zomato-red rounded-none pb-3">About</TabsTrigger>
                <TabsTrigger value="reviews" className="data-[state=active]:border-b-2 data-[state=active]:border-zomato-red data-[state=active]:text-zomato-red rounded-none pb-3">Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="menu" className="p-6">
                <h3 className="text-2xl font-bold mb-6 text-gray-900 tracking-tight">Weekly Menu</h3>
                {vendor.weeklyMenu?.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-5">
                    {vendor.weeklyMenu.map(day => (
                      <div key={day.day} className="border border-gray-100 rounded-2xl p-5 hover:shadow-card transition-shadow bg-white">
                        <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-3 mb-3 text-lg flex items-center gap-2">
                          <span className="text-zomato-red">📅</span> {day.day}
                        </h4>
                        <div className="space-y-3">
                          {day.meals.map(meal => (
                            <div key={meal.type} className="flex flex-col bg-gray-50/50 p-2.5 rounded-lg border border-gray-50">
                              <span className="font-bold text-sm text-gray-700 uppercase tracking-wider mb-1">{meal.type}</span>
                              <span className="text-gray-600 font-medium">{meal.dishes.map(d => d.name).join(', ')}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-gray-500 font-medium">Menu not uploaded yet.</p>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="about" className="p-6">
                <h3 className="text-xl font-semibold mb-4">About {vendor.businessName}</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{vendor.description || 'No description provided.'}</p>
                
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <div className="text-sm text-gray-500 mb-1">FSSAI License</div>
                    <div className="font-semibold">{vendor.fssaiNumber || 'Not provided'}</div>
                  </div>
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <div className="text-sm text-gray-500 mb-1">Experience</div>
                    <div className="font-semibold">{vendor.yearsOfExperience} Years</div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="p-6 text-center text-gray-500 py-12">
                Reviews coming soon in the next update.
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-xl shadow-card p-6 sticky top-24">
            <h3 className="text-xl font-bold mb-4">Enquire Now</h3>
            
            {!isAuthenticated ? (
              <div className="text-center py-4">
                <p className="text-gray-600 mb-4">Login as an Institution to send an enquiry directly to this vendor.</p>
                <Button className="w-full bg-zomato-red hover:bg-red-700 text-white" onClick={() => navigate('/auth/login')}>
                  Login to Enquire
                </Button>
              </div>
            ) : user.role === 'vendor' ? (
              <div className="text-center py-4 bg-gray-50 rounded-lg">
                <p className="text-gray-600 text-sm">You are viewing this as a vendor. Only institutions can send enquiries.</p>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Message</label>
                  <textarea 
                    className="w-full border rounded-md p-2 text-sm focus:ring-2 focus:ring-zomato-red/20 outline-none transition-shadow" 
                    rows="3" 
                    placeholder="Hi, we are looking for a mess service..."
                    value={enquiry.message}
                    onChange={e => setEnquiry({...enquiry, message: e.target.value})}
                    required
                  ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Students</label>
                    <Input type="number" value={enquiry.studentCount} onChange={e => setEnquiry({...enquiry, studentCount: e.target.value})} required />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Budget/Day</label>
                    <Input type="number" value={enquiry.budgetPerDay} onChange={e => setEnquiry({...enquiry, budgetPerDay: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Start Date</label>
                  <Input type="date" value={enquiry.startDate} onChange={e => setEnquiry({...enquiry, startDate: e.target.value})} />
                </div>
                <Button type="submit" className="w-full bg-zomato-red hover:bg-red-700 text-white py-6 text-lg mt-2">
                  Send Enquiry
                </Button>
              </form>
            )}

            {vendor.trialAvailable && (
              <div className="mt-6 border border-green-200 bg-green-50 p-4 rounded-lg text-center">
                <p className="text-green-800 font-medium">✨ Free Trial Meal Available</p>
                <p className="text-sm text-green-600 mt-1">Mention this in your enquiry message.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
