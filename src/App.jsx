import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import QuoteCard from './components/QuoteCard';
import Controls from './components/Controls';
import CategorySelector from './components/CategorySelector';
import Settings from './components/Settings';
import History from './components/History';
import { getRandomQuote, getAllCategories } from './data/quotes';
import { speechService } from './utils/speech';
import { userPreferences, quoteHistory, dailyQuote } from './utils/storage';
import { History as HistoryIcon } from 'lucide-react';
import './App.css';

function App() {
  const [currentQuote, setCurrentQuote] = useState('');
  const [currentCategory, setCurrentCategory] = useState('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [preferences, setPreferences] = useState(userPreferences.get());
  const [history, setHistory] = useState(quoteHistory.get());
  const [volume, setVolume] = useState(preferences.speechVolume);

  // Initialize speech service
  useEffect(() => {
    speechService.setRate(preferences.speechRate);
    speechService.setPitch(preferences.speechPitch);
    speechService.setVolume(preferences.speechVolume);
    if (preferences.preferredVoice) {
      speechService.setVoice(preferences.preferredVoice);
    }
  }, [preferences]);

  // Load initial quote
  useEffect(() => {
    loadNewQuote();
  }, []);

  const loadNewQuote = (category = null) => {
    const cat = category || currentCategory;
    const quote = getRandomQuote(cat === 'all' ? null : cat);
    setCurrentQuote(quote);
    setCurrentCategory(cat);
    
    // Save to history
    quoteHistory.add(quote, cat);
    setHistory(quoteHistory.get());

    // Auto play if enabled
    if (preferences.autoPlay) {
      setTimeout(() => {
        handlePlay();
      }, 500);
    }
  };

  const handlePlay = async () => {
    if (isPlaying) {
      speechService.pause();
      setIsPlaying(false);
    } else {
      try {
        await speechService.speak(currentQuote, {
          rate: preferences.speechRate,
          pitch: preferences.speechPitch,
          volume: preferences.speechVolume,
          voice: preferences.preferredVoice,
          onStart: () => setIsPlaying(true),
          onEnd: () => setIsPlaying(false),
          onError: () => setIsPlaying(false)
        });
      } catch (error) {
        console.error('Error speaking:', error);
        alert('Terjadi kesalahan saat memutar suara. Pastikan browser mendukung Text-to-Speech.');
      }
    }
  };

  const handlePause = () => {
    speechService.pause();
    setIsPlaying(false);
  };

  const handleStop = () => {
    speechService.stop();
    setIsPlaying(false);
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    speechService.setVolume(newVolume);
    userPreferences.update({ speechVolume: newVolume });
    setPreferences(userPreferences.get());
  };

  const handleCategoryChange = (category) => {
    setCurrentCategory(category);
    loadNewQuote(category);
  };

  const handleSettingsSave = (newPrefs) => {
    userPreferences.save(newPrefs);
    setPreferences(newPrefs);
    speechService.setRate(newPrefs.speechRate);
    speechService.setPitch(newPrefs.speechPitch);
    speechService.setVolume(newPrefs.speechVolume);
    if (newPrefs.preferredVoice) {
      speechService.setVoice(newPrefs.preferredVoice);
    }
  };

  const handleFavorite = () => {
    // Simple favorite toggle (can be enhanced with favorite storage)
    alert('Fitur favorit akan menyimpan quote ke koleksi favorit Anda!');
  };

  const handleHistoryClear = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus semua riwayat?')) {
      quoteHistory.clear();
      setHistory([]);
    }
  };

  const handleSelectQuote = (quote, category) => {
    setCurrentQuote(quote);
    setCurrentCategory(category);
  };

  return (
    <div className="app">
      <Header onSettingsClick={() => setIsSettingsOpen(true)} />
      
      <main className="main-content">
        <div className="container">
          <div className="quote-section">
            <QuoteCard
              quote={currentQuote}
              category={currentCategory !== 'all' ? currentCategory : null}
              onFavorite={handleFavorite}
              isFavorite={false}
            />
            
            <Controls
              isPlaying={isPlaying}
              onPlay={handlePlay}
              onPause={handlePause}
              onStop={handleStop}
              onNewQuote={() => loadNewQuote()}
              volume={volume}
              onVolumeChange={handleVolumeChange}
            />
          </div>

          <CategorySelector
            selectedCategory={currentCategory}
            onCategoryChange={handleCategoryChange}
          />

          <div className="action-buttons">
            <button
              className="history-btn"
              onClick={() => setIsHistoryOpen(true)}
            >
              <HistoryIcon size={20} />
              Riwayat
            </button>
          </div>
        </div>
      </main>

      <Settings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        preferences={preferences}
        onSave={handleSettingsSave}
      />

      <History
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClear={handleHistoryClear}
        onSelectQuote={handleSelectQuote}
      />

      <footer className="footer">
        <p>Smart Daily Motivation - Aplikasi Pemberi Motivasi Harian</p>
        <p>Dibuat dengan ❤️ untuk UAS Sistem Cerdas</p>
      </footer>
    </div>
  );
}

export default App;

