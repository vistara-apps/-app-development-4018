import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [creators, setCreators] = useState([
    {
      id: 1,
      username: 'techguru',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      category: 'Technology',
      tags: ['coding', 'tutorials', 'web dev'],
      subscribers: 1250,
      isLive: true,
      viewerCount: 89,
      bio: 'Full-stack developer sharing coding tutorials and tech reviews',
      streamTitle: 'Building a React App from Scratch',
      tiers: [
        { id: 1, name: 'Supporter', price: 5, perks: ['Chat access', 'Custom emoji'] },
        { id: 2, name: 'VIP', price: 15, perks: ['Early access', 'Private Discord', 'Code reviews'] }
      ]
    },
    {
      id: 2,
      username: 'artcreator',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      category: 'Art & Design',
      tags: ['digital art', 'painting', 'tutorials'],
      subscribers: 890,
      isLive: false,
      viewerCount: 0,
      bio: 'Digital artist teaching painting techniques and art fundamentals',
      streamTitle: 'Watercolor Landscape Painting',
      tiers: [
        { id: 3, name: 'Art Lover', price: 8, perks: ['HD stream access', 'Art downloads'] },
        { id: 4, name: 'Artist', price: 25, perks: ['1-on-1 critiques', 'Exclusive tutorials', 'Art supplies discount'] }
      ]
    },
    {
      id: 3,
      username: 'musicmaker',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      category: 'Music',
      tags: ['electronic', 'live mixing', 'production'],
      subscribers: 2100,
      isLive: true,
      viewerCount: 156,
      bio: 'Electronic music producer and DJ sharing live sets and production tips',
      streamTitle: 'Late Night Electronic Set',
      tiers: [
        { id: 5, name: 'Beat Lover', price: 10, perks: ['High quality audio', 'Track downloads'] },
        { id: 6, name: 'Producer', price: 30, perks: ['Stems access', 'Production feedback', 'Collaboration opportunities'] }
      ]
    }
  ]);

  const [onDemandContent, setOnDemandContent] = useState([
    {
      id: 1,
      creatorId: 1,
      title: 'Complete React Hooks Masterclass',
      description: 'Learn React Hooks from basic to advanced concepts',
      price: 19.99,
      contentType: 'video',
      duration: '2h 30m',
      thumbnailUrl: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      creatorId: 2,
      title: 'Digital Portrait Painting Course',
      description: 'Step-by-step guide to creating stunning digital portraits',
      price: 24.99,
      contentType: 'video',
      duration: '3h 15m',
      thumbnailUrl: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=200&fit=crop'
    }
  ]);

  const [subscriptions, setSubscriptions] = useState([]);
  const [purchases, setPurchases] = useState([]);

  const subscribe = (tierId) => {
    setSubscriptions(prev => [...prev, { tierId, startDate: new Date(), status: 'active' }]);
  };

  const purchaseContent = (contentId) => {
    setPurchases(prev => [...prev, { contentId, purchaseDate: new Date() }]);
  };

  const value = {
    user,
    setUser,
    creators,
    setCreators,
    onDemandContent,
    setOnDemandContent,
    subscriptions,
    purchases,
    subscribe,
    purchaseContent
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}