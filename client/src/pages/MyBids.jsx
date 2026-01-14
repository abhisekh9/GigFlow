import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function MyBids() {
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchMyBids();
  }, [user]);

  const fetchMyBids = async () => {
    try {
      const { data } = await axios.get('/api/bids/user/my-bids');
      setBids(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!user) return <div className="text-center py-12">Please login</div>;

  const bidsByStatus = {
    hired: bids.filter(bid => bid.status === 'hired'),
    pending: bids.filter(bid => bid.status === 'pending'),
    rejected: bids.filter(bid => bid.status === 'rejected')
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Bids</h1>

      {Object.entries(bidsByStatus).map(([status, statusBids]) => (
        statusBids.length > 0 && (
          <div key={status} className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 capitalize">
              {status} Bids ({statusBids.length})
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {statusBids.map(bid => (
                <div key={bid._id} className={`p-6 rounded-lg border ${
                  status === 'hired' ? 'border-green-300 bg-green-50' :
                  status === 'rejected' ? 'border-red-300 bg-red-50' :
                  'border-gray-200'
                }`}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold">{bid.gigId.title}</h3>
                      <p className="text-sm text-gray-600">₹{bid.gigId.budget}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-green-600">₹{bid.price}</div>
                      <span className={`text-sm px-2 py-1 rounded-full ${
                        status === 'hired' ? 'bg-green-200 text-green-800' :
                        status === 'rejected' ? 'bg-red-200 text-red-800' :
                        'bg-yellow-200 text-yellow-800'
                      }`}>
                        {status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3 line-clamp-2">{bid.message}</p>
                  <Link
                    to={`/gigs/${bid.gigId._id}`}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View Gig Details
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  );
}
