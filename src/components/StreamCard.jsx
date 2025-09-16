import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Users, Calendar } from 'lucide-react';
import Button from './ui/Button';

function StreamCard({ creator, variant = 'live' }) {
  const isLive = variant === 'live' && creator.isLive;

  return (
    <div className="bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={`https://images.unsplash.com/photo-${creator.id === 1 ? '1517077304055-6e89abbf09b0' : creator.id === 2 ? '1513475382585-d06e58bcb0e0' : '1511671782779-c97d3d27a1d4'}?w=400&h=225&fit=crop`}
          alt={creator.streamTitle}
          className="w-full h-48 object-cover"
        />
        {isLive && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-medium flex items-center space-x-1">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span>LIVE</span>
          </div>
        )}
        {isLive && (
          <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded-md text-sm flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>{creator.viewerCount}</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start space-x-3 mb-3">
          <img
            src={creator.avatarUrl}
            alt={creator.username}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-text-primary line-clamp-2">
              {creator.streamTitle}
            </h3>
            <Link 
              to={`/creator/${creator.id}`}
              className="text-text-secondary hover:text-primary-600 text-sm"
            >
              {creator.username}
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-text-secondary mb-3">
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{creator.subscribers} followers</span>
          </div>
          <span className="bg-gray-100 text-text-primary px-2 py-1 rounded-md text-xs">
            {creator.category}
          </span>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {creator.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-primary-50 text-primary-600 px-2 py-1 rounded-md text-xs"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex space-x-2">
          <Button 
            variant={isLive ? 'primary' : 'outline'} 
            size="sm" 
            className="flex-1"
          >
            {isLive ? 'Watch Live' : 'View Profile'}
          </Button>
          <Button variant="ghost" size="sm">
            Follow
          </Button>
        </div>
      </div>
    </div>
  );
}

export default StreamCard;