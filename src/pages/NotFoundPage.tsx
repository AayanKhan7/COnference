import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested page on the ImCReTE 2027 conference portal could not be found."
      />
      <section className="container-wide py-24 text-center">
        <div className="max-w-md mx-auto space-y-5">
          <p className="inline-flex items-center rounded-full bg-primary-tint border border-primary/20 px-3 py-1 text-xs font-semibold text-primary">
            Error 404
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] text-secondary">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            The conference page you requested is not available. Return to the ImCReTE 2027
            homepage to view Call for Papers, Committees, and Important Dates.
          </p>
          <Link
            to="/"
            className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
