import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WeeklyReportProps {
  total: bigint;
}

export default function WeeklyReport({ total }: WeeklyReportProps) {
  const { t } = useLanguage();

  return (
    <Card className="bg-gradient-to-br from-saffron-light to-gold-light border-2 border-gold shadow-lg">
      <CardHeader>
        <CardTitle className="text-sacred-brown font-serif">{t('reports.weekly')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center space-y-2">
          <p className="text-sacred-brown/70 font-medium">{t('reports.totalPrayers')}</p>
          <div className="text-6xl font-bold text-saffron drop-shadow-lg">
            {total.toString()}
          </div>
          <p className="text-sacred-brown/70 font-medium">{t('reports.thisWeek')}</p>
        </div>
      </CardContent>
    </Card>
  );
}
