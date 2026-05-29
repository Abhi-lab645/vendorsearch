import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <Link to="/" className="text-zomato-red font-bold text-2xl tracking-tight block mb-2">
            MessConnect
          </Link>
          <p className="text-gray-500 text-sm">Find the Right Mess Vendor for Your Hostel</p>
        </div>
        
        <div className="flex gap-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-zomato-red">About Us</Link>
          <Link to="/" className="hover:text-zomato-red">Contact</Link>
          <Link to="/" className="hover:text-zomato-red">Privacy Policy</Link>
          <Link to="/" className="hover:text-zomato-red">Terms of Service</Link>
        </div>
        
        <div className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} MessConnect. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
