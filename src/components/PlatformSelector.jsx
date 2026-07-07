import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock } from 'lucide-react';

export function PlatformSelector() {
  const [platforms, setPlatforms] = useState(['Bilibili']);
  const options = [
    { name: 'Bilibili', supported: true },
    { name: 'TikTok/Douyin', supported: false },
    { name: 'Little Red Book', supported: false },
    { name: 'YouTube Short', supported: false },
  ];

  const togglePlatform = (platform) => {
    const option = options.find(o => o.name === platform);
    if (!option || !option.supported) return;
    
    setPlatforms(prev => 
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-mono text-emerald-600 tracking-tight mb-2">[INITIALIZE ANALYSIS TARGET]</h3>
      <p className="opacity-85 text-gray-500 mb-6 font-mono text-sm">Select platform sources to run scripts</p>
      
      <div className="flex flex-wrap gap-3 mb-4">
        {options.map((option) => (
          <motion.button
            key={option.name}
            whileHover={option.supported ? { scale: 1.02 } : {}}
            whileTap={option.supported ? { scale: 0.98 } : {}}
            onClick={() => togglePlatform(option.name)}
            disabled={!option.supported}
            className={`px-4 py-2 rounded-full border transition-all duration-200 flex items-center gap-2 ${
              platforms.includes(option.name)
                ? 'bg-emerald-500 text-white font-semibold shadow-md shadow-emerald-500/20 border-emerald-500'
                : option.supported
                  ? 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                  : 'bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed'
            }`}
          >
            {option.name}
            {platforms.includes(option.name) && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Check className="inline-block w-4 h-4" />
              </motion.span>
            )}
            {!option.supported && (
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span className="text-xs">soon</span>
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {platforms.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="font-mono text-xs text-red-500"
          >
            :: system status: awaiting target selection...
          </motion.div>
        ) : (
          <motion.div
            key="active"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gray-50 border border-emerald-200 rounded-2xl p-4"
          >
            <span className="text-emerald-600 font-mono text-sm">ENGINE READY TO DECONSTRUCT: </span>
            <span className="text-emerald-700 font-mono text-sm">{platforms.join(', ')}</span>
            <span className="ml-4 text-emerald-600 uppercase font-mono text-xs tracking-wider animate-pulse">RUN COUNTER-SCRIPT</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}