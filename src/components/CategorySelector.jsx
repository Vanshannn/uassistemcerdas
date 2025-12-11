import React from 'react';
import { Check } from 'lucide-react';

const categories = [
  { id: 'all', name: 'Semua', icon: '✨' },
  { id: 'success', name: 'Kesuksesan', icon: '🎯' },
  { id: 'motivation', name: 'Motivasi', icon: '💪' },
  { id: 'work', name: 'Pekerjaan', icon: '💼' },
  { id: 'life', name: 'Kehidupan', icon: '🌟' },
  { id: 'health', name: 'Kesehatan', icon: '🏃' },
  { id: 'study', name: 'Belajar', icon: '📚' },
];

const CategorySelector = ({ selectedCategory, onCategoryChange }) => {
  return (
    <div className="category-selector">
      <h3>Pilih Kategori</h3>
      <div className="category-grid">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.id)}
          >
            <span className="category-icon">{category.icon}</span>
            <span className="category-name">{category.name}</span>
            {selectedCategory === category.id && (
              <Check size={16} className="check-icon" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;

