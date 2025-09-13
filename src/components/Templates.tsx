import React, { useState } from 'react';
import { 
  Palette, 
  ArrowRight, 
  Play, 
  Download, 
  Heart,
  Search,
  Filter,
  Star,
  Clock,
  Users
} from 'lucide-react';
import type { Page } from '../App';

interface TemplatesProps {
  onNavigate: (page: Page) => void;
}

const Templates: React.FC<TemplatesProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi', 'Documentary', 'Romance'];

  const templates = [
    {
      id: 1,
      title: 'Cyberpunk Thriller',
      category: 'Sci-Fi',
      description: 'A high-tech noir story set in a dystopian future with corporate espionage and AI consciousness.',
      thumbnail: 'https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      duration: '90-120 min',
      scenes: 24,
      rating: 4.8,
      downloads: 1247,
      author: 'Alex Chen',
      tags: ['Cyberpunk', 'Thriller', 'Future', 'Technology'],
      featured: true
    },
    {
      id: 2,
      title: 'Romantic Comedy Template',
      category: 'Comedy',
      description: 'Classic meet-cute story structure with modern twists and memorable character arcs.',
      thumbnail: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      duration: '85-95 min',
      scenes: 18,
      rating: 4.6,
      downloads: 892,
      author: 'Sarah Mitchell',
      tags: ['Romance', 'Comedy', 'Modern', 'Relationship'],
      featured: false
    },
    {
      id: 3,
      title: 'Horror Short Film',
      category: 'Horror',
      description: 'Psychological horror template with building tension and supernatural elements.',
      thumbnail: 'https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      duration: '15-25 min',
      scenes: 8,
      rating: 4.7,
      downloads: 654,
      author: 'Marcus Webb',
      tags: ['Horror', 'Psychological', 'Supernatural', 'Suspense'],
      featured: false
    },
    {
      id: 4,
      title: 'Documentary Structure',
      category: 'Documentary',
      description: 'Professional documentary template with interview segments and narrative flow.',
      thumbnail: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      duration: '60-90 min',
      scenes: 12,
      rating: 4.9,
      downloads: 2156,
      author: 'Documentary Pro',
      tags: ['Documentary', 'Interview', 'Narrative', 'Professional'],
      featured: true
    },
    {
      id: 5,
      title: 'Action Adventure Epic',
      category: 'Action',
      description: 'High-octane adventure with hero\'s journey structure and spectacular set pieces.',
      thumbnail: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      duration: '120-150 min',
      scenes: 32,
      rating: 4.5,
      downloads: 1834,
      author: 'Action Studios',
      tags: ['Action', 'Adventure', 'Hero Journey', 'Spectacular'],
      featured: false
    },
    {
      id: 6,
      title: 'Character Drama',
      category: 'Drama',
      description: 'Intimate character study with emotional depth and realistic dialogue.',
      thumbnail: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      duration: '95-110 min',
      scenes: 20,
      rating: 4.8,
      downloads: 743,
      author: 'Drama Collective',
      tags: ['Drama', 'Character Study', 'Emotional', 'Realistic'],
      featured: false
    }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredTemplates = templates.filter(template => template.featured);

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-purple-400 hover:text-purple-300 mb-4 flex items-center space-x-2 transition-colors duration-200"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Template Gallery</h1>
              <p className="text-slate-400">
                Kickstart your projects with professionally crafted templates
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-slate-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Featured Templates */}
        {selectedCategory === 'All' && searchQuery === '' && (
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <Star className="h-5 w-5 text-orange-400" />
              </div>
              <h2 className="text-2xl font-semibold text-white">Featured Templates</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredTemplates.map((template) => (
                <div
                  key={`featured-${template.id}`}
                  className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={template.thumbnail}
                      alt={template.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                    
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="p-2 bg-slate-900/80 hover:bg-slate-800 rounded-lg transition-colors duration-200">
                        <Heart className="h-4 w-4 text-white" />
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-lg font-semibold text-white mb-1">{template.title}</h3>
                      <p className="text-sm text-slate-300 line-clamp-2">{template.description}</p>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between text-sm text-slate-400 mb-3">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{template.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Play className="h-3 w-3" />
                          <span>{template.scenes} scenes</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{template.rating}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {template.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="bg-slate-700 text-slate-300 px-2 py-1 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-xs text-slate-500">
                        by {template.author} • {template.downloads.toLocaleString()} downloads
                      </div>
                      <button
                        onClick={() => onNavigate('story-generator')}
                        className="bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 text-sm"
                      >
                        Use Template
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Templates */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Palette className="h-5 w-5 text-purple-400" />
              </div>
              <h2 className="text-2xl font-semibold text-white">
                {selectedCategory === 'All' ? 'All Templates' : `${selectedCategory} Templates`}
              </h2>
              <span className="bg-slate-700 text-slate-300 px-3 py-1 rounded-full text-sm">
                {filteredTemplates.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={template.thumbnail}
                    alt={template.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                  
                  <div className="absolute top-2 left-2">
                    <span className="bg-slate-900/80 text-slate-300 px-2 py-1 rounded text-xs">
                      {template.category}
                    </span>
                  </div>
                  
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center space-x-1">
                      <button className="p-1.5 bg-slate-900/80 hover:bg-slate-800 rounded transition-colors duration-200">
                        <Heart className="h-3 w-3 text-white" />
                      </button>
                      <button className="p-1.5 bg-slate-900/80 hover:bg-slate-800 rounded transition-colors duration-200">
                        <Download className="h-3 w-3 text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="mb-2">
                    <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors duration-300 line-clamp-1">
                      {template.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1 line-clamp-2">{template.description}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{template.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Play className="h-3 w-3" />
                        <span>{template.scenes}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{template.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                      {template.downloads.toLocaleString()} downloads
                    </div>
                    <button
                      onClick={() => onNavigate('story-generator')}
                      className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors duration-200"
                    >
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
                <Palette className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-400 mb-2">No templates found</h3>
                <p className="text-slate-500">Try adjusting your search criteria or browse different categories.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Templates;