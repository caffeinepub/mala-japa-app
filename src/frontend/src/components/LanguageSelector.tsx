import { useLanguage } from '../contexts/LanguageContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <Select value={language} onValueChange={(value) => setLanguage(value as 'en' | 'hi' | 'gu')}>
      <SelectTrigger className="w-full border-gold/50 focus:border-gold bg-white/90">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en">{t('languages.english')}</SelectItem>
        <SelectItem value="hi">{t('languages.hindi')}</SelectItem>
        <SelectItem value="gu">{t('languages.gujarati')}</SelectItem>
      </SelectContent>
    </Select>
  );
}
