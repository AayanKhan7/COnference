import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested page on the TECHTONIC 2027 conference portal could not be found."
      />
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-md mx-auto space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            Error 404
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-secondary">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            The conference page you requested is not available. Return to the TECHTONIC 2027
            homepage to view Call for Papers, Research Tracks, and Important Dates.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
