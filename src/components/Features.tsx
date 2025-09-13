import React from 'react';
import { 
  Wand2, 
  Film, 
  Eye, 
  Users, 
  Palette, 
  Heart, 
  Video,
  Smartphone 
} from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Wand2,
      title: 'AI Story Generator',
      description: 'Transform your ideas into compelling scripts with our advanced AI that understands narrative structure and character development.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Film,
      title: 'Scene Builder',
      description: 'Break your story into cinematic scenes with detailed shot descriptions, camera angles, and visual composition.',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      icon: Eye,
      title: 'Visual Preview',
      description: 'Generate AI-powered stills and motion previews to visualize your scenes before production.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Users,
      title: 'Collaboration Mode',
      description: 'Work seamlessly with your team in real-time, share feedback, and manage project permissions.',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      icon: Palette,
      title: 'Template Gallery',
      description: 'Access pre-made cinematic templates for different genres and styles to kickstart your projects.',
      gradient: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Heart,
      title: 'Social Features',
      description: 'Connect with other creators, follow their work, and build a community around your creative projects.',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      icon: Video,
      title: 'Real Video Integration',
      description: 'Import and preview real video content alongside your AI-generated materials for comprehensive production planning.',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Create and manage your projects seamlessly across all devices with our mobile-optimized interface.',
      gradient: 'from-teal-500 to-green-500'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
              Everything You Need
            </span>
            <br />
            <span className="text-white">to Create Amazing Content</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Our comprehensive suite of AI-powered tools helps content creators bring their visions to life with unprecedented ease and creativity.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all duration-500 hover:transform hover:scale-105"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`relative w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>

              {/* Content */}
              <div className="relative space-y-3">
                <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-transparent via-transparent to-slate-800/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-slate-700 rounded-lg px-6 py-3">
            <Wand2 className="h-5 w-5 text-purple-400" />
            <span className="text-slate-300">
              Ready to transform your creative process? 
              <span className="text-purple-400 font-semibold ml-1">Start creating today.</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;