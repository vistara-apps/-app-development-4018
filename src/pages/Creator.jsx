import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ExternalLink, Users, Calendar, Star, Play, Clock } from 'lucide-react';
import Button from '../components/ui/Button';
import TierCard from '../components/TierCard';
import ContentCard from '../components/ContentCard';
import { useApp } from '../context/AppContext';

function Creator() {
  const { id } = useParams();
  const { creators, onDemandContent } = useApp();
  const [activeTab, setActiveTab] = useState('about');
  
  const creator = creators.find(c => c.id === parseInt(id));
  const creatorContent = onDemandContent.filter(content => content.creatorId === parseInt(id));

  if (!creator) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Creator not found</h2>
          <p className="text-text-secondary">The creator you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'about', label: 'About' },
    { id: 'subscriptions', label: 'Subscriptions' },
    { id: 'content', label: 'Content' },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <div className="relative">
        <div className="gradient-hero h-64 md:h-80">
          <div className="absolute inset-0 bg-black bg-opacity-30" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-20 md:-mt-32">
            <div className="bg-surface rounded-lg shadow-card p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <img
                  src={creator.avatarUrl}
                  alt={creator.username}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-lg"
                />
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
                        {creator.username}
                      </h1>
                      <div className="flex items-center space-x-4 text-text-secondary">
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{creator.subscribers} followers</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4" />
                          <span>{creator.category}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
                      {creator.isLive && (
                        <Button className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                          <span>Watch Live ({creator.viewerCount})</span>
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      )}
                      <Button variant="outline">Follow</Button>
                    </div>
                  </div>
                  
                  <p className="text-text-secondary leading-relaxed">
                    {creator.bio}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {creator.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-primary-50 text-primary-600 px-3 py-1 rounded-md text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'about' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface rounded-lg shadow-card p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">About {creator.username}</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {creator.bio}
                </p>
                <p className="text-text-secondary leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>

              {creator.isLive && (
                <div className="bg-surface rounded-lg shadow-card p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                    <h3 className="text-lg font-semibold text-text-primary">Currently Live</h3>
                  </div>
                  <h4 className="font-medium text-text-primary mb-2">{creator.streamTitle}</h4>
                  <div className="flex items-center space-x-4 text-text-secondary text-sm mb-4">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{creator.viewerCount} watching</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>Started 2h ago</span>
                    </div>
                  </div>
                  <Button className="w-full">
                    <Play className="w-4 h-4 mr-2" />
                    Join Stream
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-surface rounded-lg shadow-card p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Stream Schedule</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-text-secondary">Monday</span>
                    <span className="text-text-primary font-medium">8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-text-secondary">Wednesday</span>
                    <span className="text-text-primary font-medium">8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-text-secondary">Friday</span>
                    <span className="text-text-primary font-medium">9:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-lg shadow-card p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Total Followers</span>
                    <span className="text-text-primary font-medium">{creator.subscribers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Streams This Week</span>
                    <span className="text-text-primary font-medium">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Avg. Viewers</span>
                    <span className="text-text-primary font-medium">127</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'subscriptions' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary mb-2">Support {creator.username}</h2>
              <p className="text-text-secondary">Choose a subscription tier to get exclusive perks and support your favorite creator</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {creator.tiers.map((tier) => (
                <TierCard key={tier.id} tier={tier} creatorName={creator.username} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary mb-2">On-Demand Content</h2>
              <p className="text-text-secondary">Purchase and watch exclusive content from {creator.username}</p>
            </div>
            
            {creatorContent.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {creatorContent.map((content) => (
                  <ContentCard key={content.id} content={content} creator={creator} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Play className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
                <p className="text-lg text-text-secondary">No content available yet</p>
                <p className="text-text-secondary">Check back later for exclusive content from {creator.username}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Creator;