import { motion } from 'framer-motion';
import { FaStar, FaClock, FaBookOpen } from 'react-icons/fa';

export default function CourseCard({ course }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden bg-slate-200">
        {/* Placeholder image using random pattern or solid color if no image */}
        <div className={`w-full h-full ${course.color || 'bg-indigo-500'} flex items-center justify-center`}>
          <span className="text-white text-4xl opacity-50 font-bold">{course.category}</span>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-slate-800 shadow-sm">
          ${course.price}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded-md">
            {course.category}
          </span>
          <div className="flex items-center text-amber-400 text-sm font-bold">
            <FaStar className="mr-1" />
            <span>{course.rating}</span>
            <span className="text-slate-400 font-normal ml-1">({course.reviews})</span>
          </div>
        </div>
        
        <h3 className="font-bold text-xl text-slate-800 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-slate-500 text-sm mb-6 flex-grow line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center text-sm text-slate-500 mb-6 gap-4">
          <div className="flex items-center gap-1.5">
            <FaClock className="text-slate-400" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaBookOpen className="text-slate-400" />
            <span>{course.lessons} Lessons</span>
          </div>
        </div>
        
        <div className="mt-auto border-t border-slate-100 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-xs">
              {course.instructor.charAt(0)}
            </div>
            <span className="text-sm font-medium text-slate-700">{course.instructor}</span>
          </div>
          <button className="text-indigo-600 font-bold text-sm hover:text-indigo-800 transition-colors">
            View Details &rarr;
          </button>
        </div>
      </div>
    </motion.div>
  );
}
