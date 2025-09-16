import React, { useState } from 'react';
import { Play, Clock, DollarSign } from 'lucide-react';
import Button from './ui/Button';
import { usePaymentContext } from '../context/PaymentContext';
import { useApp } from '../context/AppContext';

function ContentCard({ content, creator }) {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);
  const { createSession } = usePaymentContext();
  const { purchaseContent } = useApp();

  const handlePurchase = async () => {
    setIsPurchasing(true);
    try {
      await createSession(`$${content.price}`);
      purchaseContent(content.id);
      setIsPurchased(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <div className="bg-surface rounded-lg shadow-card overflow-hidden">
      <div className="relative">
        <img
          src={content.thumbnailUrl}
          alt={content.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="w-12 h-12 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
            <Play className="w-6 h-6 text-gray-800 ml-1" />
          </div>
        </div>
        <div className="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded-md text-sm flex items-center space-x-1">
          <Clock className="w-4 h-4" />
          <span>{content.duration}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
          {content.title}
        </h3>
        <p className="text-text-secondary text-sm mb-3 line-clamp-2">
          {content.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img
              src={creator.avatarUrl}
              alt={creator.username}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm text-text-secondary">{creator.username}</span>
          </div>
          <div className="flex items-center space-x-1 text-primary-600 font-semibold">
            <DollarSign className="w-4 h-4" />
            <span>{content.price}</span>
          </div>
        </div>

        <Button
          variant={isPurchased ? 'secondary' : 'primary'}
          className="w-full"
          disabled={isPurchasing || isPurchased}
          onClick={handlePurchase}
        >
          {isPurchasing ? 'Processing...' : isPurchased ? 'Watch Now' : 'Purchase & Watch'}
        </Button>
      </div>
    </div>
  );
}

export default ContentCard;