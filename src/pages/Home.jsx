import { motion } from 'framer-motion';
import { FaBook, FaLaptop, FaPen, FaHandHoldingHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative space-y-20 pb-16">
      {/* Full-Screen Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-400 to-pink-600 rounded-full blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-l from-yellow-300 to-orange-500 rounded-full blur-3xl"
        />
        {/* Animated grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10" width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" className="text-slate-400" />
        </svg>
      </div>

      {/* Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto mt-16 px-4 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-medium text-sm mb-6"
        >
          <FaHandHoldingHeart /> Student Support Platform
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6"
        >
          Share Resources, <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Empower Students</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto"
        >
          StudyBridge connects students who have unused educational resources with those who need them. Donate books, laptops, and study materials today.
        </motion.p>
        
        {/* Animated Hero Image with GIF-like effect */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-10 flex justify-center"
        >
          <div className="relative w-80 h-80 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center shadow-2xl overflow-hidden">
            {/* Animated rotating background shapes */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, linear: true }}
              className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-indigo-300 to-purple-300 rounded-full opacity-20 blur-2xl"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, linear: true }}
              className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-300 to-indigo-300 rounded-full opacity-20 blur-2xl"
            />
            {/* Main animated content */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative z-10 text-center"
            >
              <div className="text-6xl mb-4 animate-bounce">📚</div>
              <div className="text-5xl mb-2 animate-pulse">💻</div>
              <div className="text-4xl">🤝</div>
              <p className="text-sm font-bold text-slate-700 mt-6">Knowledge Sharing</p>
            </motion.div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to="/donations" className="bg-indigo-600 text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all">
            Browse Donations
          </Link>
          <Link to="/donations/create" className="bg-white text-indigo-600 border border-indigo-200 px-8 py-3.5 rounded-full font-bold shadow-sm hover:bg-indigo-50 hover:-translate-y-1 transition-all">
            Donate an Item
          </Link>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="relative z-10 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-10">What can you donate?</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <CategoryCard icon={<FaBook className="text-blue-500" />} title="Books" bg="bg-blue-50" />
          <CategoryCard icon={<FaLaptop className="text-purple-500" />} title="Laptops" bg="bg-purple-50" />
          <CategoryCard icon={<FaPen className="text-pink-500" />} title="Stationery" bg="bg-pink-50" />
          <CategoryCard icon={<FaHandHoldingHeart className="text-emerald-500" />} title="Study Materials" bg="bg-emerald-50" />
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div>
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
              <h3 className="text-xl font-bold mb-3">Upload an Item</h3>
              <p className="text-slate-400">Take a picture of the book or laptop you no longer need and post it on the platform.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
              <h3 className="text-xl font-bold mb-3">Receive Requests</h3>
              <p className="text-slate-400">Students in need will send a request to claim your donated item.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
              <h3 className="text-xl font-bold mb-3">Make an Impact</h3>
              <p className="text-slate-400">Connect with the student, hand over the item, and support their educational journey!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ icon, title, bg }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`${bg} p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-shadow hover:shadow-md border border-white/50 backdrop-blur-sm`}
    >
      <div className="text-4xl mb-4 bg-white p-4 rounded-xl shadow-sm">{icon}</div>
      <h3 className="font-bold text-slate-800">{title}</h3>
    </motion.div>
  );
}
