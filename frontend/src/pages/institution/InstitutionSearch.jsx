import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import VendorMap from '../../components/vendor/VendorMap';
import VendorCard from '../../components/vendor/VendorCard';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';
import { Input } from '../../components/ui/input';
import { geocodeAddress } from '../../utils/geocode';
import AddressAutocomplete from '../../components/shared/AddressAutocomplete';

export default function InstitutionSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [lat, setLat] = useState(parseFloat(searchParams.get('lat')));
  const [lng, setLng] = useState(parseFloat(searchParams.get('lng')));
  const [address, setAddress] = useState(searchParams.get('address') || '');
  const [radius, setRadius] = useState(parseInt(searchParams.get('radiusKm')) || 10);
  const [isVeg, setIsVeg] = useState(searchParams.get('isVeg') === 'true');
  
  const [searchInput, setSearchInput] = useState(address);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hoveredVendor, setHoveredVendor] = useState(null);

  // Pre-fill institution's own address if URL has no search params
  useEffect(() => {
    if (!lat || !lng) {
      api.get('/institutions/me/profile').then(res => {
        if (res.data.location?.coordinates) {
          const [ilng, ilat] = res.data.location.coordinates;
          setLat(ilat); setLng(ilng);
          setAddress(res.data.address);
          setSearchInput(res.data.address);
          setSearchParams({ lat: ilat, lng: ilng, address: res.data.address, radiusKm: radius });
        }
      }).catch(err => console.error(err));
    }
  }, []);

  const fetchVendors = async () => {
    if (!lat || !lng) return;
    try {
      setLoading(true);
      const res = await api.get('/vendors/nearby', {
        params: { lat, lng, radiusKm: radius, isVeg: isVeg || undefined }
      });
      setVendors(res.data.vendors);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (lat && lng) fetchVendors();
  }, [lat, lng, radius, isVeg]);

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    try {
      setLoading(true);
      const geo = await geocodeAddress(searchInput);
      setLat(geo.lat); setLng(geo.lng); setAddress(geo.displayName);
      setSearchParams({ lat: geo.lat, lng: geo.lng, address: geo.displayName, radiusKm: radius, ...(isVeg ? { isVeg: 'true' } : {}) });
    } catch (err) {
        toast.error('Address not found');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden font-sans bg-[#F4F4F5]">
      
      {/* Sleek Search Header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm z-20 px-4 py-4 md:py-5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 justify-between items-center">
          
          <form onSubmit={handleSearchSubmit} className="flex w-full lg:w-3/5 gap-2 relative">
            <div className="flex-1 flex items-center bg-gray-50 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-zomato-red/20 focus-within:border-zomato-red/30 transition-all">
              <span className="pl-4 text-xl">📍</span>
              <AddressAutocomplete 
                value={searchInput} 
                onChange={setSearchInput}
                onSelect={(geo) => {
                  setSearchInput(geo.displayName);
                  setLat(geo.lat); setLng(geo.lng); setAddress(geo.displayName);
                  setSearchParams({ lat: geo.lat, lng: geo.lng, address: geo.displayName, radiusKm: radius, ...(isVeg ? { isVeg: 'true' } : {}) });
                }}
                className="border-none shadow-none focus-visible:ring-0 h-12 w-full bg-transparent text-gray-800 placeholder:text-gray-400 font-medium" 
                placeholder="Search delivery location..."
              />
            </div>
            <Button type="submit" className="bg-zomato-red hover:bg-[#c92f3b] text-white h-12 px-6 lg:px-8 font-semibold rounded-xl shadow-md hover:shadow-lg transition-all" disabled={loading}>
              Search
            </Button>
          </form>

          {/* Premium Filters */}
          <div className="flex w-full lg:w-auto gap-3 items-center overflow-x-auto pb-1 lg:pb-0 hide-scrollbar">
            <div className="relative">
              <select 
                className="appearance-none h-12 bg-white border border-gray-200 rounded-xl pl-4 pr-10 font-medium text-gray-700 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-zomato-red/20 transition-colors shadow-sm cursor-pointer"
                value={radius} 
                onChange={e => {setRadius(e.target.value); setSearchParams({...Object.fromEntries(searchParams), radiusKm: e.target.value})}}
              >
                <option value="5">Within 5 km</option>
                <option value="10">Within 10 km</option>
                <option value="20">Within 20 km</option>
                <option value="50">Within 50 km</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              onClick={() => {setIsVeg(!isVeg); searchParams.set('isVeg', !isVeg); setSearchParams(searchParams);}}
              className={`h-12 px-6 rounded-xl font-semibold transition-all shadow-sm border ${isVeg ? 'bg-green-600 border-green-600 hover:bg-green-700 text-white shadow-green-600/20' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'}`}
            >
              <span className="mr-2 text-lg">🌿</span> Pure Veg
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Map Pane */}
        <div className="w-full md:w-[40%] lg:w-[45%] h-64 md:h-full z-0 relative shadow-inner">
          {lat && lng ? (
            <VendorMap vendors={vendors} searchLat={lat} searchLng={lng} radiusKm={radius} onVendorHover={setHoveredVendor} />
          ) : (
            <div className="w-full h-full bg-gray-200 flex flex-col items-center justify-center text-gray-500 gap-4">
              <div className="text-4xl animate-bounce">📍</div>
              <div className="font-medium">Enter a location to see map</div>
            </div>
          )}
        </div>

        {/* List Pane */}
        <div className="w-full md:w-[60%] lg:w-[55%] h-full flex flex-col bg-[#F4F4F5] overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar">
          <div className="mb-6 flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Food Partners</h2>
              <div className="text-gray-500 font-medium mt-1">
                {loading ? 'Finding top-rated kitchens...' : `${vendors.length} vendors delivering to your location`}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 pb-20 max-w-3xl mx-auto w-full">
            {loading ? (
              [1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex flex-col md:flex-row">
                  <div className="h-48 md:h-auto md:w-1/3 bg-gray-200 animate-pulse"></div>
                  <div className="p-5 space-y-4 flex-1">
                    <div className="h-6 bg-gray-200 rounded-md w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded-md w-1/2 animate-pulse"></div>
                    <div className="flex gap-2 pt-2 border-t border-gray-50 mt-4">
                      <div className="h-6 bg-gray-200 rounded-full w-20 animate-pulse"></div>
                      <div className="h-6 bg-gray-200 rounded-full w-24 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))
            ) : vendors.length === 0 ? (
              <div className="col-span-1 text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300 shadow-sm">
                <div className="text-5xl mb-4">🍽️</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No kitchens found nearby</h3>
                <p className="text-gray-500 text-lg max-w-md mx-auto">Try expanding your search radius or modifying your filters to see more options.</p>
                <Button 
                  onClick={() => {setRadius(20); setSearchParams({...Object.fromEntries(searchParams), radiusKm: 20});}}
                  className="mt-6 bg-gray-900 hover:bg-black text-white rounded-xl h-12 px-8"
                >
                  Expand Radius to 20km
                </Button>
              </div>
            ) : (
              vendors.map(vendor => (
                <div key={vendor._id} onMouseEnter={() => setHoveredVendor(vendor._id)} onMouseLeave={() => setHoveredVendor(null)} className="w-full">
                  <VendorCard vendor={vendor} isHighlighted={hoveredVendor === vendor._id} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
