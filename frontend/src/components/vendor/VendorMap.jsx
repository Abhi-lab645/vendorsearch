import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import { vendorIcon, searchLocationIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function VendorMap({ vendors, searchLat, searchLng, radiusKm, onVendorHover }) {
  const center = [searchLat, searchLng];

  return (
    <MapContainer
      center={center}
      zoom={12}
      style={{ height: '100%', width: '100%' }}
      className="rounded-xl z-0"
    >
      <MapUpdater center={center} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={center} icon={searchLocationIcon} />

      <Circle
        center={center}
        radius={radiusKm * 1000}
        pathOptions={{ color: '#E23744', fillColor: '#E23744', fillOpacity: 0.05, weight: 1.5 }}
      />

      {vendors.map(vendor => (
        <Marker
          key={vendor._id}
          position={[vendor.location.coordinates[1], vendor.location.coordinates[0]]}
          icon={vendorIcon}
          eventHandlers={{ mouseover: () => onVendorHover && onVendorHover(vendor._id) }}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">{vendor.businessName}</p>
              <p className="text-gray-500">⭐ {vendor.avgRating.toFixed(1)} · {vendor.distanceKm} km</p>
              <Link to={`/vendors/${vendor.slug}`} className="text-zomato-red font-medium">
                View Profile →
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
