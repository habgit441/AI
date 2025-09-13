import React, { useState } from 'react';
import { 
  Film, 
  ArrowRight, 
  Plus, 
  Eye, 
  Camera,
  Mic,
  Users,
  Clock,
  Play,
  Edit3,
  Trash2,
  Settings
} from 'lucide-react';
import type { Page } from '../App';

interface SceneBuilderProps {
  onNavigate: (page: Page) => void;
}

interface Scene {
  id: number;
  title: string;
  description: string;
  shotType: string;
  duration: string;
  location: string;
  characters: string[];
  notes: string;
  thumbnail: string;
}

const SceneBuilder: React.FC<SceneBuilderProps> = ({ onNavigate }) => {
  const [activeScene, setActiveScene] = useState(0);
  const [scenes, setScenes] = useState<Scene[]>([
    {
      id: 1,
      title: 'Opening Night Scene',
      description: 'Rain cascades down the neon-lit streets of Neo-Tokyo 2087. Maya hurries through the crowded marketplace.',
      shotType: 'Wide Shot',
      duration: '15 seconds',
      location: 'Cyberpunk City Street',
      characters: ['Maya Chen', 'Background Crowd'],
      notes: 'Focus on atmospheric lighting and rain effects',
      thumbnail: 'https://images.pexels.com/photos/3075993/pexels-photo-3075993.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Marketplace Encounter',
      description: 'Maya stops at Old Man Kai\'s vendor stall. They discuss the dangerous knowledge she seeks.',
      shotType: 'Medium Shot',
      duration: '45 seconds',
      location: 'Tech Marketplace',
      characters: ['Maya Chen', 'Old Man Kai'],
      notes: 'Dialogue-heavy scene, focus on character expressions',
      thumbnail: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Data Transfer',
      description: 'Kai hands Maya the crystalline memory core. The world begins to glitch as she activates it.',
      shotType: 'Close-up',
      duration: '20 seconds',
      location: 'Tech Marketplace',
      characters: ['Maya Chen', 'Old Man Kai'],
      notes: 'Emphasis on special effects and digital elements',
      thumbnail: 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ]);

  const shotTypes = ['Wide Shot', 'Medium Shot', 'Close-up', 'Extreme Close-up', 'Over the Shoulder', 'Point of View'];

  const addNewScene = () => {
    const newScene: Scene = {
      id: scenes.length + 1,
      title: `Scene ${scenes.length + 1}`,
      description: '',
      shotType: 'Medium Shot',
      duration: '30 seconds',
      location: '',
      characters: [],
      notes: '',
      thumbnail: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    };
    setScenes([...scenes, newScene]);
    setActiveScene(scenes.length);
  };

  const updateScene = (field: keyof Scene, value: any) => {
    const updatedScenes = scenes.map((scene, index) => 
      index === activeScene ? { ...scene, [field]: value } : scene
    );
    setScenes(updatedScenes);
  };

  const deleteScene = (index: number) => {
    const updatedScenes = scenes.filter((_, i) => i !== index);
    setScenes(updatedScenes);
    if (activeScene >= updatedScenes.length) {
      setActiveScene(Math.max(0, updatedScenes.length - 1));
    }
  };

  const currentScene = scenes[activeScene];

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
              <h1 className="text-3xl font-bold text-white mb-2">Scene Builder</h1>
              <p className="text-slate-400">
                Break your story into cinematic scenes with detailed shot descriptions
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
                <Play className="h-4 w-4" />
                <span>Preview</span>
              </button>
              <button className="bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                Export Script
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Scene List */}
          <div className="lg:col-span-4 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Film className="h-5 w-5 text-purple-400" />
                </div>
                <h2 className="text-xl font-semibold text-white">Scenes</h2>
              </div>
              
              <button
                onClick={addNewScene}
                className="p-2 bg-purple-600 hover:bg-purple-500 rounded-lg transition-colors duration-200"
              >
                <Plus className="h-4 w-4 text-white" />
              </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {scenes.map((scene, index) => (
                <div
                  key={scene.id}
                  className={`group relative border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                    activeScene === index
                      ? 'border-purple-500 bg-purple-500/20'
                      : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                  }`}
                  onClick={() => setActiveScene(index)}
                >
                  <div className="flex items-start space-x-3">
                    <img
                      src={scene.thumbnail}
                      alt={scene.title}
                      className="w-12 h-8 object-cover rounded"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-white truncate">{scene.title}</h3>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteScene(index);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all duration-200"
                        >
                          <Trash2 className="h-3 w-3 text-red-400" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{scene.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                        <span>{scene.shotType}</span>
                        <span>{scene.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scene Editor */}
          <div className="lg:col-span-8 space-y-6">
            {currentScene && (
              <>
                {/* Scene Preview */}
                <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="p-2 bg-orange-500/20 rounded-lg">
                      <Eye className="h-5 w-5 text-orange-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-white">Scene Preview</h2>
                  </div>

                  <div className="relative bg-slate-800 rounded-lg overflow-hidden">
                    <img
                      src={currentScene.thumbnail}
                      alt={currentScene.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-lg font-semibold text-white mb-2">{currentScene.title}</h3>
                      <p className="text-slate-300 text-sm">{currentScene.description}</p>
                    </div>
                  </div>
                </div>

                {/* Scene Details */}
                <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="p-2 bg-teal-500/20 rounded-lg">
                      <Edit3 className="h-5 w-5 text-teal-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-white">Scene Details</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Scene Title
                        </label>
                        <input
                          type="text"
                          value={currentScene.title}
                          onChange={(e) => updateScene('title', e.target.value)}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Description
                        </label>
                        <textarea
                          value={currentScene.description}
                          onChange={(e) => updateScene('description', e.target.value)}
                          rows={4}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Location
                        </label>
                        <input
                          type="text"
                          value={currentScene.location}
                          onChange={(e) => updateScene('location', e.target.value)}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white"
                        />
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Shot Type
                        </label>
                        <select
                          value={currentScene.shotType}
                          onChange={(e) => updateScene('shotType', e.target.value)}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white"
                        >
                          {shotTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Duration
                        </label>
                        <input
                          type="text"
                          value={currentScene.duration}
                          onChange={(e) => updateScene('duration', e.target.value)}
                          placeholder="e.g., 30 seconds"
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Director Notes
                        </label>
                        <textarea
                          value={currentScene.notes}
                          onChange={(e) => updateScene('notes', e.target.value)}
                          rows={4}
                          placeholder="Add production notes, special effects, or other details..."
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all duration-200 text-white resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-700">
                    <div className="flex items-center space-x-2 text-sm text-slate-400">
                      <Clock className="h-4 w-4" />
                      <span>Auto-saved 2 minutes ago</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <button className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200 text-slate-300">
                        <Camera className="h-4 w-4" />
                        <span>Generate Visual</span>
                      </button>
                      <button className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200 text-slate-300">
                        <Settings className="h-4 w-4" />
                        <span>Advanced</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SceneBuilder;