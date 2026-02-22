import { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [notificationTime, setNotificationTimeState] = useState<string>(() => {
    return localStorage.getItem('notificationTime') || '09:00';
  });
  const [enabled, setEnabledState] = useState<boolean>(() => {
    return localStorage.getItem('notificationsEnabled') === 'true';
  });
  const { t } = useLanguage();

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) {
      return false;
    }

    const result = await Notification.requestPermission();
    setPermission(result);
    return result === 'granted';
  }, []);

  const setNotificationTime = useCallback((time: string) => {
    setNotificationTimeState(time);
    localStorage.setItem('notificationTime', time);
  }, []);

  const setEnabled = useCallback((value: boolean) => {
    setEnabledState(value);
    localStorage.setItem('notificationsEnabled', value.toString());
  }, []);

  const scheduleNotification = useCallback(() => {
    if (!enabled || permission !== 'granted') return;

    const [hours, minutes] = notificationTime.split(':').map(Number);
    const now = new Date();
    const scheduledTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes);

    if (scheduledTime <= now) {
      scheduledTime.setDate(scheduledTime.getDate() + 1);
    }

    const timeUntilNotification = scheduledTime.getTime() - now.getTime();

    setTimeout(() => {
      new Notification(t('app.title'), {
        body: t('settings.notificationTime'),
        icon: '/assets/generated/app-icon.dim_512x512.png',
      });
      // Schedule next day
      scheduleNotification();
    }, timeUntilNotification);
  }, [enabled, permission, notificationTime, t]);

  useEffect(() => {
    if (enabled && permission === 'granted') {
      scheduleNotification();
    }
  }, [enabled, permission, scheduleNotification]);

  return {
    permission,
    requestPermission,
    notificationTime,
    setNotificationTime,
    enabled,
    setEnabled,
  };
}
