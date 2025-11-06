import React, { useState, useEffect } from "react";
import { Play, Sparkles, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  const [creators, setCreators] = useState(0);
  const [stories, setStories] = useState(0);
  const [scenes, setScenes] = useState(0);

  // Animate counters
  useEffect(() => {
    let c = 0, s = 0, sc = 0;
    const interval = setInterval(() => {
      if (c < 10000) c += 250;
      if (s < 50000) s += 1200;
      if (sc < 200000) sc += 5000;
      setCreators(c);
      setStories(s);
      setScenes(sc);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const badgeTexts = [
    "AI-Powered Creative Platform",
    "Collaborate in Real-Time",
    "Turn Ideas into Stories",
  ];
  const [currentBadge, setCurrentBadge] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBadge((prev) => (prev + 1) % badgeTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950" />

      {/* Animated Background Bubbles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-6 h-6 rounded-full bg-purple-500/20"
            initial={{ y: -50, x: Math.random() * window.innerWidth }}
            animate={{ y: "100vh" }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Hero Content */}
        <div className="space-y-8">
          {/* Switching Badge */}
          <motion.div
            key={currentBadge}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-2 text-sm"
          >
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span className="text-purple-300">{badgeTexts[currentBadge]}</span>
          </motion.div>

          {/* Typing Animation Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            <TypeAnimation
              sequence={[
                "Create Cinematic", 2000,
                "Generate Stories", 2000,
                "Build Worlds", 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="bg-gradient-to-r from-white via-purple-200 to-orange-200 bg-clip-text text-transparent"
            />
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
              Stories with AI
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Transform your ideas into compelling scripts, visualize scenes, and
            collaborate with your team using our AI-powered creative platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="group bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-2xl hover:shadow-purple-500/25"
            >
              Start Creating
              <Zap className="inline-block ml-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
            </motion.button>

            <button className="group flex items-center space-x-2 text-purple-400 hover:text-purple-300 font-medium text-lg transition-colors duration-300">
              <div className="p-2 border border-purple-500/50 rounded-full group-hover:border-purple-400/75 transition-colors duration-300">
                <Play className="h-5 w-5 ml-0.5" />
              </div>
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Animated Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12">
            {[
              { icon: Users, label: "Active Creators", value: creators },
              { icon: Play, label: "Stories Generated", value: stories },
              { icon: Sparkles, label: "AI Scenes Created", value: scenes },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3 }}
                className="space-y-2"
              >
                <div className="flex justify-center">
                  <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                    <stat.icon className="h-6 w-6 text-purple-400" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">
                  {stat.value.toLocaleString()}+
                </div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
