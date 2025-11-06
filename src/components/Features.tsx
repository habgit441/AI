import React from "react";
import {
  Wand2,
  Film,
  Eye,
  Users,
  Palette,
  Heart,
  Video,
  Smartphone,
} from "lucide-react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const Features: React.FC = () => {
  const features = [
    {
      icon: Wand2,
      title: "AI Story Generator",
      description:
        "Transform your ideas into compelling scripts with our advanced AI that understands narrative structure and character development.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Film,
      title: "Scene Builder",
      description:
        "Break your story into cinematic scenes with detailed shot descriptions, camera angles, and visual composition.",
      gradient: "from-blue-500 to-purple-500",
    },
    {
      icon: Eye,
      title: "Visual Preview",
      description:
        "Generate AI-powered stills and motion previews to visualize your scenes before production.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Users,
      title: "Collaboration Mode",
      description:
        "Work seamlessly with your team in real-time, share feedback, and manage project permissions.",
      gradient: "from-green-500 to-teal-500",
    },
    {
      icon: Palette,
      title: "Template Gallery",
      description:
        "Access pre-made cinematic templates for different genres and styles to kickstart your projects.",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: Heart,
      title: "Social Features",
      description:
        "Connect with other creators, follow their work, and build a community around your creative projects.",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: Video,
      title: "Real Video Integration",
      description:
        "Import and preview real video content alongside your AI-generated materials for comprehensive production planning.",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description:
        "Create and manage your projects seamlessly across all devices with our mobile-optimized interface.",
      gradient: "from-teal-500 to-green-500",
    },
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
            Our comprehensive suite of AI-powered tools helps content creators
            bring their visions to life with unprecedented ease and creativity.
          </p>
        </div>

        {/* Features Grid with scroll + funny icon animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-500`}
              />

              {/* Icon with funny motion */}
              <motion.div
                className={`relative w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center mb-4`}
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 0.95, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut",
                  delay: index * 0.3,
                }}
              >
                <feature.icon className="h-6 w-6 text-white" />
              </motion.div>

              {/* Content */}
              <div className="relative space-y-3">
                <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA with typing effect */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-slate-700 rounded-lg px-6 py-3">
            <Wand2 className="h-5 w-5 text-purple-400" />
            <span className="text-slate-300">
              <TypeAnimation
                sequence={[
                  "Ready to transform your creative process?",
                  2000,
                  "Bring your stories to life with choike AI ✨",
                  2000,
                  "Collaborate and create like never before ",
                  2000,
                  "Start your journey today ",
                  2000,
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                style={{ display: "inline-block" }}
              />
              <span className="text-purple-400 font-semibold ml-1">
                Start creating today.
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
