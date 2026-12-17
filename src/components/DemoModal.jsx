import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

/** "Book Free Demo" pop-up. Open it with openDemo() from src/lib/ui.js. */
export default function DemoModal() {
  const [open, setOpen] = useState(false);
  const [opts, setOpts] = useState({});
  const [formKey, setFormKey] = useState(0);
  const dialogRef = useRef(null);
  const lastFocus = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onOpen = (e) => {
      lastFocus.current = document.activeElement;
      setOpts(e.detail || {});
      setFormKey((k) => k + 1);
      setOpen(true);
    };
    window.addEventListener('cb:open-demo', onOpen);
    return () => window.removeEventListener('cb:open-demo', onOpen);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('cb-modal-open');
    const t = setTimeout(() => dialogRef.current?.querySelector('input')?.focus(), 50);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('cb-modal-open');
      clearTimeout(t);
      lastFocus.current?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="cb-modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="cb-modal" role="dialog" aria-modal="true" aria-label="Book a free demo class" ref={dialogRef}>
        <button type="button" className="cb-modal-close" onClick={() => setOpen(false)} aria-label="Close">
          <X size={22} />
        </button>
        <EnquiryForm
          key={formKey}
          idPrefix="demo"
          source={opts.source || `Book Free Demo pop-up (${pathname})`}
          defaultCourse={opts.course || ''}
        />
      </div>
    </div>
  );
}
