import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export default function SignupVendorPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', phone: '',
    businessName: '',
    cuisineTypes: [],
    isVeg: true,
    mealTypes: [],
    capacityMax: '',
    priceMin: '', priceMax: '',
    address: '', yearsOfExperience: '', fssaiNumber: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const setAuth = useAuthStore(state => state.setAuth);

  const cuisines = ['North Indian', 'South Indian', 'Jain', 'Multi-cuisine'];
  const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  const handleToggleArray = (field, value) => {
    setFormData(prev => {
      const arr = prev[field];
      return { ...prev, [field]: arr.includes(value) ? arr.filter(i => i !== value) : [...arr, value] };
    });
  };

  const nextStep = () => {
    if (step === 1 && formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }
    setError('');
    setStep(s => s + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step !== 3) return nextStep();
    
    setError('');
    setLoading(true);

    try {
      const payload = {
        name: formData.name, email: formData.email, password: formData.password, role: 'vendor', phone: formData.phone,
        businessName: formData.businessName,
        cuisineTypes: formData.cuisineTypes,
        isVeg: formData.isVeg,
        mealTypes: formData.mealTypes,
        capacityMax: Number(formData.capacityMax),
        pricePerStudentDay: { min: Number(formData.priceMin), max: Number(formData.priceMax) },
        address: formData.address,
        yearsOfExperience: Number(formData.yearsOfExperience) || 0,
        fssaiNumber: formData.fssaiNumber,
        // Mock location for signup, user updates it later on map
        location: { type: 'Point', coordinates: [77.5946, 12.9716] } 
      };

      const res = await api.post('/auth/signup', payload);
      const { user, accessToken, refreshToken } = res.data;
      localStorage.setItem('refreshToken', refreshToken);
      setAuth(user, accessToken);
      navigate('/vendor/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex bg-white font-sans">
      
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 relative bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=1920" 
          alt="Professional Kitchen" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
        />
        <div className="relative z-20 flex flex-col justify-end h-full p-16 pb-24 text-white">
          <span className="inline-block py-1.5 px-3 rounded-full bg-zomato-red/20 border border-zomato-red/30 text-white font-bold text-sm mb-6 w-fit tracking-wide backdrop-blur-md">For Kitchens</span>
          <h2 className="text-4xl xl:text-5xl font-bold mb-6 drop-shadow-md leading-tight">Grow your food business with MessConnect.</h2>
          <p className="text-xl text-gray-200 drop-shadow max-w-md">Connect directly with hostels and institutions in your city. Manage leads, customize menus, and expand your reach.</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-7/12 xl:w-1/2 flex items-center justify-center p-6 sm:p-12 overflow-y-auto h-[calc(100vh-64px)] custom-scrollbar">
        <div className="w-full max-w-xl animate-fade-up">
          
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Partner with us</h1>
            <p className="text-gray-500 text-lg mb-6">Create your kitchen profile in just a few steps.</p>
            
            {/* Beautiful Progress Bar */}
            <div className="flex gap-2 w-full">
              {[1,2,3].map(i => (
                <div key={i} className={`h-2 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-zomato-red shadow-[0_0_10px_rgba(226,55,68,0.4)]' : 'bg-gray-100'}`} />
              ))}
            </div>
            <p className="text-right text-xs font-semibold text-gray-400 mt-2 uppercase tracking-widest">Step {step} of 3</p>
          </div>
          
          {error && <div className="bg-red-50/50 border border-red-200 text-red-600 p-4 rounded-xl mb-6 text-sm flex items-center gap-2"><span className="text-lg">⚠️</span> {error}</div>}

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* STEP 1: Account Details */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-xl font-bold text-gray-800 pb-2 border-b border-gray-100">Account Details</h3>
                
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Full Name</label>
                    <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Owner Name" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Phone Number</label>
                    <Input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+91 9876543210" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Email Address</label>
                  <Input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="kitchen@example.com" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                </div>
                
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Password</label>
                    <Input type="password" required minLength={6} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} placeholder="••••••••" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Confirm Password</label>
                    <Input type="password" required minLength={6} value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} placeholder="••••••••" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Business Details */}
            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-xl font-bold text-gray-800 pb-2 border-b border-gray-100">Business Profile</h3>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Kitchen / Business Name</label>
                  <Input required value={formData.businessName} onChange={e => setFormData({...formData, businessName: e.target.value})} placeholder="E.g. Sharma Ji Da Dhaba" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                </div>
                
                <div>
                  <label className="text-sm font-semibold mb-3 block text-gray-700">Dietary Focus</label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className={`relative flex flex-col items-center justify-center p-4 border-2 rounded-2xl cursor-pointer transition-all ${formData.isVeg ? 'border-green-500 bg-green-50 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <input type="radio" name="veg" checked={formData.isVeg} onChange={() => setFormData({...formData, isVeg: true})} className="sr-only" />
                      <span className="text-2xl mb-2">🌿</span>
                      <span className={`font-bold ${formData.isVeg ? 'text-green-700' : 'text-gray-600'}`}>Pure Veg</span>
                    </label>
                    <label className={`relative flex flex-col items-center justify-center p-4 border-2 rounded-2xl cursor-pointer transition-all ${!formData.isVeg ? 'border-zomato-red bg-red-50 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <input type="radio" name="veg" checked={!formData.isVeg} onChange={() => setFormData({...formData, isVeg: false})} className="sr-only" />
                      <span className="text-2xl mb-2">🍗</span>
                      <span className={`font-bold ${!formData.isVeg ? 'text-zomato-red' : 'text-gray-600'}`}>Veg & Non-Veg</span>
                    </label>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <label className="text-sm font-semibold mb-3 block text-gray-700">Cuisine Types</label>
                    <div className="flex flex-wrap gap-2">
                      {cuisines.map(c => (
                        <button type="button" key={c} onClick={() => handleToggleArray('cuisineTypes', c)}
                          className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${formData.cuisineTypes.includes(c) ? 'bg-gray-900 text-white border-gray-900 shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}>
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
                          className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${formData.mealTypes.includes(m) ? 'bg-gray-900 text-white border-gray-900 shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}>
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-5">
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Max Capacity</label>
                    <Input type="number" placeholder="Students/day" required value={formData.capacityMax} onChange={e => setFormData({...formData, capacityMax: e.target.value})} className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Price Min (₹)</label>
                    <Input type="number" placeholder="₹/day" required value={formData.priceMin} onChange={e => setFormData({...formData, priceMin: e.target.value})} className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Price Max (₹)</label>
                    <Input type="number" placeholder="₹/day" required value={formData.priceMax} onChange={e => setFormData({...formData, priceMax: e.target.value})} className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white" />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Location & Compliance */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-xl font-bold text-gray-800 pb-2 border-b border-gray-100">Location & Compliance</h3>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Kitchen Address</label>
                  <Input required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} placeholder="Full street address, Landmark, City" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                  <p className="text-xs font-medium text-gray-400 mt-2 flex items-center gap-1">📍 You can precisely pin this on a map later from your dashboard.</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Years of Experience</label>
                    <Input type="number" required value={formData.yearsOfExperience} onChange={e => setFormData({...formData, yearsOfExperience: e.target.value})} placeholder="E.g. 5" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">FSSAI Number <span className="font-normal text-gray-400">(Optional)</span></label>
                    <Input value={formData.fssaiNumber} onChange={e => setFormData({...formData, fssaiNumber: e.target.value})} placeholder="14-digit license" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white" />
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-4 pt-8">
              {step > 1 && (
                <Button type="button" variant="outline" onClick={() => setStep(s => s - 1)} className="w-1/3 h-14 text-lg font-bold rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50">
                  Back
                </Button>
              )}
              <Button type="submit" className="flex-1 bg-zomato-red hover:bg-[#c92f3b] text-white h-14 text-lg font-bold rounded-xl shadow-[0_4px_14px_0_rgba(226,55,68,0.39)] hover:shadow-[0_6px_20px_rgba(226,55,68,0.23)] transition-all hover:-translate-y-0.5" disabled={loading}>
                {loading ? 'Processing...' : step === 3 ? 'Create Kitchen Account' : 'Continue'}
              </Button>
            </div>
          </form>

          {step === 1 && (
            <div className="mt-10 pt-6 border-t border-gray-100 text-center text-sm font-medium text-gray-500">
              Already a partner? <Link to="/auth/login" className="text-zomato-red font-bold hover:underline">Log in</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
