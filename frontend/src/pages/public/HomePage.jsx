import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { geocodeAddress } from '../../utils/geocode';
import AddressAutocomplete from '../../components/shared/AddressAutocomplete';
import { toast } from 'sonner';

export default function HomePage() {
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!address.trim()) return;
    try {
      const geo = await geocodeAddress(address);
      navigate(`/vendors?lat=${geo.lat}&lng=${geo.lng}&address=${encodeURIComponent(geo.displayName)}`);
    } catch (err) {
      toast.error('Address not found. Please select from the dropdown or try another address.');
    }
  };

  return (
    <div className="flex flex-col font-sans bg-[#F4F4F5] min-h-screen pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 w-full">
        
        {/* Bento Box Grid Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-16">
          
          {/* Main Search Card (Spans 8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-[2rem] p-8 md:p-12 shadow-card hover:shadow-hover transition-all duration-300 relative z-10 group flex flex-col justify-center animate-fade-up">
            {/* Background decorative blob */}
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-zomato-red/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
            </div>
            
            <div className="relative z-10">
              <span className="inline-block py-1.5 px-3 rounded-full bg-red-50 text-zomato-red font-bold text-sm mb-6 tracking-wide uppercase">#1 Mess Platform</span>
              <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tighter leading-[1.1]">
                Find the perfect <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-zomato-red to-orange-500">daily meals</span> for your hostel.
              </h1>
              <p className="text-xl text-gray-500 mb-10 font-medium max-w-xl">
                Discover, compare, and connect with trusted mess vendors near you in seconds.
              </p>

              <form onSubmit={handleSearch} className="w-full flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-2xl border border-gray-200 focus-within:ring-4 focus-within:ring-zomato-red/10 focus-within:border-zomato-red/30 transition-all shadow-inner relative z-20">
                  <span className="text-zomato-red mr-2 text-xl">📍</span>
                  <AddressAutocomplete 
                    value={address}
                    onChange={setAddress}
                    onSelect={(geo) => {
                      setAddress(geo.displayName);
                      navigate(`/vendors?lat=${geo.lat}&lng=${geo.lng}&address=${encodeURIComponent(geo.displayName)}`);
                    }}
                    placeholder="Enter your hostel or PG address..."
                    className="border-none shadow-none focus-visible:ring-0 text-lg h-16 w-full px-0 bg-transparent text-gray-800 placeholder:text-gray-400 font-semibold"
                  />
                </div>
                <Button type="submit" className="bg-zomato-red hover:bg-[#c92f3b] text-white h-16 px-10 text-xl rounded-2xl w-full sm:w-auto font-bold shadow-[0_4px_20px_0_rgba(226,55,68,0.3)] hover:shadow-[0_8px_30px_rgba(226,55,68,0.4)] hover:-translate-y-1 transition-all duration-300">
                  Search
                </Button>
              </form>
            </div>
          </div>

          {/* Top Right Image Card */}
          <div className="lg:col-span-4 bg-gray-900 rounded-[2rem] overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 relative group animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <img 
              src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800" 
              alt="Indian Thali" 
              className="w-full h-full object-cover min-h-[250px] transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-white font-bold text-xl drop-shadow-md">Authentic Meals</div>
              <div className="text-gray-300 text-sm font-medium">From top rated kitchens</div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-zomato-red to-orange-500 rounded-[2rem] p-8 flex flex-col justify-center text-white shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-1 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="grid grid-cols-2 gap-4 h-full items-center">
              <div>
                <div className="text-4xl md:text-5xl font-black mb-1">1.2K+</div>
                <div className="text-white/80 font-semibold text-sm uppercase tracking-wider">Vendors</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black mb-1">450+</div>
                <div className="text-white/80 font-semibold text-sm uppercase tracking-wider">Hostels</div>
              </div>
            </div>
          </div>

          {/* Bottom Middle Image Card */}
          <div className="lg:col-span-4 bg-gray-100 rounded-[2rem] overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 relative group animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <img 
              src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800" 
              alt="Spices" 
              className="w-full h-full object-cover min-h-[200px] transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3">
              <span className="bg-green-500 text-white p-2 rounded-xl text-lg shadow-lg">🥦</span>
              <div>
                <div className="text-white font-bold text-lg leading-tight">100% Pure Veg</div>
                <div className="text-gray-300 text-sm font-medium">Options Available</div>
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div className="lg:col-span-4 bg-gray-900 rounded-[2rem] p-8 shadow-card hover:shadow-hover transition-all duration-300 flex flex-col justify-between group relative overflow-hidden animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
            <h3 className="text-2xl font-bold text-white mb-4 z-10">Are you a mess provider?</h3>
            <p className="text-gray-400 font-medium mb-6 z-10">Expand your business by connecting with hostels in your city.</p>
            <Button onClick={() => navigate('/auth/signup/vendor')} className="bg-white text-gray-900 hover:bg-gray-100 font-bold rounded-xl h-12 z-10 w-fit px-6 shadow-lg hover:scale-105 transition-transform">
              Join as Vendor →
            </Button>
          </div>
        </div>

        {/* How It Works (Bento Style) */}
        <div className="mt-24 mb-10">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">How it works</h2>
            <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">Three simple steps to secure the perfect meal plan for your students.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-hover hover:-translate-y-2 transition-all duration-300 border border-gray-100 group animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-red-50 text-zomato-red rounded-2xl flex items-center justify-center text-2xl font-black mb-8 group-hover:bg-zomato-red group-hover:text-white transition-colors shadow-sm">1</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Search Area</h3>
              <p className="text-gray-500 leading-relaxed font-medium text-lg">Enter your institution's location to instantly view all verified vendors operating in your delivery radius.</p>
            </div>
            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-hover hover:-translate-y-2 transition-all duration-300 border border-gray-100 group animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-red-50 text-zomato-red rounded-2xl flex items-center justify-center text-2xl font-black mb-8 group-hover:bg-zomato-red group-hover:text-white transition-colors shadow-sm">2</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Compare Profiles</h3>
              <p className="text-gray-500 leading-relaxed font-medium text-lg">Review detailed weekly menus, pricing per student, kitchen hygiene photos, and ratings.</p>
            </div>
            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-hover hover:-translate-y-2 transition-all duration-300 border border-gray-100 group animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-16 bg-red-50 text-zomato-red rounded-2xl flex items-center justify-center text-2xl font-black mb-8 group-hover:bg-zomato-red group-hover:text-white transition-colors shadow-sm">3</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Send Enquiry</h3>
              <p className="text-gray-500 leading-relaxed font-medium text-lg">Connect directly through our platform. Discuss requirements, negotiate terms, and finalize contracts.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
