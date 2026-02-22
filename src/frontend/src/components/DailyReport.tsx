import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface DailyReportProps {
  data: Array<[bigint, bigint]>;
}

export default function DailyReport({ data }: DailyReportProps) {
  const { t } = useLanguage();

  const sortedData = [...data].sort((a, b) => Number(b[0] - a[0]));

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString();
  };

  return (
    <Card className="bg-white/90 backdrop-blur-sm border-2 border-gold/30">
      <CardHeader>
        <CardTitle className="text-sacred-brown font-serif">{t('reports.daily')}</CardTitle>
      </CardHeader>
      <CardContent>
        {sortedData.length === 0 ? (
          <p className="text-center text-sacred-brown/60 py-8">{t('reports.noPrayers')}</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-sacred-brown font-semibold">{t('reports.date')}</TableHead>
                <TableHead className="text-right text-sacred-brown font-semibold">{t('reports.count')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.map(([timestamp, count], index) => (
                <TableRow key={index}>
                  <TableCell className="text-sacred-brown">{formatDate(timestamp)}</TableCell>
                  <TableCell className="text-right font-bold text-saffron">{count.toString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
