import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Copy, Check, RefreshCw, Loader2, History, X, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

export function VideoAnalyzer({ prefilledUrl = '' }) {
  const [url, setUrl] = useState(prefilledUrl);
  const [selectedTemplate, setSelectedTemplate] = useState('default');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  
  const { t, lang } = useLanguage();

  useEffect(() => {
    axios.get('/api/templates', { params: { lang } })
      .then(res => setTemplates(res.data.templates))
      .catch(() => {
        setTemplates([
          { id: 'default', name: t.tool.templates.default, description: '全面分析视频内容、受众、亮点和改进建议' },
          { id: 'copywriting', name: t.tool.templates.copywriting, description: '模仿视频风格创作同类主题文案' },
          { id: 'marketing', name: t.tool.templates.marketing, description: '制定视频营销推广方案' },
          { id: 'summary', name: t.tool.templates.summary, description: '简洁总结视频核心内容' },
        ]);
      });
  }, [lang, t]);

  useEffect(() => {
    const saved = localStorage.getItem('video_analysis_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (data) => {
    const newHistory = [{
      id: Date.now(),
      bvid: data.bvid,
      title: data.title,
      url: data.video_url,
      prompt: data.prompt,
      template: selectedTemplate,
      timestamp: Date.now(),
      up_name: data.up_name || '',
      view_count: data.view_count || 0,
      danmaku_count: data.danmaku_count || 0,
      like_count: data.like_count || 0,
      favorite_count: data.favorite_count || 0,
      coin_count: data.coin_count || 0,
      share_count: data.share_count || 0,
      tags: data.tags || [],
    }, ...history].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem('video_analysis_history', JSON.stringify(newHistory));
  };

  const handleAnalyze = async () => {
    if (!url.trim()) return;
    
    setIsLoading(true);
    setResult(null);
    
    try {
      const response = await axios.post('/api/analyze', {
        url: url.trim(),
        template: selectedTemplate,
        lang: lang,
      });
      setResult(response.data);
      if (response.data.success) {
        saveToHistory({ ...response.data.video_data, prompt: response.data.prompt });
      }
    } catch (error) {
      setResult({
        success: false,
        error: error.response?.data?.detail || t.tool.error,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (result?.prompt) {
      await navigator.clipboard.writeText(result.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const loadFromHistory = (item) => {
    setUrl(item.url);
    setSelectedTemplate(item.template);
    setResult({
      success: true,
      video_data: {
        bvid: item.bvid,
        title: item.title,
        video_url: item.url,
        up_name: item.up_name || '',
        view_count: item.view_count || 0,
        like_count: item.like_count || 0,
        favorite_count: item.favorite_count || 0,
        tags: item.tags || [],
      },
      prompt: item.prompt,
    });
    setShowHistory(false);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('video_analysis_history');
  };

  const formatNumber = (num) => {
    if (lang === 'zh') {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万';
      }
    }
    return num.toString();
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full max-w-3xl"
    >
      <div className="bg-card border border-color rounded-2xl p-6 shadow-theme">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t.tool.pasteUrl}
              className="w-full bg-input border border-color rounded-xl px-5 py-4 text-lg text-primary placeholder:text-muted focus:outline-none focus:border-focus focus:ring-1 focus:ring-focus transition-all font-mono"
              onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAnalyze}
                disabled={isLoading || !url.trim()}
                className="bg-accent text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-accent/20"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
                <span className="hidden sm:inline">{isLoading ? t.tool.analyzing : t.tool.analyzeButton}</span>
              </motion.button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                    selectedTemplate === template.id
                      ? 'bg-accent-light text-accent-text border-accent/30'
                      : 'bg-input text-secondary border-color hover:bg-secondary hover:text-accent'
                  }`}
                >
                  {template.name}
                </button>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center gap-2 px-3 py-1.5 bg-input text-secondary rounded-lg text-sm border border-color hover:bg-secondary hover:text-accent transition-colors"
            >
              <History className="w-4 h-4" />
              {t.tool.history}
              {history.length > 0 && (
                <span className="px-1.5 py-0.5 bg-accent-light text-accent-text rounded text-xs">
                  {history.length}
                </span>
              )}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-color"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-accent font-mono text-sm">[ANALYSIS HISTORY]</span>
                <button
                  onClick={clearHistory}
                  className="text-xs text-muted hover:text-red-500 transition-colors"
                >
                  {t.tool.clearHistory}
                </button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {history.length === 0 ? (
                  <p className="text-muted text-sm text-center py-4">{t.tool.noHistory}</p>
                ) : (
                  history.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 p-3 bg-input rounded-lg hover:bg-secondary transition-colors cursor-pointer border border-color"
                      onClick={() => loadFromHistory(item)}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-primary text-sm truncate">{item.title}</p>
                        <p className="text-muted text-xs">{formatTime(item.timestamp)}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-accent" />
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-6"
        >
          {!result.success ? (
            <div className="bg-red-50/20 border border-red-500/30 rounded-xl p-4 text-red-400">
              {result.error}
            </div>
          ) : (
            <>
              <div className="bg-card border border-color rounded-xl p-4 mb-4 shadow-theme">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-primary mb-1">{result.video_data.title}</h3>
                    {result.video_data.up_name && (
                      <p className="text-secondary text-sm">{t.tool.up}: {result.video_data.up_name}</p>
                    )}
                    <div className="flex gap-4 mt-2 text-sm">
                      {result.video_data.view_count !== undefined && (
                        <span className="text-accent">{t.tool.views} {formatNumber(result.video_data.view_count)}</span>
                      )}
                      {result.video_data.like_count !== undefined && (
                        <span className="text-cyan-400">{t.tool.likes} {formatNumber(result.video_data.like_count)}</span>
                      )}
                      {result.video_data.favorite_count !== undefined && (
                        <span className="text-purple-400">{t.tool.favorites} {formatNumber(result.video_data.favorite_count)}</span>
                      )}
                    </div>
                    {result.video_data.tags && result.video_data.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {result.video_data.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="px-2 py-0.5 bg-input rounded text-xs text-secondary"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-card border border-color rounded-xl overflow-hidden shadow-theme">
                <div className="flex items-center justify-between px-4 py-3 border-b border-color bg-input">
                  <span className="text-accent font-mono text-sm">[GENERATED PROMPT]</span>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setResult(null)}
                      className="px-3 py-1.5 bg-secondary text-secondary rounded-lg text-sm flex items-center gap-1.5 hover:bg-accent-light hover:text-accent-text transition-colors"
                    >
                      <X className="w-4 h-4" />
                      {t.tool.close}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCopy}
                      className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-1.5 transition-colors ${
                        copied 
                          ? 'bg-accent text-white' 
                          : 'bg-accent-light text-accent-text hover:bg-accent hover:text-white'
                      }`}
                    >
                      <span key={copied ? 'copied' : 'copy'} className="flex items-center gap-1.5">
                        {copied ? (
                          <><Check className="w-4 h-4" />{t.tool.copied}</>
                        ) : (
                          <><Copy className="w-4 h-4" />{t.tool.copyPrompt}</>
                        )}
                      </span>
                    </motion.button>
                  </div>
                </div>
                <div className="p-4">
                  <pre className="whitespace-pre-wrap text-primary font-mono text-sm leading-relaxed max-h-96 overflow-y-auto">
                    {result.prompt}
                  </pre>
                </div>
              </div>
            </>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}