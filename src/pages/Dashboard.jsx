import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  DollarSign, 
  Eye, 
  Plus, 
  Calendar,
  Settings,
  Upload,
  Share2
} from 'lucide-react';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

function Dashboard() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const stats = [
    { label: 'Total Followers', value: '1,250', change: '+12%', icon: Users, color: 'text-blue-600' },
    { label: 'Monthly Revenue', value: '$2,430', change: '+18%', icon: DollarSign, color: 'text-green-600' },
    { label: 'Avg. Viewers', value: '89', change: '+5%', icon: Eye, color: 'text-purple-600' },
    { label: 'Content Views', value: '15.2K', change: '+23%', icon: BarChart3, color: 'text-orange-600' },
  ];

  const recentStreams = [
    { title: 'Building a React App from Scratch', date: '2024-01-15', viewers: 127, duration: '2h 15m' },
    { title: 'Advanced JavaScript Concepts', date: '2024-01-12', viewers: 98, duration: '1h 45m' },
    { title: 'Code Review Session', date: '2024-01-10', viewers: 156, duration: '3h 20m' },
  ];

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Creator Dashboard</h1>
            <p className="text-text-secondary">Manage your streams, content, and community</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
            <Button 
              variant="outline" 
              onClick={() => setShowUploadModal(true)}
              className="flex items-center space-x-2"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Content</span>
            </Button>
            <Button 
              onClick={() => setShowCreateModal(true)}
              className="flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Schedule Stream</span>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-surface rounded-lg shadow-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">{stat.value}</div>
              <div className="text-text-secondary text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Streams */}
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-lg shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text-primary">Recent Streams</h2>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              
              <div className="space-y-4">
                {recentStreams.map((stream, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div>
                      <h3 className="font-medium text-text-primary mb-1">{stream.title}</h3>
                      <p className="text-text-secondary text-sm">{stream.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-text-primary font-medium">{stream.viewers} viewers</div>
                      <div className="text-text-secondary text-sm">{stream.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-surface rounded-lg shadow-card p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Stream
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Profile
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>

            <div className="bg-surface rounded-lg shadow-card p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Subscription Tiers</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Supporter ($5/mo)</span>
                  <span className="font-medium text-text-primary">23 subs</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">VIP ($15/mo)</span>
                  <span className="font-medium text-text-primary">8 subs</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="w-full mt-4">
                Manage Tiers
              </Button>
            </div>
          </div>
        </div>

        {/* Modals */}
        <Modal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          title="Schedule New Stream"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Stream Title</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter stream title..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Description</label>
              <textarea 
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Describe your stream..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Date</label>
                <input 
                  type="date" 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Time</label>
                <input 
                  type="time" 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <Button className="flex-1">Schedule Stream</Button>
              <Button variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            </div>
          </div>
        </Modal>

        <Modal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          title="Upload On-Demand Content"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Content Title</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter content title..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Description</label>
              <textarea 
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Describe your content..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Price ($)</label>
              <input 
                type="number" 
                step="0.01"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="19.99"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Upload File</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-text-secondary mx-auto mb-2" />
                <p className="text-text-secondary">Drag & drop your video file here or click to browse</p>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <Button className="flex-1">Upload Content</Button>
              <Button variant="outline" onClick={() => setShowUploadModal(false)}>Cancel</Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}

export default Dashboard;