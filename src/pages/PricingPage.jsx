import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Check, X, Sparkles, Zap, Crown, Globe, BarChart3, Shield, Clock, Users } from 'lucide-react';

export function PricingPage() {
  const { t, lang } = useLanguage();
  const { theme } = useTheme();
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      id: 'free',
      name: t.pricing.free,
      description: t.pricing.freeDesc,
      monthlyPrice: '0',
      yearlyPrice: '0',
      features: [
        { text: t.pricing.freeFeature1, included: true },
        { text: t.pricing.freeFeature2, included: true },
        { text: t.pricing.freeFeature3, included: true },
        { text: t.pricing.freeFeature4, included: true },
        { text: t.pricing.proFeature1, included: false },
        { text: t.pricing.proFeature2, included: false },
        { text: t.pricing.proFeature3, included: false },
        { text: t.pricing.proFeature4, included: false },
      ],
      cta: t.pricing.getStarted,
      popular: false,
      icon: Sparkles,
      color: 'text-gray-500',
      bgColor: 'bg-gray-500/10',
    },
    {
      id: 'pro',
      name: t.pricing.pro,
      description: t.pricing.proDesc,
      monthlyPrice: isYearly ? '99' : '129',
      yearlyPrice: '99',
      features: [
        { text: t.pricing.freeFeature1, included: true },
        { text: t.pricing.freeFeature2, included: true },
        { text: t.pricing.freeFeature3, included: true },
        { text: t.pricing.freeFeature4, included: true },
        { text: t.pricing.proFeature1, included: true },
        { text: t.pricing.proFeature2, included: true },
        { text: t.pricing.proFeature3, included: true },
        { text: t.pricing.proFeature4, included: false },
      ],
      cta: t.pricing.startTrial,
      popular: true,
      icon: Zap,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      id: 'enterprise',
      name: t.pricing.enterprise,
      description: t.pricing.enterpriseDesc,
      monthlyPrice: t.pricing.custom,
      yearlyPrice: t.pricing.custom,
      features: [
        { text: t.pricing.freeFeature1, included: true },
        { text: t.pricing.freeFeature2, included: true },
        { text: t.pricing.freeFeature3, included: true },
        { text: t.pricing.freeFeature4, included: true },
        { text: t.pricing.proFeature1, included: true },
        { text: t.pricing.proFeature2, included: true },
        { text: t.pricing.proFeature3, included: true },
        { text: t.pricing.proFeature4, included: true },
      ],
      cta: t.pricing.contactUs,
      popular: false,
      icon: Crown,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  const faqs = [
    {
      question: t.pricing.faq1,
      answer: t.pricing.faq1Answer,
    },
    {
      question: t.pricing.faq2,
      answer: t.pricing.faq2Answer,
    },
    {
      question: t.pricing.faq3,
      answer: t.pricing.faq3Answer,
    },
    {
      question: t.pricing.faq4,
      answer: t.pricing.faq4Answer,
    },
  ];

  const [openFaq, setOpenFaq] = useState(0);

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
            <span className="text-accent">&gt;</span> {t.pricing.title}
          </h1>
          <p className="text-secondary mt-4 text-lg max-w-2xl mx-auto">{t.pricing.description}</p>

          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-3 rounded-xl font-medium text-lg transition-all duration-300 ${
                !isYearly
                  ? 'bg-accent text-white shadow-lg shadow-accent/30'
                  : 'bg-input text-secondary hover:bg-accent/10 hover:text-accent'
              }`}
            >
              {t.pricing.monthly}
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-3 rounded-xl font-medium text-lg transition-all duration-300 relative ${
                isYearly
                  ? 'bg-accent text-white shadow-lg shadow-accent/30'
                  : 'bg-input text-secondary hover:bg-accent/10 hover:text-accent'
              }`}
            >
              {t.pricing.yearly}
              {isYearly && (
                <span className="absolute -top-2 -right-2 text-xs bg-accent text-white px-2 py-0.5 rounded-full">
                  {t.pricing.save25}
                </span>
              )}
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-card border rounded-2xl p-8 ${
                plan.popular
                  ? 'border-accent shadow-lg shadow-accent/10 scale-105'
                  : 'border-color'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-sm font-medium px-4 py-1 rounded-full">
                  {t.pricing.mostPopular}
                </div>
              )}

              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${plan.bgColor} mb-6`}>
                <plan.icon className={`w-6 h-6 ${plan.color}`} />
              </div>

              <h3 className="text-xl font-semibold text-primary mb-2">{plan.name}</h3>
              <p className="text-secondary text-sm mb-6">{plan.description}</p>

              <div className="mb-6">
                {plan.monthlyPrice === t.pricing.custom ? (
                  <span className="text-4xl font-semibold text-primary">{t.pricing.custom}</span>
                ) : (
                  <>
                    <span className="text-4xl font-semibold text-primary">¥{plan.monthlyPrice}</span>
                    <span className="text-secondary">/ {t.pricing.month}</span>
                  </>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-muted flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? 'text-secondary' : 'text-muted'}>{feature.text}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? 'bg-accent text-white hover:bg-accent-hover'
                    : 'bg-input text-secondary border border-color hover:border-accent hover:text-accent'
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-accent-light/20 to-accent/10 border border-accent/30 rounded-2xl p-8 mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Globe, value: '10K+', label: t.pricing.users },
              { icon: BarChart3, value: '500K+', label: t.pricing.analyses },
              { icon: Shield, value: '99.9%', label: t.pricing.uptime },
              { icon: Clock, value: '24/7', label: t.pricing.support },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-secondary text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-primary text-center mb-8">{t.pricing.faqTitle}</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-card border border-color rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary/50 transition-colors"
                >
                  <span className="font-medium text-primary">{faq.question}</span>
                  <span
                    className={`w-5 h-5 flex items-center justify-center text-secondary transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-secondary">{faq.answer}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-16"
        >
          <h2 className="text-2xl font-semibold text-primary mb-4">{t.pricing.teamTitle}</h2>
          <p className="text-secondary mb-6">{t.pricing.teamDesc}</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {[1, 2, 3, 4, 5].map((_, idx) => (
              <div
                key={idx}
                className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center"
              >
                <Users className="w-5 h-5 text-accent" />
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}