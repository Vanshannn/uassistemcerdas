import React from 'react';
import { Play, Pause, Square, Volume2, RefreshCw } from 'lucide-react';

const Controls = ({ 
  isPlaying, 
  onPlay, 
  onPause, 
  onStop, 
  onNewQuote,
  volume,
  onVolumeChange 
}) => {
  return (
    <div className="controls">
      <div className="control-group">
        <button
          className="control-btn primary"
          onClick={isPlaying ? onPause : onPlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button
          className="control-btn"
          onClick={onStop}
          disabled={!isPlaying}
          aria-label="Stop"
        >
          <Square size={20} />
        </button>
        <button
          className="control-btn"
          onClick={onNewQuote}
          aria-label="New Quote"
        >
          <RefreshCw size={20} />
        </button>
      </div>
      <div className="volume-control">
        <Volume2 size={18} />
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="volume-slider"
        />
        <span className="volume-value">{Math.round(volume * 100)}%</span>
      </div>
    </div>
  );
};

export default Controls;

