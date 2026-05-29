import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const setAuth = useAuthStore(state => state.setAuth);

  const from = location.state?.from?.pathname || '/';

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      const { user, accessToken, refreshToken } = res.data;
      
      localStorage.setItem('refreshToken', refreshToken);
      setAuth(user, accessToken);
      
      if (from === '/') {
        navigate(`/${user.role}/dashboard`);
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex bg-white font-sans">
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1920" 
          alt="Mess Food" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
        />
        <div className="relative z-20 flex flex-col justify-end h-full p-16 pb-24 text-white">
          <h2 className="text-4xl font-bold mb-4 drop-shadow-md">Connect with the best mess vendors.</h2>
          <p className="text-xl text-gray-200 drop-shadow max-w-md">Seamlessly manage your institution's daily meals with trusted local partners.</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 animate-fade-up">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">Welcome back</h1>
            <p className="text-gray-500 text-lg">Log in to your MessConnect account</p>
          </div>
          
          {error && <div className="bg-red-50/50 border border-red-200 text-red-600 p-4 rounded-xl mb-6 text-sm flex items-center gap-2"><span className="text-lg">⚠️</span> {error}</div>}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="text-sm font-semibold mb-2 block text-gray-700">Email</label>
              <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="name@example.com" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
            </div>
            <div>
              <label className="text-sm font-semibold mb-2 block text-gray-700">Password</label>
              <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" className="h-14 text-base rounded-xl bg-gray-50/50 border-gray-200 focus:bg-white transition-all shadow-sm focus:ring-4 focus:ring-zomato-red/10" />
            </div>
            <Button type="submit" className="w-full bg-zomato-red hover:bg-[#c92f3b] text-white h-14 text-lg font-semibold rounded-xl mt-4 shadow-[0_4px_14px_0_rgba(226,55,68,0.39)] hover:shadow-[0_6px_20px_rgba(226,55,68,0.23)] transition-all hover:-translate-y-0.5" disabled={loading}>
              {loading ? 'Logging in...' : 'Log In'}
            </Button>
          </form>

          <div className="mt-12 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
            <p className="text-base mb-4">Don't have an account?</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
              <Link to="/auth/signup/vendor" className="font-semibold text-gray-700 hover:text-zomato-red transition-colors flex items-center gap-1"><span className="bg-gray-100 px-2 py-1 rounded-md text-xs">For Kitchens</span> Vendor Sign up</Link>
              <span className="hidden sm:block text-gray-300">|</span>
              <Link to="/auth/signup/institution" className="font-semibold text-gray-700 hover:text-zomato-red transition-colors flex items-center gap-1"><span className="bg-gray-100 px-2 py-1 rounded-md text-xs">For Hostels</span> Institution Sign up</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
