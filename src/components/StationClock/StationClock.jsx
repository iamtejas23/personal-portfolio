import React, { useEffect, useState } from 'react';
import './StationClock.css';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
});

const StationClock = () => {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Rendered at ten past ten until the browser knows the time, so server and client markup match.
  const [h, m, s] = now ? format.format(now).split(':').map(Number) : [10, 10, 0];

  return (
    <div className="station-clock">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#171718" stroke="#f5f5f5" strokeWidth="7" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="60" y1="12" x2="60" y2={i % 3 ? 18 : 23} stroke="#f5f5f5" strokeWidth={i % 3 ? 3 : 5} transform={`rotate(${i * 30} 60 60)`} />
        ))}
        <line x1="60" y1="66" x2="60" y2="33" stroke="#f5f5f5" strokeWidth="7" transform={`rotate(${(h % 12) * 30 + m / 2} 60 60)`} />
        <line x1="60" y1="68" x2="60" y2="20" stroke="#f5f5f5" strokeWidth="5" transform={`rotate(${m * 6} 60 60)`} />
        {now && <line x1="60" y1="72" x2="60" y2="18" stroke="#ffcb1f" strokeWidth="2" transform={`rotate(${s * 6} 60 60)`} />}
        <circle cx="60" cy="60" r="5" fill="#ffcb1f" />
      </svg>
      <p>
        <strong>{now ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` : '--:--'}</strong>
        <span>Kolhapur time (IST)</span>
      </p>
    </div>
  );
};

export default StationClock;
