import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useSpeech } from '../hooks/useSpeech';
import type { DeityProfile } from '../backend';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';

interface PrayerCounterProps {
  profile: DeityProfile;
  currentCount: number;
  onIncrement: () => void;
  isIncrementing: boolean;
  error: Error | null;
  onRetry?: () => void;
}

export default function PrayerCounter({ 
  profile, 
  currentCount, 
  onIncrement, 
  isIncrementing,
  error,
  onRetry 
}: PrayerCounterProps) {
  const { t, language } = useLanguage();
  const { speak } = useSpeech();
  const [imageError, setImageError] = useState(false);
  const [displayCount, setDisplayCount] = useState(currentCount);

  // Update display count when prop changes
  useEffect(() => {
    setDisplayCount(currentCount);
  }, [currentCount]);

  const handleTap = () => {
    // Immediately update display for instant feedback
    setDisplayCount(prev => prev + 1);
    
    // Trigger backend update
    onIncrement();
    
    // Speak deity name
    speak(profile.name, language);
  };

  const imageUrl = !imageError 
    ? profile.photo.getDirectURL() 
    : '/assets/generated/deity-placeholder.dim_400x400.png';

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative">
        <div className="w-64 h-64 rounded-full overflow-hidden border-8 border-gold shadow-2xl">
          <img
            src={imageUrl}
            alt={profile.name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-saffron to-gold px-6 py-2 rounded-full shadow-lg border-2 border-white">
          <h2 className="text-2xl font-bold text-white font-serif">{profile.name}</h2>
        </div>
      </div>

      <div className="text-center space-y-2">
        <p className="text-sacred-brown/70 font-medium">{t('counter.totalToday')}</p>
        <div className="text-7xl font-bold text-saffron drop-shadow-lg animate-pulse">
          {displayCount}
        </div>
        <p className="text-sacred-brown/70 font-medium">{t('counter.prayers')}</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-2 rounded-lg border border-destructive/20">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm">{t('counter.error')}</span>
          {onRetry && (
            <Button
              onClick={onRetry}
              variant="ghost"
              size="sm"
              className="ml-2 h-auto py-1 px-2 text-xs"
            >
              {t('common.retry')}
            </Button>
          )}
        </div>
      )}

      <Button
        onClick={handleTap}
        disabled={false}
        className="w-64 h-64 rounded-full bg-gradient-to-br from-saffron via-gold to-saffron-dark hover:scale-105 active:scale-95 transition-all duration-200 shadow-2xl text-white font-bold text-2xl border-8 border-gold disabled:opacity-50"
      >
        <span className="drop-shadow-lg">{t('counter.tapToCount')}</span>
      </Button>

      {isIncrementing && (
        <p className="text-xs text-sacred-brown/50">{t('counter.syncing')}</p>
      )}
    </div>
  );
}
