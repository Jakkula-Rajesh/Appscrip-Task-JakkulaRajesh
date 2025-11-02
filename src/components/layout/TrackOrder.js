import React, { useState } from 'react';
import '../../styles/TrackOrder.css';

const TrackOrder = ({ open = false, onClose = () => {} }) => {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    // Mock tracking: if id contains '123' show delivered else show in transit
    if (!orderId) return;
    if (orderId.includes('123')) setStatus('Delivered');
    else setStatus('In Transit');
  };

  if (!open) return null;

  return (
    <div className="track-modal" role="dialog" aria-modal="true">
      <div className="track-panel">
        <div className="track-header">
          <h3>Track Order</h3>
          <button onClick={onClose}>✕</button>
        </div>
        <div className="track-body">
          <form onSubmit={handleTrack}>
            <label htmlFor="orderId">Enter Order ID</label>
            <input id="orderId" value={orderId} onChange={e=>setOrderId(e.target.value)} placeholder="e.g. ORD-12345" />
            <button type="submit">Track</button>
          </form>
          {status && (
            <div className="track-result">Status: <strong>{status}</strong></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
