import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import GigList from './pages/GigList';
import GigDetails from './pages/GigDetails';
import BidsList from './pages/BidsList';
import NotificationBell from './components/NotificationBell';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateGig from './pages/CreateGig';
import MyGigs from './pages/MyGigs';
import MyBids from './pages/MyBids';

function AppContent() {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="animate-pulse text-xl font-semibold text-gray-600">
          Loading GigFlow...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <Link
              to="/"
              className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
            >
              GigFlow
            </Link>

            {/* Links */}
            <div className="flex items-center space-x-3 md:space-x-6">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `font-medium transition ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`
                }
              >
                Browse Gigs
              </NavLink>

              {user ? (
                <>
                  <NavLink
                    to="/my-gigs"
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? 'text-blue-600'
                          : 'text-gray-600 hover:text-gray-900'
                      }`
                    }
                  >
                    My Gigs
                  </NavLink>

                  <NavLink
                    to="/my-bids"
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? 'text-blue-600'
                          : 'text-gray-600 hover:text-gray-900'
                      }`
                    }
                  >
                    My Bids
                  </NavLink>

                  <NotificationBell />

                  <button
                    onClick={logout}
                    className="ml-2 rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-red-600 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="font-medium text-gray-600 hover:text-gray-900 transition"
                  >
                    Login
                  </NavLink>

                  <NavLink
                    to="/register"
                    className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 transition"
                  >
                    Sign Up
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<GigList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create-gig" element={<CreateGig />} />
          <Route path="/my-gigs" element={<MyGigs />} />
          <Route path="/my-bids" element={<MyBids />} />
          <Route path="/gigs/:id" element={<GigDetails />} />
          <Route path="/gigs/:gigId/bids" element={<BidsList />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <Router>
          <AppContent />
        </Router>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;