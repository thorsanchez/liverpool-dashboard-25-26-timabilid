'use client';
import { useLiverpoolData } from '../../hooks/useLiverpoolData';
import { DashboardHeader } from './Header';
import { StatsGrid } from './StatsGrid';
import { RecentResults } from './RecentResults';
import { QuickStats } from './QuickStats';

export const DashboardContent = () => {
  const { data, isLoading, error, isRefetching } = useLiverpoolData();

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl p-10 shadow-xl">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
            <p className="text-gray-600">sækja liverpool gögn</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-3xl p-10 shadow-xl">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-red-600 text-lg mb-2">villa</p>
            <p className="text-gray-600">{error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-3xl p-10 shadow-xl">
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-600">ening gögn fundust</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-10 shadow-xl relative">
      {isRefetching && (
        <div className="absolute top-4 right-4 flex items-center gap-2 text-sm text-blue-600">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          update
        </div>
      )}
      
      <DashboardHeader />
      
      <StatsGrid stats={data.seasonStats} nextMatch={data.nextMatch} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RecentResults results={data.recentResults} />
        </div>
        <div>
          <QuickStats stats={data.seasonStats} />
        </div>
      </div>
    </div>
  );
};