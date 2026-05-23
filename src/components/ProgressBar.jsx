import { motion } from 'framer-motion';

export default function ProgressBar({ progress, color = "bg-indigo-600" }) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1 text-sm font-medium">
        <span className="text-slate-600">Progress</span>
        <span className="text-slate-800">{progress}%</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-2.5 rounded-full ${color}`}
        ></motion.div>
      </div>
    </div>
  );
}
