import React from "react";

const Learn: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Learn
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-10">
          Watch this quick walkthrough to understand how Movie Creator works and how you 
          can start creating amazing content today.
        </p>

        {/* Responsive video wrapper */}
        <div className="w-full max-w-2xl md:max-w-3xl mx-auto rounded-xl overflow-hidden shadow-2xl bg-black transition hover:shadow-purple-500/40">
          <div className="relative pt-[56.25%]">
            <iframe
              title="Learn: Movie Creator walkthrough"
              src="https://www.youtube.com/embed/Yc7OFTVjOJg?rel=0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Learn;
