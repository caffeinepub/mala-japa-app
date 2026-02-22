import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Language, type DeityProfile, ExternalBlob } from '../backend';

export function useGetProfiles() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['profiles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProfiles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProfileDetails(deityName: string) {
  const { actor, isFetching } = useActor();

  return useQuery<DeityProfile | null>({
    queryKey: ['profile', deityName],
    queryFn: async () => {
      if (!actor || !deityName) return null;
      try {
        return await actor.getProfileDetails(deityName);
      } catch (error) {
        console.error('Error fetching profile details:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!deityName,
  });
}

export function useCreateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      photo,
      language,
    }: {
      name: string;
      photo: ExternalBlob;
      language: Language;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createProfile(name, photo, language);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
    },
  });
}

export function useIncrementPrayerCount(deityName: string) {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (incrementAmount: number = 1) => {
      if (!actor) throw new Error('Actor not initialized');
      
      // For batched increments, call backend multiple times
      let finalCount = BigInt(0);
      for (let i = 0; i < incrementAmount; i++) {
        finalCount = await actor.incrementPrayerCount(deityName);
      }
      return finalCount;
    },
    onMutate: async (incrementAmount: number = 1) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['dailyReport', deityName] });
      await queryClient.cancelQueries({ queryKey: ['todayCount', deityName] });

      // Snapshot previous values
      const previousDailyReport = queryClient.getQueryData<Array<[bigint, bigint]>>(['dailyReport', deityName]);
      const previousTodayCount = queryClient.getQueryData<number>(['todayCount', deityName]);

      // Optimistically update today's count
      const currentCount = previousTodayCount || 0;
      const newCount = currentCount + incrementAmount;
      queryClient.setQueryData(['todayCount', deityName], newCount);

      // Return context for rollback
      return { previousDailyReport, previousTodayCount };
    },
    onError: (error, _, context) => {
      // Rollback on error
      if (context?.previousTodayCount !== undefined) {
        queryClient.setQueryData(['todayCount', deityName], context.previousTodayCount);
      }
      if (context?.previousDailyReport) {
        queryClient.setQueryData(['dailyReport', deityName], context.previousDailyReport);
      }
      console.error('Failed to increment prayer count:', error);
    },
    onSuccess: () => {
      // Invalidate to get fresh data from backend
      queryClient.invalidateQueries({ queryKey: ['dailyReport', deityName] });
      queryClient.invalidateQueries({ queryKey: ['weeklyReport', deityName] });
      queryClient.invalidateQueries({ queryKey: ['todayCount', deityName] });
    },
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}

export function useGetTodayCount(deityName: string) {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  return useQuery<number>({
    queryKey: ['todayCount', deityName],
    queryFn: async () => {
      if (!actor || !deityName) return 0;
      try {
        const dailyReport = await actor.getDailyReport(deityName);
        if (!dailyReport || dailyReport.length === 0) return 0;
        const sorted = [...dailyReport].sort((a, b) => Number(b[0] - a[0]));
        return Number(sorted[0]?.[1] || 0);
      } catch (error) {
        console.error('Error fetching today count:', error);
        return 0;
      }
    },
    enabled: !!actor && !isFetching && !!deityName,
    staleTime: 0,
    initialData: () => {
      // Try to get initial data from daily report cache
      const dailyReport = queryClient.getQueryData<Array<[bigint, bigint]>>(['dailyReport', deityName]);
      if (!dailyReport || dailyReport.length === 0) return 0;
      const sorted = [...dailyReport].sort((a, b) => Number(b[0] - a[0]));
      return Number(sorted[0]?.[1] || 0);
    },
  });
}

export function useGetDailyReport(deityName: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[bigint, bigint]>>({
    queryKey: ['dailyReport', deityName],
    queryFn: async () => {
      if (!actor || !deityName) return [];
      try {
        return await actor.getDailyReport(deityName);
      } catch (error) {
        console.error('Error fetching daily report:', error);
        return [];
      }
    },
    enabled: !!actor && !isFetching && !!deityName,
  });
}

export function useGetWeeklyReport(deityName: string) {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['weeklyReport', deityName],
    queryFn: async () => {
      if (!actor || !deityName) return BigInt(0);
      try {
        return await actor.getWeeklyReport(deityName);
      } catch (error) {
        console.error('Error fetching weekly report:', error);
        return BigInt(0);
      }
    },
    enabled: !!actor && !isFetching && !!deityName,
  });
}
