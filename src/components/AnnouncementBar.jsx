import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { FDE_PATH, upcomingBatchLabel } from '../data/fde';

const KEY = 'cb-announce-dismissed';

/** One-line strip above the header promoting the FDE course. Dismissible. */
export default function AnnouncementBar() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem(KEY) === '1') setHidden(true); } catch { /* private mode */ }
  }, []);
  if (hidden) return null;

  const batch = upcomingBatchLabel();
  const dismiss = () => {
    setHidden(true);
    try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ }
  };

  return (
    <div className="cb-announce" role="region" aria-label="Announcement">
      <div className="cb-container cb-announce-inner">
        <span className="cb-announce-tag">New</span>
        <span className="cb-announce-text">
          {batch
            ? <>Forward Deployed Engineer batch starts {batch}. Limited seats.</>
            : <>Forward Deployed Engineer program: live online and in Kondapur.</>}
        </span>
        <Link to={FDE_PATH} className="cb-announce-link">
          {batch ? 'Reserve a seat' : 'Explore'} <ArrowRight size={14} />
        </Link>
        <button type="button" className="cb-announce-close" onClick={dismiss} aria-label="Dismiss announcement">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
