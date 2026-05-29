import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import VendorMap from '../../components/vendor/VendorMap';
import VendorCard from '../../components/vendor/VendorCard';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { geocodeAddress } from '../../utils/geocode';

export default function VendorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const lat = parseFloat(searchParams.get('lat'));
  const lng = parseFloat(searchParams.get('lng'));
  const address = searchParams.get('address') || '';

  const [radius, setRadius] = useState(parseInt(searchParams.get('radiusKm')) || 10);
  const [isVeg, setIsVeg] = useState(searchParams.get('isVeg') === 'true');
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredVendor, setHoveredVendor] = useState(null);

  const fetchVendors = async () => {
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
    if (lat && lng) {
      fetchVendors();
    }
  }, [lat, lng, radius, isVeg]);

  const handleRadiusChange = (r) => {
    setRadius(r);
    searchParams.set('radiusKm', r);
    setSearchParams(searchParams);
  };

  const handleVegToggle = () => {
    const newVeg = !isVeg;
    setIsVeg(newVeg);
    if (newVeg) searchParams.set('isVeg', 'true');
    else searchParams.delete('isVeg');
    setSearchParams(searchParams);
  };

  if (!lat || !lng) {
    return <div className="p-8 text-center">Please search for a location first.</div>;
  }

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-64px)] overflow-hidden">
      {/* Map Pane */}
      <div className="w-full md:w-[40%] h-64 md:h-full z-0 relative">
        <VendorMap 
          vendors={vendors} 
          searchLat={lat} 
          searchLng={lng} 
          radiusKm={radius} 
          onVendorHover={setHoveredVendor} 
        />
      </div>

      {/* List Pane */}
      <div className="w-full md:w-[60%] h-full flex flex-col bg-surface overflow-y-auto">
        <div className="bg-white p-4 border-b sticky top-0 z-10 shadow-sm">
          <div className="text-sm text-gray-500 mb-3">
            Showing vendors near: <span className="font-medium text-gray-800">{address}</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-gray-100 rounded-full p-1">
              {[5, 10, 20, 30].map(r => (
                <button
                  key={r}
                  onClick={() => handleRadiusChange(r)}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${radius === r ? 'bg-white shadow-sm font-medium text-zomato-red' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  {r}km
                </button>
              ))}
            </div>

            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleVegToggle}
              className={`rounded-full gap-2 ${isVeg ? 'border-green-600 text-green-700 bg-green-50' : ''}`}
            >
              <div className={`w-3 h-3 border ${isVeg ? 'border-green-600' : 'border-gray-400'} flex items-center justify-center p-0.5`}>
                <div className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-green-600' : 'bg-transparent'}`}></div>
              </div>
              Pure Veg Only
            </Button>
          </div>
        </div>

        <div className="p-4 flex-1">
          <div className="mb-4 text-gray-500 text-sm">
            {loading ? 'Searching...' : `${vendors.length} vendors found`}
          </div>

          <div className="grid gap-4">
            {loading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="animate-pulse bg-white h-48 rounded-xl border border-gray-100"></div>
              ))
            ) : vendors.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                <p className="text-gray-500">No vendors found in this area.</p>
                <p className="text-sm mt-2 text-gray-400">Try increasing the radius or searching another location.</p>
              </div>
            ) : (
              vendors.map(vendor => (
                <div 
                  key={vendor._id} 
                  id={`vendor-${vendor._id}`}
                  onMouseEnter={() => setHoveredVendor(vendor._id)}
                  onMouseLeave={() => setHoveredVendor(null)}
                >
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
