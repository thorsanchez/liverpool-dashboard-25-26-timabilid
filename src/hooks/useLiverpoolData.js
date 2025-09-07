'use client';
import { useQuery } from '@tanstack/react-query';
import { fetchLiverpoolData } from '../services/soccerdataApi';

export const useLiverpoolData = () => {
  return useQuery({
    queryKey: ['liverpool-dashboard'],
    queryFn: fetchLiverpoolData, 
    refetchInterval: 30000, 
    staleTime: 10000, 
    retry: 1, 
    retryDelay: 2000,
  });
};