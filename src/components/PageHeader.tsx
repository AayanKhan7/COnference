import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  meta?: ReactNode;
}

export function PageHeader({ title, subtitle, breadcrumbs, eyebrow, meta }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-secondary text-white border-b border-accent/35">
      <div className="pointer-events-none absolute inset-0 bg-monograph-grid opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-primary via-accent/60 to-transparent" aria-hidden="true" />

      <div className="relative container-page py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/65">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-white/35" aria-hidden="true" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-accent-light font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3 hero-enter">
            {eyebrow && (
              <p className="editorial-index editorial-index-light">{eyebrow}</p>
            )}
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.028em] text-white">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-white/76 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          {meta && (
            <div className="shrink-0 hero-enter-delay-1">
              {meta}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
