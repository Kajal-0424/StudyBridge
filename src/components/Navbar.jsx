import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBookOpen, FaUserCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-indigo-600">
          <FaBookOpen />
          <span>StudyBridge</span>
        </Link>
        <div className="hidden md:flex gap-6 text-slate-600 font-medium items-center">
          <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <Link to="/donations" className="hover:text-indigo-600 transition-colors">Browse</Link>
          {user && (
            <>
              <Link to="/donations/create" className="hover:text-indigo-600 transition-colors">Donate</Link>
              <Link to="/dashboard" className="hover:text-indigo-600 transition-colors">Dashboard</Link>
            </>
          )}
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                  {user.avatar || user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="hidden md:inline">{user.name}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="text-slate-500 hover:text-red-500 font-medium text-sm transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-slate-600 font-medium hover:text-indigo-600 transition-colors">
                Log in
              </Link>
              <Link to="/signup">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:bg-indigo-700 transition-colors"
                >
                  Sign Up
                </motion.button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
