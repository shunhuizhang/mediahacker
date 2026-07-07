import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { Copy, Check, ArrowRight, Play, BookOpen, Code, Sparkles, Terminal, Link2, FileText, Layers, ClipboardList, Wand2, MessageCircle } from 'lucide-react';

export function TutorialPage() {
  const { t, lang } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [copied, setCopied] = useState(false);

  const steps = [
    {
      icon: Link2,
      title: t.tutorial.step1Title,
      description: t.tutorial.step1Desc,
      code: 'https://www.bilibili.com/video/BV1b7Mu6wEgG/',
      codeLabel: t.tutorial.videoLink,
      highlight: true,
      details: t.tutorial.step1Details,
    },
    {
      icon: ClipboardList,
      title: t.tutorial.step2Title,
      description: t.tutorial.step2Desc,
      code: t.tutorial.step2Code,
      codeLabel: t.tutorial.chooseTemplate,
      highlight: false,
      details: t.tutorial.step2Details,
    },
    {
      icon: Wand2,
      title: t.tutorial.step3Title,
      description: t.tutorial.step3Desc,
      code: t.tutorial.step3Code,
      codeLabel: t.tutorial.generatedPrompt,
      highlight: true,
      details: t.tutorial.step3Details,
    },
    {
      icon: MessageCircle,
      title: t.tutorial.step4Title,
      description: t.tutorial.step4Desc,
      code: t.tutorial.step4Code,
      codeLabel: t.tutorial.useWithAI,
      highlight: true,
      details: t.tutorial.step4Details,
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: t.tutorial.feature1Title,
      description: t.tutorial.feature1Desc,
    },
    {
      icon: Code,
      title: t.tutorial.feature2Title,
      description: t.tutorial.feature2Desc,
    },
    {
      icon: Layers,
      title: t.tutorial.feature3Title,
      description: t.tutorial.feature3Desc,
    },
  ];

  const tips = [
    {
      title: t.tutorial.tip1Title,
      content: t.tutorial.tip1Content,
    },
    {
      title: t.tutorial.tip2Title,
      content: t.tutorial.tip2Content,
    },
    {
      title: t.tutorial.tip3Title,
      content: t.tutorial.tip3Content,
    },
  ];

  const handleCopy = async (text) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-primary text-primary font-sans selection:bg-accent-light selection:text-accent-text antialiased min-h-screen">
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-6 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-mono font-normal tracking-tight text-primary leading-[1.15] select-none">
            <span className="text-accent">&gt;</span> {t.tutorial.title}
          </h1>
          <p className="text-secondary mt-4 text-lg max-w-2xl mx-auto">{t.tutorial.description}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card border border-color rounded-xl p-6 hover:border-accent/30 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 mb-4">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">{feature.title}</h3>
              <p className="text-secondary text-sm">{feature.description}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`flex items-center gap-4 transition-all ${
                  activeStep === index ? 'text-accent' : 'text-secondary'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    activeStep === index
                      ? 'bg-accent text-white'
                      : 'bg-input text-secondary border border-color'
                  }`}
                >
                  {index + 1}
                </span>
                {index < steps.length - 1 && (
                  <ArrowRight className={`w-5 h-5 hidden sm:block ${activeStep > index ? 'text-accent' : 'text-muted'}`} />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-card border border-color rounded-2xl p-8"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                    {(() => {
                      const IconComponent = steps[activeStep].icon;
                      return <IconComponent className="w-8 h-8 text-accent" />;
                    })()}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-accent font-mono text-lg">Step {activeStep + 1}</span>
                    <span className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <h2 className="text-2xl font-semibold text-primary mb-3">
                    {steps[activeStep].title}
                  </h2>
                  <p className="text-secondary mb-4">{steps[activeStep].description}</p>
                  {steps[activeStep].details && (
                    <ul className="text-secondary text-sm space-y-2 mb-6">
                      {steps[activeStep].details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted">{steps[activeStep].codeLabel}</span>
                      <button
                        onClick={() => handleCopy(steps[activeStep].code)}
                        className="flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover transition-colors"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copied ? t.tutorial.copied : t.tutorial.copy}
                      </button>
                    </div>
                    <div
                      className={`p-4 rounded-xl font-mono text-sm overflow-x-auto ${
                        steps[activeStep].highlight
                          ? 'bg-accent/5 border border-accent/20 text-accent'
                          : 'bg-input border border-color text-secondary'
                      }`}
                    >
                      {steps[activeStep].code}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-2xl font-semibold text-primary text-center mb-8">{t.tutorial.tipsTitle}</h2>
          <div className="space-y-4">
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-r from-accent-light/10 to-transparent border border-accent/20 rounded-xl p-6"
              >
                <h3 className="font-semibold text-accent mb-2">{tip.title}</h3>
                <p className="text-secondary">{tip.content}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <h2 className="text-2xl font-semibold text-primary mb-4">{t.tutorial.readyTitle}</h2>
          <p className="text-secondary mb-8">{t.tutorial.readyDesc}</p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/analyze')}
            className="bg-accent text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-3 mx-auto hover:bg-accent-hover transition-colors shadow-lg shadow-accent/30"
          >
            <Play className="w-5 h-5" />
            {t.tutorial.startNow}
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </main>
    </div>
  );
}