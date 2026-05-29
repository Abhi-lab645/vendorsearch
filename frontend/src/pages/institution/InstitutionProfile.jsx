import { useState, useEffect } from 'react';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';
import { Input } from '../../components/ui/input';

export default function InstitutionProfile() {
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/institutions/me/profile')
      .then(res => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/institutions/me/profile', {
        name: profile.name,
        type: profile.type,
        address: profile.address,
        studentCount: Number(profile.studentCount),
        phone: profile.phone
      });
      toast.success('Profile updated successfully! ✨');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading profile...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Institution Profile</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium mb-1 block">Institution Name</label>
              <Input value={profile.name || ''} onChange={e => setProfile({...profile, name: e.target.value})} required />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Type</label>
              <select 
                className="w-full h-10 px-3 border rounded-md text-sm bg-white outline-none focus:ring-2 focus:ring-zomato-red/20 border-input"
                value={profile.type || 'hostel'} 
                onChange={e => setProfile({...profile, type: e.target.value})}
              >
                <option value="hostel">Hostel</option>
                <option value="pg">PG</option>
                <option value="college">College</option>
                <option value="company">Company</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Full Address</label>
            <Input value={profile.address || ''} onChange={e => setProfile({...profile, address: e.target.value})} required />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium mb-1 block">Student Count</label>
              <Input type="number" value={profile.studentCount || ''} onChange={e => setProfile({...profile, studentCount: e.target.value})} required />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Phone Number</label>
              <Input value={profile.phone || ''} onChange={e => setProfile({...profile, phone: e.target.value})} required />
            </div>
          </div>

          <div className="flex justify-end border-t pt-6">
            <Button type="submit" className="bg-zomato-red hover:bg-red-700 text-white px-8" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
