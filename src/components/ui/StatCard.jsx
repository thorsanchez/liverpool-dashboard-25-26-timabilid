import { Card } from './Card';

export const StatCard = ({ title, value, subtitle, icon, trend }) => {
  const getTrendColor = () => {
    switch(trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getTrendIcon = () => {
    switch(trend) {
      case 'up': return '↗ ';
      case 'down': return '↘ ';
      default: return '';
    }
  };

  return (
    <Card hover>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center text-white text-sm">
          {icon}
        </div>
        <h3 className="font-semibold text-gray-700 text-lg">{title}</h3>
      </div>
      
      <div className="text-5xl font-bold text-red-600 mb-2">{value}</div>
      
      {subtitle && (
        <p className="text-gray-600 text-sm mb-2">{subtitle}</p>
      )}
      
      {trend && (
        <div className={`text-sm font-medium ${getTrendColor()}`}>
          {getTrendIcon()}trenda {trend}
        </div>
      )}
    </Card>
  );
};