import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { VideoAnalyzer } from '../components/VideoAnalyzer';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function ToolPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const prefilledUrl = location.state?.prefilledUrl || '';

  return (
    <div className="bg-primary text-primary font-sans selection:bg-accent-light selection:text-accent-text antialiased min-h-screen">
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-6 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <motion.button
            whileHover={{ x: -2 }}
            whileTap={{ x: 0 }}
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-muted hover:text-accent transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">{t.common.backToHome}</span>
          </motion.button>

          <h1 className="text-2xl md:text-3xl font-mono font-normal tracking-tight text-primary leading-[1.15] select-none">
            <span className="text-accent">&gt;</span> {t.tool.title}
          </h1>
          <p className="text-secondary mt-2">{t.tool.description}</p>
        </motion.div>

        <VideoAnalyzer prefilledUrl={prefilledUrl} />
      </main>
    </div>
  );
}