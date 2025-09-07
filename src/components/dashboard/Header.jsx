export const DashboardHeader = () => {
    return (
      <div className="flex justify-between items-center mb-10 pb-6 border-b-3 border-red-600">
        <div>
          <h1 className="text-4xl font-semibold text-gray-900 mb-2">
            Liverpool dash
          </h1>
          <p className="text-gray-600">2024/25 pl timabil</p>
        </div>
        
        <div className="flex items-center gap-3 text-green-600 font-semibold">
          <div className="w-3 h-3 bg-green-600 rounded-full animate-pulse"></div>
          live update
        </div>
      </div>
    );
  };