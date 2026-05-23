import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaFilter } from 'react-icons/fa';
import CourseCard from '../components/CourseCard';

const COURSES_DATA = [
  {
    id: 1,
    title: 'Advanced React Patterns',
    description: 'Learn modern React patterns, performance optimization, and custom hooks.',
    category: 'Development',
    price: 89.99,
    rating: 4.8,
    reviews: 1240,
    duration: '12h 30m',
    lessons: 45,
    instructor: 'Sarah Drasner',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    title: 'UI/UX Design Masterclass',
    description: 'Master Figma, design systems, and user psychology from scratch.',
    category: 'Design',
    price: 95.00,
    rating: 4.9,
    reviews: 2150,
    duration: '18h 15m',
    lessons: 62,
    instructor: 'Gary Simon',
    color: 'bg-pink-500'
  },
  {
    id: 3,
    title: 'Data Science with Python',
    description: 'Practical data analysis, pandas, and machine learning models.',
    category: 'Data Science',
    price: 110.00,
    rating: 4.7,
    reviews: 890,
    duration: '24h 00m',
    lessons: 85,
    instructor: 'Jose Portilla',
    color: 'bg-green-500'
  },
  {
    id: 4,
    title: 'Digital Marketing 101',
    description: 'Grow any business with SEO, social media, and paid ads.',
    category: 'Business',
    price: 49.99,
    rating: 4.6,
    reviews: 3200,
    duration: '8h 45m',
    lessons: 30,
    instructor: 'Seth Godin',
    color: 'bg-purple-500'
  },
  {
    id: 5,
    title: 'Fullstack Next.js',
    description: 'Build production-ready apps with Next.js 14, Prisma, and PostgreSQL.',
    category: 'Development',
    price: 120.00,
    rating: 4.9,
    reviews: 1120,
    duration: '15h 20m',
    lessons: 50,
    instructor: 'Lee Robinson',
    color: 'bg-slate-800'
  },
  {
    id: 6,
    title: 'Typography for Web',
    description: 'Learn how to choose, pair, and style fonts for the web.',
    category: 'Design',
    price: 39.99,
    rating: 4.8,
    reviews: 450,
    duration: '4h 30m',
    lessons: 15,
    instructor: 'Jessica Hische',
    color: 'bg-orange-500'
  }
];

const CATEGORIES = ['All', 'Development', 'Design', 'Data Science', 'Business'];

export default function Courses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCourses = COURSES_DATA.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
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
          Explore Our Catalog
        </motion.h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Find the perfect course to advance your career. We have world-class instructors ready to guide you.
        </p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-10 sticky top-20 z-40 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search courses..." 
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

      {filteredCourses.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">No courses found</h3>
          <p className="text-slate-500">Try adjusting your search or filters.</p>
          <button 
            onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
            className="mt-6 text-indigo-600 font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
