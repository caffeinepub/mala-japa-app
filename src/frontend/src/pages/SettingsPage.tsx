import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from '../components/LanguageSelector';
import NotificationSettings from '../components/NotificationSettings';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold text-sacred-brown font-serif">
        {t('settings.title')}
      </h2>

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border-4 border-gold space-y-8">
        <div className="space-y-4">
          <Label className="text-xl text-sacred-brown font-semibold font-serif">
            {t('settings.language')}
          </Label>
          <LanguageSelector />
        </div>

        <Separator className="bg-gold/30" />

        <div className="space-y-4">
          <Label className="text-xl text-sacred-brown font-semibold font-serif">
            {t('settings.notifications')}
          </Label>
          <NotificationSettings />
        </div>
      </div>
    </div>
  );
}
