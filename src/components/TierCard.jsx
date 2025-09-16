import React, { useState } from 'react';
import { Check, Crown, Star } from 'lucide-react';
import Button from './ui/Button';
import { usePaymentContext } from '../context/PaymentContext';
import { useApp } from '../context/AppContext';

function TierCard({ tier, creatorName }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { createSession } = usePaymentContext();
  const { subscribe } = useApp();

  const handleSubscribe = async () => {
    setIsProcessing(true);
    try {
      await createSession(`$${tier.price}`);
      subscribe(tier.id);
      setIsSubscribed(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const tierIcons = {
    'Supporter': Star,
    'VIP': Crown,
    'Art Lover': Star,
    'Artist': Crown,
    'Beat Lover': Star,
    'Producer': Crown
  };

  const Icon = tierIcons[tier.name] || Star;

  return (
    <div className="bg-surface rounded-lg shadow-card p-6 border border-gray-200 hover:border-primary-300 transition-colors">
      <div className="flex items-center space-x-2 mb-4">
        <Icon className="w-5 h-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-text-primary">{tier.name}</h3>
      </div>

      <div className="mb-4">
        <span className="text-2xl font-bold text-text-primary">${tier.price}</span>
        <span className="text-text-secondary">/month</span>
      </div>

      <div className="space-y-3 mb-6">
        {tier.perks.map((perk, index) => (
          <div key={index} className="flex items-start space-x-2">
            <Check className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-text-secondary">{perk}</span>
          </div>
        ))}
      </div>

      <Button
        variant={isSubscribed ? 'secondary' : 'primary'}
        className="w-full"
        disabled={isProcessing || isSubscribed}
        onClick={handleSubscribe}
      >
        {isProcessing ? 'Processing...' : isSubscribed ? 'Subscribed' : `Subscribe to ${creatorName}`}
      </Button>
    </div>
  );
}

export default TierCard;