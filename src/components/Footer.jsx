import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Twitter, Discord, Github } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-surface border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-md flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">StreamVerse</span>
            </div>
            <p className="text-text-secondary mb-4 max-w-md">
              Discover, Connect, and Monetize Your Niche Live Streams. Empowering creators with tools for better discovery, engagement, and monetization.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-text-secondary hover:text-primary-600">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-primary-600">
                <Discord className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-primary-600">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Platform
            </h3>
            <ul className="space-y-2">
              <li><Link to="/discover" className="text-text-secondary hover:text-primary-600">Discover</Link></li>
              <li><Link to="/dashboard" className="text-text-secondary hover:text-primary-600">Creator Dashboard</Link></li>
              <li><a href="#" className="text-text-secondary hover:text-primary-600">API</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary-600">Integrations</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-secondary hover:text-primary-600">Help Center</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary-600">Creator Guide</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary-600">Community</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary-600">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-text-secondary text-sm text-center">
            © 2024 StreamVerse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;