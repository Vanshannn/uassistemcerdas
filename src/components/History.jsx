import React from 'react';
import { History as HistoryIcon, Trash2, Clock } from 'lucide-react';

const History = ({ isOpen, onClose, history, onClear, onSelectQuote }) => {
  if (!isOpen) return null;

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Baru saja';
    if (minutes < 60) return `${minutes} menit lalu`;
    if (hours < 24) return `${hours} jam lalu`;
    if (days < 7) return `${days} hari lalu`;
    return date.toLocaleDateString('id-ID');
  };

  return (
    <div className="history-overlay" onClick={onClose}>
      <div className="history-modal" onClick={(e) => e.stopPropagation()}>
        <div className="history-header">
          <div className="history-title">
            <HistoryIcon size={24} />
            <h2>Riwayat Quote</h2>
          </div>
          <div className="history-actions">
            {history.length > 0 && (
              <button className="clear-btn" onClick={onClear}>
                <Trash2 size={18} />
                Hapus Semua
              </button>
            )}
            <button className="close-btn" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <div className="history-content">
          {history.length === 0 ? (
            <div className="empty-history">
              <HistoryIcon size={48} />
              <p>Belum ada riwayat quote</p>
            </div>
          ) : (
            <div className="history-list">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="history-item"
                  onClick={() => {
                    onSelectQuote(item.quote, item.category);
                    onClose();
                  }}
                >
                  <div className="history-quote">
                    <p>"{item.quote}"</p>
                    <span className="history-category">{item.category}</span>
                  </div>
                  <div className="history-time">
                    <Clock size={14} />
                    {formatDate(item.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;

