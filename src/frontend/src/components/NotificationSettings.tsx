import { useNotifications } from '../hooks/useNotifications';
import { useLanguage } from '../contexts/LanguageContext';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Bell, BellOff } from 'lucide-react';

export default function NotificationSettings() {
  const { t } = useLanguage();
  const { permission, requestPermission, notificationTime, setNotificationTime, enabled, setEnabled } = useNotifications();

  const handleEnableToggle = async (checked: boolean) => {
    if (checked && permission !== 'granted') {
      const granted = await requestPermission();
      if (granted) {
        setEnabled(true);
      }
    } else {
      setEnabled(checked);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-sacred-brown font-semibold flex items-center gap-2">
            {enabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
            {t('settings.enableNotifications')}
          </Label>
          {permission === 'denied' && (
            <p className="text-sm text-destructive">{t('settings.permissionDenied')}</p>
          )}
          {permission === 'granted' && enabled && (
            <p className="text-sm text-green-600">{t('settings.permissionGranted')}</p>
          )}
        </div>
        <Switch checked={enabled} onCheckedChange={handleEnableToggle} />
      </div>

      {permission === 'default' && !enabled && (
        <Button
          onClick={requestPermission}
          variant="outline"
          className="w-full border-gold text-sacred-brown hover:bg-gold/20"
        >
          {t('settings.requestPermission')}
        </Button>
      )}

      {enabled && (
        <div className="space-y-2">
          <Label htmlFor="notificationTime" className="text-sacred-brown font-semibold">
            {t('settings.notificationTime')}
          </Label>
          <Input
            id="notificationTime"
            type="time"
            value={notificationTime}
            onChange={(e) => setNotificationTime(e.target.value)}
            className="border-gold/50 focus:border-gold bg-white/90"
          />
        </div>
      )}
    </div>
  );
}
