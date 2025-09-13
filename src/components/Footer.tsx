import React from 'react';
import { Film, Heart, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-gradient-to-r from-purple-600 to-orange-500 rounded-lg">
                <Film className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
                Choliks
              </span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md leading-relaxed">
              Empowering content creators with AI-powered storytelling tools. Transform your ideas into compelling scripts, visualize scenes, and collaborate with your team.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5 text-slate-400 hover:text-white transition-colors duration-200" />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 text-slate-400 hover:text-white transition-colors duration-200" />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-slate-400 hover:text-white transition-colors duration-200" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Story Generator
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Scene Builder
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Template Gallery
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Collaboration
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  API
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Tutorials
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
                  Community
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm">
            © {currentYear} Choliks. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6 mt-4 sm:mt-0 text-sm">
            <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-200">
              Terms of Service
            </a>
            <div className="flex items-center space-x-1 text-slate-500">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500" />
              <span>by creators</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;