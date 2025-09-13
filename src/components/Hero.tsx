import React from 'react';
import { Play, Sparkles, Users, Zap } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Hero Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span className="text-purple-300">AI-Powered Creative Platform</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-200 to-orange-200 bg-clip-text text-transparent">
                Create Cinematic
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
                Stories with AI
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Transform your ideas into compelling scripts, visualize scenes, and collaborate with your team using our AI-powered creative platform.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={onGetStarted}
              className="group bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25"
            >
              Start Creating
              <Zap className="inline-block ml-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
            </button>
            
            <button className="group flex items-center space-x-2 text-purple-400 hover:text-purple-300 font-medium text-lg transition-colors duration-300">
              <div className="p-2 border border-purple-500/50 rounded-full group-hover:border-purple-400/75 transition-colors duration-300">
                <Play className="h-5 w-5 ml-0.5" />
              </div>
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12">
            {[
              { icon: Users, label: 'Active Creators', value: '10K+' },
              { icon: Play, label: 'Stories Generated', value: '50K+' },
              { icon: Sparkles, label: 'AI Scenes Created', value: '200K+' },
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-center">
                  <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                    <stat.icon className="h-6 w-6 text-purple-400" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;