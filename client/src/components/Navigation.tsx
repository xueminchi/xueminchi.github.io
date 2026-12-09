import { Link, useLocation } from 'wouter';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const Navigation = () => {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isHome = location === '/';
  const isResearch = location === '/research' || location.startsWith('/research/');
  const isBlog = location === '/blog' || location.startsWith('/blog/');

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="container site-nav-inner">
        <Link href="/" className="site-brand">
          Xuemin Chi
        </Link>

        <div className="nav-group">
          <Link
            href="/"
            className={`nav-pill${isHome ? ' active' : ''}`}
            aria-current={isHome ? 'page' : undefined}
          >
            Home
          </Link>
          <Link
            href="/research"
            className={`nav-pill${isResearch ? ' active' : ''}`}
            aria-current={isResearch ? 'page' : undefined}
          >
            Research
          </Link>
          <Link
            href="/blog"
            className={`nav-pill${isBlog ? ' active' : ''}`}
            aria-current={isBlog ? 'page' : undefined}
          >
            Blog
          </Link>

          {toggleTheme && (
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to warm light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
