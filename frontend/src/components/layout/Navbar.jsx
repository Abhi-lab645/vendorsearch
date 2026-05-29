import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '../ui/dropdown-menu';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Navigate to home first to escape the ProtectedRoute
    navigate('/');
    // Clear auth state slightly after to ensure ProtectedRoute doesn't hijack the redirect
    setTimeout(() => {
      logout();
    }, 50);
  };

  return (
    <nav className="sticky top-0 z-[100] w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to={isAuthenticated ? `/${user.role}/dashboard` : "/"} className="flex items-center gap-2 hover:scale-105 transition-transform duration-200">
          <img src="/logo.png" alt="MessConnect Logo" className="w-10 h-10 object-contain rounded-xl shadow-sm bg-white" />
          <span className="text-zomato-red font-black text-2xl md:text-3xl tracking-tighter">
            MessConnect
          </span>
        </Link>
        
        {!isAuthenticated && (
          <div className="flex items-center gap-2 md:gap-4">
            <Link to="/auth/login" className="text-gray-600 hover:text-zomato-red font-semibold transition-colors px-3 py-2 text-sm md:text-base">Log in</Link>
            <div className="hidden md:flex items-center gap-3">
              <Link to="/auth/signup/vendor">
                <Button variant="default" className="h-10 px-6 bg-zomato-red hover:bg-[#c92f3b] text-white shadow-[0_4px_14px_0_rgba(226,55,68,0.39)] hover:shadow-[0_6px_20px_rgba(226,55,68,0.23)] font-semibold rounded-full transition-all hover:-translate-y-0.5">
                  <span className="mr-2 text-base">👨‍🍳</span> For Kitchens
                </Button>
              </Link>
              <Link to="/auth/signup/institution">
                <Button variant="outline" className="h-10 px-6 bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50 font-semibold rounded-full shadow-sm transition-all hover:-translate-y-0.5">
                  <span className="mr-2 text-base">🏫</span> For Hostels
                </Button>
              </Link>
            </div>
          </div>
        )}

        {isAuthenticated && user.role === 'vendor' && (
          <>
            <div className="hidden md:flex items-center gap-6 text-gray-600">
              <Link to="/vendor/dashboard" className="hover:text-zomato-red font-medium">Dashboard</Link>
              <Link to="/vendor/leads" className="hover:text-zomato-red font-medium">Leads</Link>
              <Link to="/vendor/profile" className="hover:text-zomato-red font-medium">Profile</Link>
              <Link to="/vendor/service-area" className="hover:text-zomato-red font-medium">Service Area</Link>
            </div>
            <UserMenu user={user} onLogout={handleLogout} navigate={navigate} />
          </>
        )}

        {isAuthenticated && user.role === 'institution' && (
          <>
            <div className="hidden md:flex items-center gap-6 text-gray-600">
              <Link to="/institution/dashboard" className="hover:text-zomato-red font-medium">Dashboard</Link>
              <Link to="/institution/search" className="hover:text-zomato-red font-medium">Find Vendors</Link>
              <Link to="/institution/saved" className="hover:text-zomato-red font-medium">Saved</Link>
              <Link to="/institution/enquiries" className="hover:text-zomato-red font-medium">Enquiries</Link>
            </div>
            <UserMenu user={user} onLogout={handleLogout} navigate={navigate} />
          </>
        )}
      </div>
    </nav>
  );
}

function UserMenu({ user, onLogout, navigate }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors outline-none cursor-pointer">
        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
          {user.name.charAt(0)}
        </div>
        <span className="font-medium text-gray-700">{user.name}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => navigate(`/${user.role}/profile`)} className="cursor-pointer">
          My Profile
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onLogout} className="text-red-600 cursor-pointer">
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
