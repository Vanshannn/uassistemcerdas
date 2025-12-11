import React from 'react';
import { Quote, Heart, Share2 } from 'lucide-react';

const QuoteCard = ({ quote, category, onFavorite, isFavorite }) => {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Smart Daily Motivation',
          text: quote,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(quote);
      alert('Quote berhasil disalin ke clipboard!');
    }
  };

  return (
    <div className="quote-card fade-in">
      <div className="quote-icon">
        <Quote size={32} />
      </div>
      <div className="quote-content">
        <p className="quote-text">{quote}</p>
        {category && (
          <span className="quote-category">{category}</span>
        )}
      </div>
      <div className="quote-actions">
        <button
          className={`action-btn ${isFavorite ? 'active' : ''}`}
          onClick={onFavorite}
          aria-label="Favorite"
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
        <button
          className="action-btn"
          onClick={handleShare}
          aria-label="Share"
        >
          <Share2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default QuoteCard;

