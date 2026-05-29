import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosInstance';

export default function InstitutionEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await api.get('/institutions/me/enquiries');
        setEnquiries(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEnquiries();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading enquiries...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Enquiries</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {enquiries.length === 0 ? (
          <div className="p-12 text-center text-gray-500">You haven't sent any enquiries yet.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {enquiries.map(enquiry => (
              <div key={enquiry._id} className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                          <img src={enquiry.vendorId.photos?.[0] || 'https://via.placeholder.com/100'} className="w-full h-full object-cover" alt="" />
                        </div>
                        <div>
                          <Link to={`/vendors/${enquiry.vendorId.slug}`} className="font-bold text-lg text-gray-900 hover:text-zomato-red">
                            {enquiry.vendorId.businessName}
                          </Link>
                          <div className="text-xs text-gray-500 mt-1">Sent on {new Date(enquiry.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
                        enquiry.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                        enquiry.status === 'replied' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {enquiry.status}
                      </span>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mb-4">
                      <div className="text-xs text-gray-500 mb-1 font-medium">YOUR ENQUIRY</div>
                      <p className="text-gray-800 text-sm whitespace-pre-wrap">{enquiry.message}</p>
                      
                      <div className="flex gap-4 mt-3 text-xs text-gray-500">
                        {enquiry.studentCount && <div>Students: <span className="font-medium text-gray-700">{enquiry.studentCount}</span></div>}
                        {enquiry.budgetPerDay && <div>Budget: <span className="font-medium text-gray-700">₹{enquiry.budgetPerDay}/day</span></div>}
                        {enquiry.startDate && <div>Start Date: <span className="font-medium text-gray-700">{new Date(enquiry.startDate).toLocaleDateString()}</span></div>}
                      </div>
                    </div>

                    {enquiry.status === 'replied' && (
                      <div className="bg-green-50/50 p-4 rounded-lg border border-green-100 border-l-4 border-l-green-500 ml-4">
                        <div className="text-xs text-green-700 mb-1 font-medium">VENDOR'S REPLY • {new Date(enquiry.repliedAt).toLocaleDateString()}</div>
                        <p className="text-gray-800 text-sm whitespace-pre-wrap">{enquiry.vendorReply}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
