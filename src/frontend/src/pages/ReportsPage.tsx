import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useGetProfiles, useGetDailyReport, useGetWeeklyReport } from '../hooks/useQueries';
import DailyReport from '../components/DailyReport';
import WeeklyReport from '../components/WeeklyReport';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';

export default function ReportsPage() {
  const { t } = useLanguage();
  const { data: profileNames, isLoading: profilesLoading } = useGetProfiles();
  const [selectedDeity, setSelectedDeity] = useState<string>('');

  const { data: dailyData, isLoading: dailyLoading } = useGetDailyReport(selectedDeity);
  const { data: weeklyTotal, isLoading: weeklyLoading } = useGetWeeklyReport(selectedDeity);

  if (profilesLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 animate-spin text-saffron" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold text-sacred-brown font-serif">
        {t('reports.title')}
      </h2>

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border-4 border-gold space-y-6">
        <div className="space-y-2">
          <Label className="text-sacred-brown font-semibold">{t('reports.selectDeity')}</Label>
          <Select value={selectedDeity} onValueChange={setSelectedDeity}>
            <SelectTrigger className="border-gold/50 focus:border-gold bg-white/90">
              <SelectValue placeholder={t('reports.selectDeity')} />
            </SelectTrigger>
            <SelectContent>
              {profileNames?.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedDeity && (
          <Tabs defaultValue="weekly" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-gold/20">
              <TabsTrigger value="weekly" className="data-[state=active]:bg-saffron data-[state=active]:text-white">
                {t('reports.weekly')}
              </TabsTrigger>
              <TabsTrigger value="daily" className="data-[state=active]:bg-saffron data-[state=active]:text-white">
                {t('reports.daily')}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="weekly" className="mt-6">
              {weeklyLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-saffron" />
                </div>
              ) : (
                <WeeklyReport total={weeklyTotal || BigInt(0)} />
              )}
            </TabsContent>
            <TabsContent value="daily" className="mt-6">
              {dailyLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-saffron" />
                </div>
              ) : (
                <DailyReport data={dailyData || []} />
              )}
            </TabsContent>
          </Tabs>
        )}

        {!selectedDeity && (
          <p className="text-center text-sacred-brown/60 py-12">
            {t('reports.selectDeity')}
          </p>
        )}
      </div>
    </div>
  );
}
