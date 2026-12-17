import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({ eyebrow, title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative bg-surface border-b border-border bg-engineering-grid">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-text-subtle">
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-border-strong" aria-hidden="true" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-primary transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-secondary font-semibold">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {eyebrow}
            </p>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
