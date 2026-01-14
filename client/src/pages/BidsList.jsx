import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function BidsList() {
  const { gigId } = useParams();
  const [bids, setBids] = useState([]);
  const [gig, setGig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [gigId]);

  const fetchData = async () => {
    try {
      const [bidsRes, gigRes] = await Promise.all([
        axios.get(`/api/bids/${gigId}`),
        axios.get(`/api/gigs/${gigId}`)
      ]);
      
      setBids(bidsRes.data);
      setGig(gigRes.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to fetch bids');
    } finally {
      setLoading(false);
    }
  };

  const handleHire = async (bidId) => {
    if (!confirm('Are you sure you want to hire this freelancer?')) return;

    try {
      await axios.patch(`/api/bids/${bidId}/hire`);
      alert('Freelancer hired successfully!');
      fetchData(); // Refresh data
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to hire freelancer');
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-3xl font-bold mb-2">Bids for: {gig?.title}</h1>
      <p className="text-gray-600 mb-6">Gig Status: <span className="font-semibold">{gig?.status}</span></p>

      {bids.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No bids yet</div>
      ) : (
        <div className="space-y-4">
          {bids.map(bid => (
            <div 
              key={bid._id} 
              className={`bg-white border rounded-lg p-6 ${
                bid.status === 'hired' ? 'border-green-500 bg-green-50' : 
                bid.status === 'rejected' ? 'border-red-300 bg-red-50' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{bid.freelancerId.name}</h3>
                  <p className="text-gray-600">{bid.freelancerId.email}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">₹{bid.price}</div>
                  <span className={`text-sm px-3 py-1 rounded ${
                    bid.status === 'hired' ? 'bg-green-200 text-green-800' :
                    bid.status === 'rejected' ? 'bg-red-200 text-red-800' :
                    'bg-yellow-200 text-yellow-800'
                  }`}>
                    {bid.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold mb-1">Message:</h4>
                <p className="text-gray-700">{bid.message}</p>
              </div>

              {bid.status === 'pending' && gig?.status === 'open' && (
                <button
                  onClick={() => handleHire(bid._id)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Hire This Freelancer
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
