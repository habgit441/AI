import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Filmmaker",
    avatar: "/images/tayo.jpg",
    comment: "This platform completely changed how I create stories!",
  },
  {
    name: "John D.",
    role: "Content Creator",
    avatar: "/images/ty.jpg",
    comment: "The AI scene builder is just magic ✨",
  },
  {
    name: "Aisha K.",
    role: "Writer",
    avatar: "/images/hgabdev.png",
    comment: "I collaborated with my team so easily — loved it!",
  },
  {
    name: "Mike P.",
    role: "Animator",
    avatar: "/images/yyyyyyy.jpg",
    comment: "The best creative tool I’ve used in years 🎬",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-slate-900 overflow-hidden">
      <h2 className="text-center text-3xl font-bold text-white mb-10">
        What Creators Say 
      </h2>

      <motion.div
        className="flex space-x-6"
        animate={{ x: ["0%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
      >
        {[...testimonials, ...testimonials].map((t, i) => (
          <div
            key={i}
            className="min-w-[280px] bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-lg flex items-start space-x-3"
          >
            {/* Avatar */}
            <img
              src={t.avatar}
              alt={t.name}
              className="w-12 h-12 rounded-full object-cover"
            />

            {/* Content */}
            <div>
              <h4 className="text-white font-semibold">{t.name}</h4>
              <p className="text-sm text-slate-400">{t.role}</p>
              <p className="mt-2 text-slate-300 text-sm">{t.comment}</p>
              <div className="mt-1 text-yellow-400">★★★★★</div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;
