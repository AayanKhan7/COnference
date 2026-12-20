import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { announcements } from '../config/conference';

export function AnnouncementsBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = announcements[activeIndex] ?? announcements[0];

  if (!current) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? announcements.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === announcements.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bulletin" aria-label="Conference announcements">
      <div aria-live="polite" aria-atomic="true">
        <h2>Announcements <span>{current.dateLabel}</span></h2>
        <Link to={current.link}>{current.title} <ArrowRight size={16} /></Link>
      </div>
      {announcements.length > 1 && (
        <div className="notice-controls">
          <button onClick={handlePrev} aria-label="Previous announcement"><ChevronLeft /></button>
          <button onClick={handleNext} aria-label="Next announcement"><ChevronRight /></button>
        </div>
      )}
    </section>
  );
}
