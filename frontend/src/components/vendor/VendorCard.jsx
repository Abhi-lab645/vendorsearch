import { StarIcon, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

export default function VendorCard({ vendor, isHighlighted }) {
  return (
    <div className={`group bg-white rounded-2xl shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-1 border ${isHighlighted ? 'border-zomato-red ring-2 ring-zomato-red/10' : 'border-gray-100'} overflow-hidden flex flex-col md:flex-row h-full md:h-48`}>
      <div className="w-full md:w-64 h-48 md:h-full flex-shrink-0 relative overflow-hidden">
        <img 
          src={vendor.photos?.[0] || 'https://via.placeholder.com/400x300?text=No+Photo'} 
          alt={vendor.businessName} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Gradient overlay for text readability if needed */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {vendor.trialAvailable && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-green-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Trial Available
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col justify-between flex-1 bg-white relative z-10">
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-xl flex items-center gap-1.5 text-gray-900 group-hover:text-zomato-red transition-colors">
                {vendor.businessName}
                {vendor.isVerified && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
              </h3>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-gray-500 text-sm font-medium">{vendor.cuisineTypes?.join(', ')}</span>
                <span className="text-gray-300">•</span>
                <div title={vendor.isVeg ? "Pure Veg" : "Non-Veg"} className={`w-4 h-4 border-2 ${vendor.isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center p-0.5 rounded-sm`}>
                  <div className={`w-2 h-2 rounded-full ${vendor.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="bg-green-600 text-white text-sm font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                {vendor.avgRating.toFixed(1)} <StarIcon className="w-3.5 h-3.5 fill-current" />
              </span>
              <span className="text-gray-500 text-xs font-medium mt-1.5 bg-gray-100 px-2 py-0.5 rounded-md">{vendor.distanceKm} km</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-5 text-sm text-gray-600">
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400">💰</span>
              <span className="font-bold text-gray-900">₹{vendor.pricePerStudentDay?.min} - ₹{vendor.pricePerStudentDay?.max}</span> /day
            </div>
            <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400">👥</span>
              Serves up to <span className="font-bold text-gray-900">{vendor.capacityMax}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-5 md:mt-0">
          <Link to={`/vendors/${vendor.slug}`}>
            <Button variant="outline" className="border-gray-200 text-gray-700 hover:border-zomato-red hover:text-zomato-red hover:bg-red-50 font-semibold rounded-xl px-6 transition-all duration-200 group-hover:border-zomato-red group-hover:text-zomato-red">
              View Profile
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
