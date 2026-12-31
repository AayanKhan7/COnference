import { DesktopNavbar } from './DesktopNavbar';
import { MobileNavbar } from './MobileNavbar';
import './Header.css';

/**
 * Renders distinct, purpose-built navigation bars for Desktop (≥ 1024px)
 * and Mobile (< 1024px), sharing a single source of truth in navData.ts.
 */
export function Header() {
  return (
    <>
      <DesktopNavbar />
      <MobileNavbar />
    </>
  );
}
