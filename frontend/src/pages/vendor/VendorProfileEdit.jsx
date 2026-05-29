import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { toast } from 'sonner';

export default function VendorProfileEdit() {
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const cuisines = ['North Indian', 'South Indian', 'Jain', 'Multi-cuisine'];
  const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  useEffect(() => {
    api.get('/vendors/me/profile')
      .then(res => {
        // Ensure arrays exist so toggles don't crash
        const data = res.data;
        if (!data.cuisineTypes) data.cuisineTypes = [];
        if (!data.mealTypes) data.mealTypes = [];
        setProfile(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleToggleArray = (field, value) => {
    setProfile(prev => {
      const arr = prev[field] || [];
      return { ...prev, [field]: arr.includes(value) ? arr.filter(i => i !== value) : [...arr, value] };
    });
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      await api.put('/vendors/me/profile', profile);
      toast.success('Profile updated successfully! ✨');
    } catch (err) {
      toast.error('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
        <div className="h-16 bg-gray-200 rounded-2xl mb-8"></div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-64 bg-gray-200 rounded-2xl"></div>
            <div className="h-48 bg-gray-200 rounded-2xl"></div>
          </div>
          <div className="space-y-6">
            <div className="h-40 bg-gray-200 rounded-2xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F4F5] pb-24 font-sans">
      
      {/* Sticky Header Action Bar */}
      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm px-4 sm:px-6 lg:px-8 py-4 mb-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Edit Kitchen Profile</h1>
            <p className="text-sm text-gray-500 font-medium hidden sm:block">Update your details, offerings, and pricing.</p>
          </div>
          <div className="flex items-center gap-3">
            {profile.slug && (
              <Link to={`/vendors/${profile.slug}`}>
                <Button variant="outline" className="h-11 px-6 bg-white border-2 border-gray-200 text-gray-800 hover:bg-gray-50 font-bold rounded-full shadow-sm transition-all hover:border-gray-300">
                  👁️ View Profile
                </Button>
              </Link>
            )}
            <Button 
              onClick={handleSave} 
              className="bg-zomato-red hover:bg-[#c92f3b] text-white h-11 px-8 text-base font-bold rounded-full shadow-[0_4px_14px_0_rgba(226,55,68,0.39)] hover:shadow-[0_6px_20px_rgba(226,55,68,0.23)] transition-all hover:-translate-y-0.5" 
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Column - Left */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Section 1: Basic Information */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span>📋</span> Basic Information
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Kitchen / Business Name</label>
                  <Input value={profile.businessName || ''} onChange={e => setProfile({...profile, businessName: e.target.value})} required className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all focus:ring-4 focus:ring-zomato-red/10" />
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Contact Phone</label>
                    <Input value={profile.phone || ''} onChange={e => setProfile({...profile, phone: e.target.value})} required className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all focus:ring-4 focus:ring-zomato-red/10" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">FSSAI License (Optional)</label>
                    <Input value={profile.fssaiNumber || ''} onChange={e => setProfile({...profile, fssaiNumber: e.target.value})} placeholder="14-digit license" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all focus:ring-4 focus:ring-zomato-red/10" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Full Address</label>
                  <Input value={profile.address || ''} onChange={e => setProfile({...profile, address: e.target.value})} required className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all focus:ring-4 focus:ring-zomato-red/10" />
                </div>

                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">About your Kitchen</label>
                  <textarea 
                    className="w-full border border-gray-200 bg-gray-50/50 rounded-xl p-4 text-base focus:bg-white transition-all focus:ring-4 focus:ring-zomato-red/10 outline-none resize-y min-h-[120px]"
                    placeholder="Tell institutions about your hygiene standards, ingredients, and specialties..."
                    value={profile.description || ''}
                    onChange={e => setProfile({...profile, description: e.target.value})}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Offerings & Cuisines */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span>🍳</span> Food Offerings
              </h2>
              
              <div className="space-y-8">
                <div>
                  <label className="text-sm font-semibold mb-3 block text-gray-700">Dietary Focus</label>
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setProfile({...profile, isVeg: true})} className={`flex-1 flex flex-col items-center justify-center p-4 border-2 rounded-2xl transition-all ${profile.isVeg ? 'border-green-500 bg-green-50 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <span className="text-2xl mb-1">🌿</span>
                      <span className={`font-bold text-sm ${profile.isVeg ? 'text-green-700' : 'text-gray-600'}`}>Pure Veg</span>
                    </button>
                    <button type="button" onClick={() => setProfile({...profile, isVeg: false})} className={`flex-1 flex flex-col items-center justify-center p-4 border-2 rounded-2xl transition-all ${!profile.isVeg ? 'border-zomato-red bg-red-50 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <span className="text-2xl mb-1">🍗</span>
                      <span className={`font-bold text-sm ${!profile.isVeg ? 'text-zomato-red' : 'text-gray-600'}`}>Veg & Non-Veg</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-3 block text-gray-700">Cuisine Types</label>
                  <div className="flex flex-wrap gap-2">
                    {cuisines.map(c => (
                      <button type="button" key={c} onClick={() => handleToggleArray('cuisineTypes', c)}
                        className={`px-5 py-2.5 text-sm font-semibold rounded-full border transition-all ${profile.cuisineTypes?.includes(c) ? 'bg-gray-900 text-white border-gray-900 shadow-md scale-105' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-3 block text-gray-700">Meals Offered</label>
                  <div className="flex flex-wrap gap-2">
                    {meals.map(m => (
                      <button type="button" key={m} onClick={() => handleToggleArray('mealTypes', m)}
                        className={`px-5 py-2.5 text-sm font-semibold rounded-full border transition-all ${profile.mealTypes?.includes(m) ? 'bg-gray-900 text-white border-gray-900 shadow-md scale-105' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}>
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Sidebar - Right */}
          <div className="space-y-8">
            
            {/* Section 3: Pricing & Capacity */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span>💰</span> Pricing & Capacity
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Max Capacity (Students)</label>
                  <Input type="number" value={profile.capacityMax || ''} onChange={e => setProfile({...profile, capacityMax: Number(e.target.value)})} required className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all focus:ring-4 focus:ring-zomato-red/10 font-bold" />
                </div>
                
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <label className="text-sm font-semibold mb-4 block text-gray-700">Price per Student / Day</label>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 font-medium w-8">Min</span>
                      <Input type="number" value={profile.pricePerStudentDay?.min || ''} onChange={e => setProfile({...profile, pricePerStudentDay: {...profile.pricePerStudentDay, min: Number(e.target.value)}})} required className="h-12 text-base rounded-xl bg-white border-gray-200 focus:ring-2 focus:ring-zomato-red/20 font-bold" />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 font-medium w-8">Max</span>
                      <Input type="number" value={profile.pricePerStudentDay?.max || ''} onChange={e => setProfile({...profile, pricePerStudentDay: {...profile.pricePerStudentDay, max: Number(e.target.value)}})} required className="h-12 text-base rounded-xl bg-white border-gray-200 focus:ring-2 focus:ring-zomato-red/20 font-bold" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Promotions */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-6 sm:p-8 border border-red-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-zomato-red/5 rounded-full -mr-10 -mt-10 blur-xl"></div>
              <h2 className="text-lg font-bold text-gray-900 mb-2 relative z-10">Promotions</h2>
              <p className="text-sm text-gray-600 mb-6 relative z-10">Attract more institutions by offering a free trial meal to their admins.</p>
              
              <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-red-100 relative z-10">
                <span className="font-bold text-gray-800 text-sm">Offer Free Trial Meal</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={profile.trialAvailable || false} onChange={(e) => setProfile({...profile, trialAvailable: e.target.checked})} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-zomato-red"></div>
                </label>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
