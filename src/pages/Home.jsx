import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, DollarSign, Zap, Star, TrendingUp } from 'lucide-react';
import Button from '../components/ui/Button';
import StreamCard from '../components/StreamCard';
import { useApp } from '../context/AppContext';

function Home() {
  const { creators } = useApp();
  const liveCreators = creators.filter(creator => creator.isLive);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="gradient-hero min-h-[600px] flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  Discover, Connect, and 
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-300">
                    Monetize Your Niche
                  </span>
                  Live Streams
                </h1>
                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  Join the platform where niche creators thrive. Build your community, engage with passionate audiences, and turn your expertise into sustainable income.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/discover">
                    <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100 w-full sm:w-auto">
                      Start Discovering
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Link to="/dashboard">
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                      Creator Dashboard
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="relative">
                <div className="glass-effect rounded-xl p-6 backdrop-blur-sm">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-white font-medium">3 creators live now</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {liveCreators.map((creator) => (
                        <div key={creator.id} className="text-center">
                          <img 
                            src={creator.avatarUrl} 
                            alt={creator.username}
                            className="w-16 h-16 rounded-full mx-auto mb-2 border-2 border-white/30"
                          />
                          <p className="text-white text-sm font-medium">{creator.username}</p>
                          <p className="text-white/70 text-xs">{creator.viewerCount} viewers</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              StreamVerse provides creators with powerful tools to grow their audience, 
              engage their community, and build sustainable revenue streams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Smart Discovery</h3>
              <p className="text-text-secondary">
                Get discovered by the right audience with our intelligent matching system that connects creators with viewers who love their niche.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Multiple Revenue Streams</h3>
              <p className="text-text-secondary">
                Monetize through tiered subscriptions, on-demand content sales, and community perks. Turn your passion into profit.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Creator Tools</h3>
              <p className="text-text-secondary">
                Promote across platforms, schedule collaborations, and manage your community with our comprehensive creator toolkit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Streams Section */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Live Now</h2>
              <p className="text-text-secondary">Join these creators who are streaming right now</p>
            </div>
            <Link to="/discover">
              <Button variant="outline">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveCreators.map((creator) => (
              <StreamCard key={creator.id} creator={creator} variant="live" />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">2,500+</div>
              <div className="text-text-secondary">Active Creators</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent-600 mb-2">50K+</div>
              <div className="text-text-secondary">Community Members</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">$2M+</div>
              <div className="text-text-secondary">Creator Earnings</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">150+</div>
              <div className="text-text-secondary">Niche Categories</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to grow your community?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of creators who are already building thriving communities and sustainable income streams on StreamVerse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                Start Creating
              </Button>
            </Link>
            <Link to="/discover">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Explore Creators
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;