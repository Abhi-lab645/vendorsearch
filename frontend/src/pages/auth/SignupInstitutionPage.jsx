import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export default function SignupInstitutionPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    institutionName: '', type: 'hostel', address: '', studentCount: '', phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const setAuth = useAuthStore(state => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/signup', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: 'institution',
        institutionName: formData.institutionName,
        type: formData.type,
        address: formData.address,
        studentCount: Number(formData.studentCount),
        phone: formData.phone,
        location: { type: 'Point', coordinates: [77.5946, 12.9716] }
      });
      
      const { user, accessToken, refreshToken } = res.data;
      localStorage.setItem('refreshToken', refreshToken);
      setAuth(user, accessToken);
      navigate('/institution/dashboard');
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
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1920" 
          alt="University Campus" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
        />
        <div className="relative z-20 flex flex-col justify-end h-full p-16 pb-24 text-white">
          <span className="inline-block py-1.5 px-3 rounded-full bg-white/20 border border-white/30 text-white font-bold text-sm mb-6 w-fit tracking-wide backdrop-blur-md">For Hostels & Institutions</span>
          <h2 className="text-4xl xl:text-5xl font-bold mb-6 drop-shadow-md leading-tight">Provide the best food for your students.</h2>
          <p className="text-xl text-gray-200 drop-shadow max-w-md">Discover, compare, and partner with the top-rated mess kitchens and food vendors in your city. Ensure quality and save costs effortlessly.</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-7/12 xl:w-1/2 flex items-center justify-center p-6 sm:p-12 overflow-y-auto h-[calc(100vh-64px)] custom-scrollbar">
        <div className="w-full max-w-2xl animate-fade-up">
          
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Register your Institution</h1>
            <p className="text-gray-500 text-lg mb-6">Create an account to start searching for vendors.</p>
          </div>
          
          {error && <div className="bg-red-50/50 border border-red-200 text-red-600 p-4 rounded-xl mb-6 text-sm flex items-center gap-2"><span className="text-lg">⚠️</span> {error}</div>}

          <form onSubmit={handleSubmit} className="space-y-10">
            
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-8">
              
              {/* Account Details Column */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 pb-2 border-b border-gray-100">Account Details</h3>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Contact Person Name</label>
                  <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Warden / Manager Name" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                </div>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Email Address</label>
                  <Input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="admin@institution.com" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                </div>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Password</label>
                  <Input type="password" required minLength={6} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} placeholder="••••••••" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                </div>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Confirm Password</label>
                  <Input type="password" required minLength={6} value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} placeholder="••••••••" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                </div>
              </div>

              {/* Institution Details Column */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 pb-2 border-b border-gray-100">Institution Details</h3>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Institution Name</label>
                  <Input required value={formData.institutionName} onChange={e => setFormData({...formData, institutionName: e.target.value})} placeholder="E.g. Sunrise Boys Hostel" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                </div>
                
                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Institution Type</label>
                  <select 
                    className="w-full h-14 px-4 border rounded-xl text-base bg-gray-50/50 outline-none focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10 border-gray-200"
                    value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="hostel">Hostel</option>
                    <option value="pg">PG</option>
                    <option value="college">College</option>
                    <option value="company">Corporate / Company</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Total Students</label>
                    <Input type="number" required value={formData.studentCount} onChange={e => setFormData({...formData, studentCount: e.target.value})} placeholder="Capacity" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-gray-700">Phone</label>
                    <Input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+91" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-2 block text-gray-700">Full Address</label>
                  <Input required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} placeholder="Street, Landmark, City" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
                </div>
              </div>

            </div>

            <Button type="submit" className="w-full bg-gray-900 hover:bg-black text-white h-16 text-lg font-bold rounded-xl shadow-[0_4px_14px_0_rgba(0,0,0,0.39)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.23)] transition-all hover:-translate-y-0.5 mt-8" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Institution Account'}
            </Button>
          </form>

          <div className="mt-10 pt-6 border-t border-gray-100 text-center text-sm font-medium text-gray-500">
            Already registered? <Link to="/auth/login" className="text-gray-900 font-bold hover:underline">Log in here</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
