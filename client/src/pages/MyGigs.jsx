import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function MyGigs() {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchMyGigs();
  }, [user]);

  const fetchMyGigs = async () => {
    try {
      const { data } = await axios.get('/api/gigs/user/my-gigs');
      setGigs(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!user) return <div className="text-center py-12">Please login</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Gigs</h1>
        <Link 
          to="/create-gig" 
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Post New Gig
        </Link>
      </div>

      {gigs.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No gigs posted yet. <Link to="/create-gig" className="text-blue-600 hover:underline">Create one now!</Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gigs.map(gig => (
            <div key={gig._id} className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md">
              <h3 className="text-xl font-semibold mb-2">{gig.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{gig.description}</p>
              <div className="flex justify-between items-center mb-3">
                <span className={`px-3 py-1 rounded text-sm ${
                  gig.status === 'open' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {gig.status.toUpperCase()}
                </span>
                <span className="text-green-600 font-bold">₹{gig.budget}</span>
              </div>
              {gig.status === 'open' && (
                <Link
                  to={`/gigs/${gig._id}/bids`}
                  className="w-full block text-center bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
                >
                  View Bids
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
