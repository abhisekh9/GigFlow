import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function GigList() {
  const [gigs, setGigs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchGigs();
  }, [search]);

  const fetchGigs = async () => {
    try {
      const { data } = await axios.get(`/api/gigs${search ? `?search=${search}` : ''}`);
      setGigs(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Browse Gigs</h1>
        {user && (
          <Link 
            to="/create-gig" 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Post a Gig
          </Link>
        )}
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search gigs by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gigs.map(gig => (
            <div key={gig._id} className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-2">{gig.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{gig.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-green-600 font-bold">₹{gig.budget}</span>
                <Link 
                  to={`/gigs/${gig._id}`}
                  className="text-blue-600 hover:underline"
                >
                  View Details
                </Link>
              </div>
              <div className="mt-3 text-sm text-gray-500">
                Posted by: {gig.ownerId.name}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
