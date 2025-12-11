import React, { useState, useEffect } from 'react';
import { X, Volume2, Gauge, Music } from 'lucide-react';
import { speechService } from '../utils/speech';

const Settings = ({ isOpen, onClose, preferences, onSave }) => {
  const [localPrefs, setLocalPrefs] = useState(preferences);
  const [voices, setVoices] = useState([]);
  const [indonesianVoices, setIndonesianVoices] = useState([]);

  useEffect(() => {
    loadVoices();
  }, []);

  const loadVoices = async () => {
    const allVoices = await speechService.getVoices();
    const indoVoices = await speechService.getIndonesianVoices();
    setVoices(allVoices);
    setIndonesianVoices(indoVoices);
  };

  const handleChange = (key, value) => {
    setLocalPrefs(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(localPrefs);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Pengaturan</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="settings-content">
          <div className="setting-group">
            <label>
              <Volume2 size={18} />
              Volume: {Math.round(localPrefs.speechVolume * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={localPrefs.speechVolume}
              onChange={(e) => handleChange('speechVolume', parseFloat(e.target.value))}
            />
          </div>

          <div className="setting-group">
            <label>
              <Gauge size={18} />
              Kecepatan: {localPrefs.speechRate.toFixed(1)}x
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={localPrefs.speechRate}
              onChange={(e) => handleChange('speechRate', parseFloat(e.target.value))}
            />
          </div>

          <div className="setting-group">
            <label>
              <Music size={18} />
              Pitch: {localPrefs.speechPitch.toFixed(1)}
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={localPrefs.speechPitch}
              onChange={(e) => handleChange('speechPitch', parseFloat(e.target.value))}
            />
          </div>

          <div className="setting-group">
            <label>Pilih Suara</label>
            <select
              value={localPrefs.preferredVoice || ''}
              onChange={(e) => handleChange('preferredVoice', e.target.value)}
            >
              <option value="">Default (Otomatis)</option>
              {indonesianVoices.length > 0 && (
                <optgroup label="Suara Indonesia">
                  {indonesianVoices.map(voice => (
                    <option key={voice.name} value={voice.name}>
                      {voice.name} ({voice.lang})
                    </option>
                  ))}
                </optgroup>
              )}
              <optgroup label="Semua Suara">
                {voices.map(voice => (
                  <option key={voice.name} value={voice.name}>
                    {voice.name} ({voice.lang})
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="setting-group">
            <label>
              <input
                type="checkbox"
                checked={localPrefs.autoPlay}
                onChange={(e) => handleChange('autoPlay', e.target.checked)}
              />
              Putar Otomatis saat Quote Baru
            </label>
          </div>

          <div className="setting-group">
            <label>Kategori Favorit</label>
            <div className="favorite-categories">
              {['success', 'motivation', 'work', 'life', 'health', 'study'].map(cat => (
                <label key={cat} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={localPrefs.favoriteCategories?.includes(cat)}
                    onChange={(e) => {
                      const current = localPrefs.favoriteCategories || [];
                      if (e.target.checked) {
                        handleChange('favoriteCategories', [...current, cat]);
                      } else {
                        handleChange('favoriteCategories', current.filter(c => c !== cat));
                      }
                    }}
                  />
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="settings-footer">
          <button className="btn-secondary" onClick={onClose}>
            Batal
          </button>
          <button className="btn-primary" onClick={handleSave}>
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

