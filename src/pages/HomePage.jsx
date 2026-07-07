import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { BackgroundVideo } from '../components/BackgroundVideo';
import { useTypewriter } from '../hooks/useTypewriter';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function HomePage() {
  const { t, lang } = useLanguage();
  const titleText = lang === 'zh' ? "reverse engineering\nany viral content!" : "reverse engineering\nany viral content!";
  const { displayed, done } = useTypewriter(titleText, 38, 600);
  const navigate = useNavigate();

  return (
    <div className="relative bg-primary text-primary font-sans selection:bg-accent-light selection:text-accent-text antialiased overflow-x-hidden">
      <Navbar />
      
      <BackgroundVideo />

      <div className="relative z-10 w-full bg-transparent pb-8 lg:pb-0">
        <main id="hacker-hero" className="w-full max-w-7xl mx-auto px-6 pt-24 pb-8 min-h-screen flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <h1 className="text-3xl md:text-4xl lg:text-[48px] font-mono font-normal tracking-tight text-primary leading-[1.15] mb-3 select-none w-full whitespace-pre-wrap uppercase">
              {displayed}
              {!done && (
                <span className="inline-block w-[2px] h-[1.1em] bg-accent align-middle ml-[2px] animate-blink" />
              )}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-10"
          >
            <p className="text-lg md:text-xl text-secondary leading-relaxed font-normal max-w-2xl">
              {t.home.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/analyze')}
              className="group relative bg-gray-900 text-white px-8 py-5 rounded-xl font-semibold text-lg flex items-center gap-3 hover:bg-gray-800 transition-all shadow-xl shadow-gray-900/25"
            >
              <span>{t.home.startAnalyzing}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/10 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/tutorial')}
              className="group relative bg-input border border-color text-secondary px-8 py-5 rounded-xl font-semibold text-lg flex items-center gap-3 hover:bg-accent/10 hover:text-accent hover:border-accent/30 transition-all"
            >
              <span>{t.home.learnHow}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </main>
      </div>
    </div>
  );
}