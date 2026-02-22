import { useParams, useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useGetProfileDetails, useIncrementPrayerCount, useGetTodayCount } from '../hooks/useQueries';
import { useCounterQueue } from '../hooks/useCounterQueue';
import PrayerCounter from '../components/PrayerCounter';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useEffect, useRef } from 'react';

export default function CounterPage() {
  const { deityName } = useParams({ from: '/counter/$deityName' });
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useGetProfileDetails(deityName);
  const { data: todayCount = 0 } = useGetTodayCount(deityName);
  const incrementMutation = useIncrementPrayerCount(deityName);
  const errorShownRef = useRef(false);

  const counterQueue = useCounterQueue({
    onFlush: async (count) => {
      try {
        await incrementMutation.mutateAsync(count);
        errorShownRef.current = false;
      } catch (error) {
        if (!errorShownRef.current) {
          toast.error(t('counter.saveFailed'), {
            description: t('counter.saveFailedDesc'),
            duration: 5000,
          });
          errorShownRef.current = true;
        }
        throw error;
      }
    },
    flushInterval: 300,
  });

  const handleIncrement = () => {
    counterQueue.enqueue();
  };

  const handleRetry = () => {
    const pendingCount = counterQueue.getPendingCount();
    if (pendingCount > 0) {
      counterQueue.forceFlush();
    }
  };

  // Flush on unmount
  useEffect(() => {
    return () => {
      counterQueue.forceFlush();
    };
  }, [counterQueue]);

  // Show success toast when mutation succeeds after error
  useEffect(() => {
    if (incrementMutation.isSuccess && errorShownRef.current) {
      toast.success(t('counter.saveSuccess'));
      errorShownRef.current = false;
    }
  }, [incrementMutation.isSuccess, t]);

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 animate-spin text-saffron" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-xl text-sacred-brown/70">{t('common.error')}</p>
        <Button onClick={() => navigate({ to: '/' })} className="mt-4">
          {t('common.back')}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Button
        onClick={() => navigate({ to: '/' })}
        variant="ghost"
        className="text-sacred-brown hover:bg-gold/20"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        {t('common.back')}
      </Button>

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border-4 border-gold">
        <PrayerCounter
          profile={profile}
          currentCount={todayCount}
          onIncrement={handleIncrement}
          isIncrementing={incrementMutation.isPending}
          error={incrementMutation.error}
          onRetry={handleRetry}
        />
      </div>
    </div>
  );
}
