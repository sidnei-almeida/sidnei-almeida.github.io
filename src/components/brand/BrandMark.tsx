import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';

/** Letter-spaced text wordmark, for navbar and footer. */
export function BrandMark({ className = '' }: { inverse?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      className={`site-brand inline-flex items-center text-[13px] font-normal uppercase tracking-[0.32em] text-white ${className}`}
      aria-label={profile.name}
    >
      <span>{profile.name}</span>
    </Link>
  );
}
