import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function LanguageSwitcher() {
  const { lang, toggleLang } = useLanguage();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLang}
      className="flex items-center gap-2 px-3 py-2 bg-input border border-color rounded-lg text-sm font-medium text-secondary transition-colors hover:bg-secondary hover:text-accent"
      title={lang === 'zh' ? '切换到英文' : 'Switch to Chinese'}
    >
      <Globe className="w-4 h-4" />
      <span>{lang === 'zh' ? 'EN' : '中文'}</span>
    </motion.button>
  );
}