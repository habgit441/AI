import React, { useState } from 'react';
import { 
  User, 
  ArrowRight, 
  Settings, 
  Heart,
  Users,
  Film,
  Calendar,
  Award,
  Share2,
  Edit3,
  Plus
} from 'lucide-react';
import type { Page } from '../App';

interface ProfileProps {
  onNavigate: (page: Page) => void;
  user: {
    name: string;
    email: string;
    avatar: string;
    followers: number;
    following: number;
    projects: number;
  };
}

const Profile: React.FC<ProfileProps> = ({ onNavigate, user }) => {
  const [activeTab, setActiveTab] = useState('projects');

  const userProjects = [
    {
      id: 1,
      title: 'Epic Fantasy Adventure',
      type: 'Feature Film',
      status: 'In Progress',
      thumbnail: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      likes: 234,
      views: 1567,
      createdAt: '2 weeks ago'
    },
    {
      id: 2,
      title: 'Tech Startup Documentary',
      type: 'Documentary',
      status: 'Completed',
      thumbnail: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      likes: 156,
      views: 892,
      createdAt: '1 month ago'
    },
    {
      id: 3,
      title: 'Mystery Short Film',
      type: 'Short Film',
      status: 'Draft',
      thumbnail: 'https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      likes: 89,
      views: 445,
      createdAt: '3 weeks ago'
    }
  ];

  const followers = [
    {
      id: 1,
      name: 'Sarah Chen',
      username: '@sarahc',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      isFollowing: true
    },
    {
      id: 2,
      name: 'Marcus Webb',
      username: '@mwebb',
      avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      isFollowing: false
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      username: '@elena_r',
      avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      isFollowing: true
    }
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Story',
      description: 'Created your first AI-generated story',
      icon: Film,
      earned: true,
      earnedAt: '2 months ago'
    },
    {
      id: 2,
      title: 'Scene Master',
      description: 'Built 50+ scenes across all projects',
      icon: Award,
      earned: true,
      earnedAt: '3 weeks ago'
    },
    {
      id: 3,
      title: 'Community Favorite',
      description: 'Received 100+ likes on your content',
      icon: Heart,
      earned: false,
      earnedAt: null
    },
    {
      id: 4,
      title: 'Collaborator',
      description: 'Worked with 10+ team members',
      icon: Users,
      earned: false,
      earnedAt: null
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'text-orange-400 bg-orange-500/20';
      case 'Completed': return 'text-green-400 bg-green-500/20';
      case 'Draft': return 'text-slate-400 bg-slate-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 sticky top-8">
              {/* Profile Header */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-purple-500/20"
                  />
                  <button className="absolute bottom-2 right-2 p-2 bg-purple-600 hover:bg-purple-500 rounded-full transition-colors duration-200">
                    <Edit3 className="h-3 w-3 text-white" />
                  </button>
                </div>
                
                <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
                <p className="text-slate-400 mb-4">{user.email}</p>
                
                <div className="flex items-center justify-center space-x-6 text-sm">
                  <div className="text-center">
                    <div className="text-xl font-bold text-white">{user.projects}</div>
                    <div className="text-slate-400">Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-white">{user.followers.toLocaleString()}</div>
                    <div className="text-slate-400">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-white">{user.following}</div>
                    <div className="text-slate-400">Following</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Edit3 className="h-4 w-4" />
                  <span>Edit Profile</span>
                </button>
                
                <button className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2">
                  <Share2 className="h-4 w-4" />
                  <span>Share Profile</span>
                </button>
                
                <button className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </button>
              </div>

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-slate-700">
                <h3 className="text-sm font-medium text-slate-400 mb-3">This Month</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Stories Generated</span>
                    <span className="text-white font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Scenes Created</span>
                    <span className="text-white font-medium">87</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Collaborations</span>
                    <span className="text-white font-medium">5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Tabs */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl mb-6">
              <div className="flex items-center space-x-1 p-2">
                {[
                  { id: 'projects', label: 'Projects', icon: Film },
                  { id: 'followers', label: 'Followers', icon: Users },
                  { id: 'achievements', label: 'Achievements', icon: Award }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-purple-500 text-white'
                        : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
                    }`}
                  >
                    <tab.icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {activeTab === 'projects' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-white">My Projects</h3>
                    <button
                      onClick={() => onNavigate('story-generator')}
                      className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>New Project</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {userProjects.map((project) => (
                      <div
                        key={project.id}
                        className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-all duration-300"
                      >
                        <div className="relative h-32 overflow-hidden">
                          <img
                            src={project.thumbnail}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                          
                          <div className="absolute top-2 left-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                              {project.status}
                            </span>
                          </div>
                        </div>

                        <div className="p-4">
                          <h4 className="font-semibold text-white mb-1">{project.title}</h4>
                          <p className="text-sm text-slate-400 mb-3">{project.type}</p>
                          
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <div className="flex items-center space-x-3">
                              <div className="flex items-center space-x-1">
                                <Heart className="h-3 w-3" />
                                <span>{project.likes}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Eye className="h-3 w-3" />
                                <span>{project.views}</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>{project.createdAt}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'followers' && (
                <div>
                  <h3 className="text-xl font-semibold text-white mb-6">Followers & Following</h3>
                  
                  <div className="space-y-4">
                    {followers.map((follower) => (
                      <div
                        key={follower.id}
                        className="flex items-center justify-between p-4 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg hover:border-slate-700 transition-colors duration-200"
                      >
                        <div className="flex items-center space-x-3">
                          <img
                            src={follower.avatar}
                            alt={follower.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="font-medium text-white">{follower.name}</h4>
                            <p className="text-sm text-slate-400">{follower.username}</p>
                          </div>
                        </div>
                        
                        <button
                          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                            follower.isFollowing
                              ? 'bg-slate-700 hover:bg-slate-600 text-white'
                              : 'bg-purple-600 hover:bg-purple-500 text-white'
                          }`}
                        >
                          {follower.isFollowing ? 'Following' : 'Follow'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div>
                  <h3 className="text-xl font-semibold text-white mb-6">Achievements</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {achievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className={`p-6 border rounded-xl transition-all duration-200 ${
                          achievement.earned
                            ? 'bg-gradient-to-br from-purple-500/20 to-orange-500/20 border-purple-500/50'
                            : 'bg-slate-900/50 border-slate-700'
                        }`}
                      >
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-lg ${
                            achievement.earned
                              ? 'bg-purple-500/30 text-purple-400'
                              : 'bg-slate-700 text-slate-500'
                          }`}>
                            <achievement.icon className="h-6 w-6" />
                          </div>
                          
                          <div className="flex-1">
                            <h4 className={`font-semibold mb-1 ${
                              achievement.earned ? 'text-white' : 'text-slate-400'
                            }`}>
                              {achievement.title}
                            </h4>
                            <p className="text-sm text-slate-500 mb-2">
                              {achievement.description}
                            </p>
                            {achievement.earned && (
                              <p className="text-xs text-purple-400">
                                Earned {achievement.earnedAt}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;