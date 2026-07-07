import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, TrendingUp, Play, Loader2, Zap, Eye, Heart, Bookmark, Share2, MessageSquare, X } from 'lucide-react';
import axios from 'axios';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export function RadarPage() {
  const { t, lang } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();
  
  const [trendingVideos, setTrendingVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    setIsLoading(true);
    axios.get('/api/trending', { params: { rid: 0, limit: 20 } })
      .then(res => setTrendingVideos(res.data.videos))
      .catch(() => setTrendingVideos([]))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('video_analysis_history');
    if (saved) {
      const history = JSON.parse(saved);
      const radarData = history.slice(0, 5).map(item => ({
        name: item.title.length > 12 ? item.title.slice(0, 12) + '...' : item.title,
        view: typeof item.view_count === 'number' ? item.view_count : 0,
        like: typeof item.like_count === 'number' ? item.like_count : 0,
        favorite: typeof item.favorite_count === 'number' ? item.favorite_count : 0,
        coin: typeof item.coin_count === 'number' ? item.coin_count : 0,
        danmaku: typeof item.danmaku_count === 'number' ? item.danmaku_count : 0,
        share: typeof item.share_count === 'number' ? item.share_count : 0,
      }));
      setHistoryData(radarData);
    }
  }, []);

  const formatNumber = (num) => {
    if (lang === 'zh') {
      if (num >= 10000) return (num / 10000).toFixed(1) + '万';
    } else {
      if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
      if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const normalizeData = (data) => {
    if (!data || data.length === 0) return [];
    const maxValues = {
      view: Math.max(...data.map(d => d.view), 1),
      like: Math.max(...data.map(d => d.like), 1),
      favorite: Math.max(...data.map(d => d.favorite), 1),
      coin: Math.max(...data.map(d => d.coin), 1),
      danmaku: Math.max(...data.map(d => d.danmaku), 1),
      share: Math.max(...data.map(d => d.share), 1),
    };
    return data.map(item => ({
      ...item,
      view: maxValues.view > 0 ? (item.view / maxValues.view) * 100 : 0,
      like: maxValues.like > 0 ? (item.like / maxValues.like) * 100 : 0,
      favorite: maxValues.favorite > 0 ? (item.favorite / maxValues.favorite) * 100 : 0,
      coin: maxValues.coin > 0 ? (item.coin / maxValues.coin) * 100 : 0,
      danmaku: maxValues.danmaku > 0 ? (item.danmaku / maxValues.danmaku) * 100 : 0,
      share: maxValues.share > 0 ? (item.share / maxValues.share) * 100 : 0,
    }));
  };

  const getRadarData = (data) => {
    const labels = lang === 'zh' 
      ? ['播放', '点赞', '收藏', '投币', '弹幕', '分享']
      : ['Views', 'Likes', 'Favorites', 'Coins', 'Danmaku', 'Shares'];
    const keys = ['view', 'like', 'favorite', 'coin', 'danmaku', 'share'];
    
    return labels.map((label, idx) => {
      const result = { name: label };
      data.forEach((item, itemIdx) => {
        result[`video${itemIdx}`] = item[keys[idx]] || 0;
      });
      return result;
    });
  };

  const radarLabels = lang === 'zh' 
    ? ['播放', '点赞', '收藏', '投币', '弹幕', '分享']
    : ['Views', 'Likes', 'Favorites', 'Coins', 'Danmaku', 'Shares'];

  const handleAnalyze = (url) => {
    navigate('/analyze', { state: { prefilledUrl: url } });
  };

  const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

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
          <h1 className="text-2xl md:text-3xl font-mono font-normal tracking-tight text-primary leading-[1.15] select-none">
            <span className="text-accent">&gt;</span> {t.radar.title}
          </h1>
          <p className="text-secondary mt-2">{t.radar.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-card border border-color rounded-xl p-4">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-center items-center py-12"
                  >
                    <Loader2 className="w-8 h-8 animate-spin text-accent" />
                  </motion.div>
                ) : trendingVideos.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 text-muted"
                  >
                    {t.radar.noData}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    {trendingVideos.map((video, index) => (
                      <motion.div
                        key={video.bvid}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-4 p-3 bg-input rounded-xl hover:bg-secondary transition-colors cursor-pointer group"
                        onClick={() => setSelectedVideo(video)}
                      >
                        <div className="flex-shrink-0">
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-lg font-bold">
                            #{video.rank}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-primary font-medium truncate group-hover:text-accent transition-colors">
                            {video.title}
                          </h3>
                          <p className="text-muted text-sm">{video.up_name}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-accent text-xs flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              {formatNumber(video.view_count)}
                            </span>
                            <span className="text-cyan-400 text-xs flex items-center gap-1">
                              <Heart className="w-3 h-3" />
                              {formatNumber(video.like_count)}
                            </span>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => { e.stopPropagation(); handleAnalyze(video.video_url); }}
                          className="flex-shrink-0 bg-accent text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 hover:bg-accent-hover transition-colors"
                        >
                          <Play className="w-4 h-4" />
                          {t.radar.analyze}
                        </motion.button>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card border border-color rounded-xl p-4">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-accent" />
                <h3 className="font-semibold text-primary">{t.radar.performanceRadar}</h3>
              </div>
              {historyData.length > 0 ? (
                <div className="space-y-2">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={getRadarData(normalizeData(historyData.slice(0, 3)))}>
                        <PolarGrid stroke={theme === 'dark' ? '#4b5563' : '#e5e7eb'} />
                        <PolarAngleAxis 
                          dataKey="name" 
                          tick={{ fill: theme === 'dark' ? '#9ca3af' : '#6b7280', fontSize: 11 }}
                        />
                        <PolarRadiusAxis 
                          angle={90} 
                          domain={[0, 100]} 
                          tick={{ fill: theme === 'dark' ? '#6b7280' : '#9ca3af', fontSize: 9 }}
                        />
                        {historyData.slice(0, 3).map((item, idx) => (
                          <Radar
                            key={idx}
                            name={item.name.length > 10 ? item.name.slice(0, 10) + '...' : item.name}
                            dataKey={`video${idx}`}
                            stroke={colors[idx % colors.length]}
                            fill={colors[idx % colors.length]}
                            fillOpacity={0.15}
                            strokeWidth={2}
                          />
                        ))}
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 text-sm">
                    {historyData.slice(0, 3).map((item, idx) => (
                      <span key={idx} className="flex items-center gap-1.5">
                        <span 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: colors[idx % colors.length] }}
                        />
                        <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                          {item.name.length > 12 ? item.name.slice(0, 12) + '...' : item.name}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted text-sm">
                  {t.radar.noHistoryData}
                </div>
              )}
            </div>

            <AnimatePresence>
              {selectedVideo && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="bg-card border border-color rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-primary">{t.radar.videoDetail}</h3>
                    <button
                      onClick={() => setSelectedVideo(null)}
                      className="text-muted hover:text-accent transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <h4 className="text-primary font-medium mb-2">{selectedVideo.title}</h4>
                  <p className="text-muted text-sm mb-3">{selectedVideo.up_name}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1 text-accent">
                      <Eye className="w-4 h-4" />
                      {formatNumber(selectedVideo.view_count)}
                    </div>
                    <div className="flex items-center gap-1 text-cyan-400">
                      <Heart className="w-4 h-4" />
                      {formatNumber(selectedVideo.like_count)}
                    </div>
                    <div className="flex items-center gap-1 text-purple-400">
                      <Bookmark className="w-4 h-4" />
                      {formatNumber(selectedVideo.favorite_count)}
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Zap className="w-4 h-4" />
                      {formatNumber(selectedVideo.coin_count)}
                    </div>
                    <div className="flex items-center gap-1 text-green-400">
                      <MessageSquare className="w-4 h-4" />
                      {formatNumber(selectedVideo.danmaku_count)}
                    </div>
                    <div className="flex items-center gap-1 text-blue-400">
                      <Share2 className="w-4 h-4" />
                      {formatNumber(selectedVideo.share_count)}
                    </div>
                  </div>
                  {selectedVideo.tags && selectedVideo.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {selectedVideo.tags.slice(0, 5).map((tag, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-input rounded text-xs text-secondary">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnalyze(selectedVideo.video_url)}
                    className="w-full mt-4 bg-accent text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-accent-hover transition-colors"
                  >
                    <Play className="w-5 h-5" />
                    {t.radar.analyzeVideo}
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="bg-gradient-to-br from-accent-light/20 to-accent/10 border border-accent/30 rounded-xl p-4">
              <h3 className="font-semibold text-accent mb-2">{t.radar.insights}</h3>
              <ul className="text-sm text-secondary space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>{t.radar.insight1}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>{t.radar.insight2}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>{t.radar.insight3}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}