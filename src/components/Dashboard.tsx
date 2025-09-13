import React from 'react';
import { 
  Plus, 
  Film, 
  Users, 
  Clock, 
  TrendingUp, 
  Play,
  MoreVertical,
  Share2,
  Edit3
} from 'lucide-react';
import type { Page } from '../App';

interface DashboardProps {
  onNavigate: (page: Page) => void;
  user: {
    name: string;
    projects: number;
    followers: number;
    following: number;
  };
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, user }) => {
  const recentProjects = [
    {
      id: 1,
      title: 'Epic Fantasy Adventure',
      type: 'Feature Film',
      status: 'In Progress',
      progress: 75,
      lastModified: '2 hours ago',
      thumbnail: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      scenes: 12,
      collaborators: 3
    },
    {
      id: 2,
      title: 'Tech Startup Documentary',
      type: 'Documentary',
      status: 'Review',
      progress: 90,
      lastModified: '1 day ago',
      thumbnail: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      scenes: 8,
      collaborators: 2
    },
    {
      id: 3,
      title: 'Mystery Short Film',
      type: 'Short Film',
      status: 'Draft',
      progress: 45,
      lastModified: '3 days ago',
      thumbnail: 'https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      scenes: 6,
      collaborators: 1
    }
  ];

  const stats = [
    {
      label: 'Active Projects',
      value: user.projects.toString(),
      icon: Film,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/20',
      change: '+2 this month'
    },
    {
      label: 'Collaborators',
      value: '12',
      icon: Users,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/20',
      change: '+4 new'
    },
    {
      label: 'Total Scenes',
      value: '156',
      icon: Play,
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-500/20',
      change: '+23 this week'
    },
    {
      label: 'Followers',
      value: user.followers.toString(),
      icon: TrendingUp,
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-500/20',
      change: '+47 this month'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'text-orange-400 bg-orange-500/20';
      case 'Review': return 'text-purple-400 bg-purple-500/20';
      case 'Draft': return 'text-slate-400 bg-slate-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {user.name}
            </h1>
            <p className="text-slate-400">
              Ready to create something amazing today?
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <button
              onClick={() => onNavigate('story-generator')}
              className="bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>New Project</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded-full">
                  {stat.change}
                </span>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Projects */}
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Projects</h2>
            <button className="text-purple-400 hover:text-purple-300 font-medium transition-colors duration-200">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden hover:border-slate-600 transition-all duration-300 hover:transform hover:scale-105"
              >
                {/* Project Thumbnail */}
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                  
                  {/* Quick Actions */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 bg-slate-900/80 hover:bg-slate-800 rounded-lg transition-colors duration-200">
                        <Share2 className="h-4 w-4 text-white" />
                      </button>
                      <button className="p-2 bg-slate-900/80 hover:bg-slate-800 rounded-lg transition-colors duration-200">
                        <MoreVertical className="h-4 w-4 text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="absolute bottom-2 left-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-400">{project.type}</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-white font-medium">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-orange-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Project Meta */}
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Film className="h-3 w-3" />
                        <span>{project.scenes} scenes</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>{project.collaborators}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{project.lastModified}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => onNavigate('scene-builder')}
                    className="w-full mt-4 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100"
                  >
                    <Edit3 className="h-4 w-4" />
                    <span>Continue Editing</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;