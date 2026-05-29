import L from 'leaflet';

export const vendorIcon = L.divIcon({
  className: '',
  html: `<div style="width:28px;height:28px;background:#E23744;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 28],
});

export const searchLocationIcon = L.divIcon({
  className: '',
  html: `<div style="width:16px;height:16px;background:#1a73e8;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});
