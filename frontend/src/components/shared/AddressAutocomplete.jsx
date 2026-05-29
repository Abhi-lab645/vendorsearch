import { useState, useEffect, useRef } from 'react';
import { Input } from '../ui/input';

export default function AddressAutocomplete({ value, onChange, placeholder, className, onSelect }) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    // Close dropdown when clicking outside
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!value || value.length < 3) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      // Don't search if the user just selected a suggestion
      if (!showDropdown) return;
      
      setLoading(true);
      try {
        const encoded = encodeURIComponent(value);
        // Using Nominatim for autocomplete - removed country restrictions for global search
        const url = `https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&addressdetails=1&limit=5`;
        const res = await fetch(url, {
          headers: { 'Accept-Language': 'en', 'User-Agent': 'MessConnect/1.0' }
        });
        const data = await res.json();
        setSuggestions(data || []);
      } catch (err) {
        console.error('Autocomplete error:', err);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [value, showDropdown]);

  const handleSelect = (suggestion) => {
    onChange(suggestion.display_name);
    setShowDropdown(false);
    if (onSelect) {
      onSelect({
        lat: parseFloat(suggestion.lat),
        lng: parseFloat(suggestion.lon),
        displayName: suggestion.display_name
      });
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <Input
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setShowDropdown(true);
        }}
        onFocus={() => {
          if (value && value.length >= 3) setShowDropdown(true);
        }}
        placeholder={placeholder}
        className={className}
      />
      
      {showDropdown && (suggestions.length > 0 || loading) && (
        <div className="absolute z-50 w-full mt-1 bg-white/85 backdrop-blur-xl border border-white/60 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] max-h-60 overflow-y-auto">
          {loading ? (
            <div className="p-3 text-sm text-gray-500 text-center animate-pulse">Loading suggestions...</div>
          ) : (
            <ul className="py-1">
              {suggestions.map((item, index) => (
                <li
                  key={item.place_id || index}
                  onClick={() => handleSelect(item)}
                  className="px-4 py-2.5 hover:bg-black/5 cursor-pointer text-sm text-left border-b border-gray-100/50 last:border-0 transition-colors"
                >
                  <div className="font-medium text-gray-800 line-clamp-1">
                    {item.display_name.split(',')[0]}
                  </div>
                  <div className="text-xs text-gray-500 line-clamp-1">
                    {item.display_name}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
