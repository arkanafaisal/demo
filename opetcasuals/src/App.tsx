import { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, Layers, Activity } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { Logo } from './components/Logo';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-indigo-500/30">
      <Toaster theme="dark" position="top-right" />
      
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-white/5 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <Logo className="w-8 h-8" />
            <span>OpetCasuals</span>
          </div>
          <button 
            onClick={() => toast.success('Demo environment ready!')}
            className="text-sm px-4 py-2 bg-indigo-500 hover:bg-indigo-600 transition-colors rounded-full font-medium"
          >
            Check Status
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-sm mb-8"
        >
          <Activity className="w-4 h-4" />
          <span>Vite + React + Tailwind v4 + Shadcn</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-br from-white to-neutral-400 bg-clip-text text-transparent"
        >
          Beautiful UIs without <br/> backend complexity.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-neutral-400 text-lg md:text-xl max-w-2xl mb-10"
        >
          A completely mocked, highly interactive demo environment using Zustand, MSW, dan Faker.js to deliver a pristine user experience.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-4"
        >
          <button 
            onClick={() => {
              setCount(c => c + 1);
              toast(`Count incremented to ${count + 1}`);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-white text-black hover:bg-neutral-200 transition-all rounded-xl font-medium shadow-lg shadow-white/10"
          >
            <Rocket className="w-5 h-5" />
            Click me: {count}
          </button>
          <button 
            onClick={() => toast('Component library is coming soon!')}
            className="flex items-center gap-2 px-6 py-3 bg-neutral-900 border border-white/10 hover:bg-neutral-800 transition-all rounded-xl font-medium"
          >
            <Layers className="w-5 h-5" />
            View Components
          </button>
        </motion.div>
      </main>

      {/* Decorative Blur */}
      <div className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none -z-10" />
    </div>
  );
}
