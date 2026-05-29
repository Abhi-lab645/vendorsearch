import { useState, useEffect } from 'react';
import api from '../../api/axiosInstance';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';

export default function VendorLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');

  const fetchLeads = async () => {
    try {
      const res = await api.get('/vendors/me/leads');
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleReplySubmit = async (id) => {
    if (!replyText.trim()) return;
    try {
      await api.put(`/vendors/me/leads/${id}/reply`, { reply: replyText });
      setReplyingTo(null);
      setReplyText('');
      fetchLeads();
      toast.success('Reply sent successfully! ✨');
    } catch (err) {
      toast.error('Failed to send reply');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading leads...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Enquiries & Leads</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {leads.length === 0 ? (
          <div className="p-12 text-center text-gray-500">No leads found.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {leads.map(lead => (
              <div key={lead._id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg text-gray-900">{lead.institutionId.name}</h3>
                      <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded uppercase tracking-wider">{lead.institutionId.type}</span>
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                        lead.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                        lead.status === 'replied' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm bg-white p-3 border rounded-lg">
                      <div>
                        <div className="text-gray-500 text-xs">Students</div>
                        <div className="font-medium">{lead.studentCount || 'Not specified'}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs">Budget/Day</div>
                        <div className="font-medium">{lead.budgetPerDay ? `₹${lead.budgetPerDay}` : 'Not specified'}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs">Start Date</div>
                        <div className="font-medium">{lead.startDate ? new Date(lead.startDate).toLocaleDateString() : 'Flexible'}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs">Phone</div>
                        <div className="font-medium">{lead.institutionId.phone || 'N/A'}</div>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <div className="text-xs text-gray-500 mb-1 font-medium">MESSAGE FROM INSTITUTION</div>
                      <p className="text-gray-800 text-sm whitespace-pre-wrap">{lead.message}</p>
                    </div>

                    {lead.status === 'replied' && (
                      <div className="mt-4 bg-green-50/50 p-4 rounded-lg border border-green-100 ml-4 border-l-4 border-l-green-500">
                        <div className="text-xs text-green-700 mb-1 font-medium">YOUR REPLY • {new Date(lead.repliedAt).toLocaleDateString()}</div>
                        <p className="text-gray-800 text-sm whitespace-pre-wrap">{lead.vendorReply}</p>
                      </div>
                    )}

                    {replyingTo === lead._id ? (
                      <div className="mt-4">
                        <textarea 
                          className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-zomato-red/20 outline-none"
                          rows="4"
                          placeholder="Type your reply here..."
                          value={replyText}
                          onChange={e => setReplyText(e.target.value)}
                        ></textarea>
                        <div className="flex gap-2 mt-2 justify-end">
                          <Button variant="outline" size="sm" onClick={() => setReplyingTo(null)}>Cancel</Button>
                          <Button size="sm" className="bg-zomato-red hover:bg-red-700 text-white" onClick={() => handleReplySubmit(lead._id)}>Send Reply</Button>
                        </div>
                      </div>
                    ) : (
                      lead.status === 'pending' && (
                        <div className="mt-4 flex justify-end">
                          <Button variant="outline" className="border-zomato-red text-zomato-red hover:bg-red-50" onClick={() => { setReplyingTo(lead._id); setReplyText(''); }}>
                            Reply to Enquiry
                          </Button>
                        </div>
                      )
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
