import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaFilter, FaMapMarkerAlt } from 'react-icons/fa';
import api from '../services/api';

const CATEGORIES = ['All', 'Books', 'Notes', 'Laptops', 'Stationery', 'Bags', 'Electronics', 'Study Materials', 'Other'];

export default function BrowseDonations() {
  const [donations, setDonations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In real app, fetch from backend API
    const fetchDonations = async () => {
      try {
        const response = await api.get('/donations');
        setDonations(response.data.data);
      } catch (err) {
        console.error(err);
        // Fallback mock data if backend isn't running yet
        setDonations([
          { _id: '1', title: 'Calculus Textbook 9th Ed', description: 'Used but in good condition.', category: 'Books', condition: 'Good', location: 'New York, NY', images: [''] },
          { _id: '2', title: 'HP Laptop i5', description: 'Works fine, battery life is 2 hrs.', category: 'Laptops', condition: 'Fair', location: 'Boston, MA', images: [''] }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchDonations();
  }, []);

  const filteredDonations = donations.filter(donation => {
    const matchesSearch = donation.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || donation.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-6">
      <div className="mb-10 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold text-slate-900 mb-4"
        >
          Browse Donations
        </motion.h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Find educational resources donated by other students.
        </p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-10 sticky top-20 z-40 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search items..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700 font-medium transition-all"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
          <div className="flex items-center gap-2 mr-2 text-slate-500 font-medium">
            <FaFilter /> Filters:
          </div>
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-colors ${
                activeCategory === category 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500 font-bold text-xl">Loading donations...</div>
      ) : filteredDonations.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredDonations.map((donation, index) => (
            <motion.div
              key={donation._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group flex flex-col h-full"
            >
              <div className="h-48 bg-slate-200 flex items-center justify-center">
                {donation.images && donation.images.length > 0 && donation.images[0] !== '' ? (
                  <img src={donation.images[0]} alt={donation.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-slate-400 font-medium">No Image Available</span>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded-md">
                    {donation.category}
                  </span>
                  <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                    donation.condition === 'New' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {donation.condition}
                  </span>
                </div>
                <h3 className="font-bold text-xl text-slate-800 mb-2">{donation.title}</h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-2">{donation.description}</p>
                <div className="mt-auto flex items-center text-slate-400 text-sm">
                  <FaMapMarkerAlt className="mr-1" /> {donation.location}
                </div>
                <button className="mt-4 w-full bg-indigo-50 text-indigo-600 font-bold py-2 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors">
                  Request Item
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">No donations found</h3>
          <p className="text-slate-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
