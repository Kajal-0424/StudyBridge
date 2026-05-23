import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FaHandHoldingHeart, FaEnvelopeOpenText } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="grid lg:grid-cols-3 gap-8 pb-10 mt-6">
      
      {/* Main Content Area */}
      <div className="lg:col-span-2 space-y-8">
        
        {/* Welcome Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden"
        >
          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold mb-2">Welcome back, {user?.name}! 👋</h1>
            <p className="text-indigo-100 mb-6 max-w-md">
              Thank you for being part of the StudyBridge community. Your donations make a huge impact on other students' lives.
            </p>
            <Link to="/donations/create" className="inline-block bg-white text-indigo-600 px-6 py-2.5 rounded-full font-bold shadow-sm hover:bg-indigo-50 transition-colors">
              Donate New Item
            </Link>
          </div>
          <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 text-9xl">
            <FaHandHoldingHeart />
          </div>
        </motion.div>

        {/* My Donations Section */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-slate-800">My Listed Donations</h2>
            <button className="text-indigo-600 font-medium hover:underline">View all</button>
          </div>
          
          <div className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm text-center">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-lg font-bold text-slate-800">No donations yet</h3>
            <p className="text-slate-500 mb-4">You haven't listed any items for donation.</p>
            <Link to="/donations/create" className="text-indigo-600 font-bold hover:underline">List an item now</Link>
          </div>
        </section>
      </div>

      {/* Sidebar Area */}
      <div className="space-y-8">
        {/* Quick Stats */}
        <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-lg text-slate-800 mb-6">Your Impact</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl text-center">
              <div className="text-indigo-500 flex justify-center mb-2 text-2xl"><FaHandHoldingHeart /></div>
              <div className="text-2xl font-extrabold text-slate-800">0</div>
              <div className="text-xs font-medium text-slate-500 uppercase mt-1">Items Donated</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl text-center">
              <div className="text-purple-500 flex justify-center mb-2 text-2xl"><FaEnvelopeOpenText /></div>
              <div className="text-2xl font-extrabold text-slate-800">0</div>
              <div className="text-xs font-medium text-slate-500 uppercase mt-1">Items Requested</div>
            </div>
          </div>
        </section>

        {/* My Requests */}
        <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-lg text-slate-800 mb-6">My Requests</h3>
          <div className="text-center py-6 text-slate-500 text-sm">
            You haven't requested any items yet.
          </div>
        </section>
      </div>

    </div>
  );
}
