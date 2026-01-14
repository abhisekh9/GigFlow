import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function GigDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [gig, setGig] = useState(null);
  const [message, setMessage] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGig();
  }, [id]);

  const fetchGig = async () => {
    try {
      const { data } = await axios.get(`/api/gigs/${id}`);
      setGig(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please login to submit a bid');
      navigate('/login');
      return;
    }

    try {
      await axios.post('/api/bids', {
        gigId: id,
        message,
        price: Number(price)
      });
      
      alert('Bid submitted successfully!');
      setMessage('');
      setPrice('');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit bid');
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!gig) return <div className="text-center py-8">Gig not found</div>;

  const isOwner = user && gig.ownerId._id === user.id;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold mb-4">{gig.title}</h1>
        
        <div className="flex items-center gap-4 mb-6 text-gray-600">
          <span className="bg-gray-100 px-3 py-1 rounded">
            Status: <span className="font-semibold">{gig.status}</span>
          </span>
          <span className="text-2xl font-bold text-green-600">₹{gig.budget}</span>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Description</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{gig.description}</p>
        </div>

        <div className="mb-8 text-sm text-gray-600">
          Posted by: <span className="font-semibold">{gig.ownerId.name}</span>
        </div>

        {isOwner ? (
          <button
            onClick={() => navigate(`/gigs/${id}/bids`)}
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 font-semibold"
          >
            View All Bids
          </button>
        ) : gig.status === 'open' && user && (
          <form onSubmit={handleBidSubmit} className="border-t pt-6">
            <h2 className="text-2xl font-semibold mb-4">Submit Your Bid</h2>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Your Proposed Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your price"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Message to Client</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Explain why you're the best fit..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold"
            >
              Submit Bid
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
