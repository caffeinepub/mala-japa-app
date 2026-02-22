import { Link, useRouterState } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Home, FileText, Settings as SettingsIcon } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const isActive = (path: string) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-saffron-light via-cream to-gold-light">
      <div 
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/prayer-background.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <header className="relative z-10 bg-saffron/90 backdrop-blur-sm border-b-2 border-gold shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="/assets/generated/app-icon.dim_512x512.png" 
                alt="Divine Counter" 
                className="w-12 h-12 rounded-full shadow-lg"
              />
              <div>
                <h1 className="text-2xl font-bold text-white drop-shadow-md font-serif">
                  {t('app.title')}
                </h1>
                <p className="text-xs text-cream">{t('app.subtitle')}</p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      <nav className="relative z-10 bg-sacred-brown/90 backdrop-blur-sm border-t-2 border-gold shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-around py-3">
            <Link
              to="/"
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                isActive('/') || isActive('/profiles')
                  ? 'bg-gold text-sacred-brown'
                  : 'text-cream hover:bg-sacred-brown-light'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs font-medium">{t('nav.profiles')}</span>
            </Link>
            <Link
              to="/reports"
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                isActive('/reports')
                  ? 'bg-gold text-sacred-brown'
                  : 'text-cream hover:bg-sacred-brown-light'
              }`}
            >
              <FileText className="w-6 h-6" />
              <span className="text-xs font-medium">{t('nav.reports')}</span>
            </Link>
            <Link
              to="/settings"
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                isActive('/settings')
                  ? 'bg-gold text-sacred-brown'
                  : 'text-cream hover:bg-sacred-brown-light'
              }`}
            >
              <SettingsIcon className="w-6 h-6" />
              <span className="text-xs font-medium">{t('nav.settings')}</span>
            </Link>
          </div>
        </div>
      </nav>

      <footer className="relative z-10 bg-sacred-brown/80 backdrop-blur-sm border-t border-gold/30 py-4">
        <div className="container mx-auto px-4 text-center">
          <p className="text-cream text-sm">
            © {new Date().getFullYear()} {t('app.title')} • Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
