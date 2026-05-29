import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Circle } from 'react-leaflet';
import { toast } from 'sonner';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { vendorIcon } from '../../utils/mapIcons';

export default function VendorServiceArea() {
  const [vendor, setVendor] = useState(null);
  const [radiusKm, setRadiusKm] = useState(10);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/vendors/me/profile')
      .then(res => {
        setVendor(res.data);
        setRadiusKm(res.data.serviceRadiusKm || 10);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/vendors/me/profile', { serviceRadiusKm: radiusKm });
      toast.success('Service area updated successfully! ✨');
    } catch (err) {
      toast.error('Failed to update service area');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  
  const center = [vendor.location.coordinates[1], vendor.location.coordinates[0]];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Service Area</h1>
      <p className="text-gray-500 mb-8">Set the radius within which institutions can find your mess service.</p>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-lg mb-4">Coverage Radius</h3>
            
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Radius</span>
                <span className="text-zomato-red font-bold">{radiusKm} km</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="50" 
                step="1"
                value={radiusKm} 
                onChange={(e) => setRadiusKm(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-zomato-red"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>1 km</span>
                <span>50 km</span>
              </div>
            </div>

            <div className="bg-orange-50 text-orange-800 text-sm p-4 rounded-lg mb-6 border border-orange-100">
              Institutions within this highlighted area will see you in their search results.
            </div>

            <Button 
              className="w-full bg-zomato-red hover:bg-red-700 text-white" 
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Service Area'}
            </Button>
          </div>
        </div>

        <div className="md:col-span-2 h-[500px] rounded-xl overflow-hidden border border-gray-200 shadow-sm relative z-0">
          <MapContainer center={center} zoom={11} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            <Marker position={center} icon={vendorIcon} />
            <Circle 
              center={center} 
              radius={radiusKm * 1000} 
              pathOptions={{ color: '#E23744', fillColor: '#E23744', fillOpacity: 0.1, weight: 2 }} 
            />
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
