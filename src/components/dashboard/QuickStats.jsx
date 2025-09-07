import { Card } from '../ui/Card';

export const QuickStats = ({ stats }) => {
  const quickStatsData = [
    { label: 'Matches Played', value: stats.matchesPlayed },
    { label: 'Wins', value: stats.wins, color: 'text-green-600' },
    { label: 'Draws', value: stats.draws, color: 'text-yellow-600' },
    { label: 'Losses', value: stats.losses, color: 'text-red-500' },
    { label: 'Goals For', value: stats.goalsFor },
    { label: 'Goals Against', value: stats.goalsAgainst },
    { label: 'Goal Difference', value: stats.goalDifference > 0 ? `+${stats.goalDifference}` : stats.goalDifference, color: stats.goalDifference > 0 ? 'text-green-600' : 'text-red-500' },
  ];

  return (
    <Card>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">timabil stats</h2>
      
      <div className="space-y-0">
        {quickStatsData.map((stat, index) => (
          <div key={index} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
            <span className="text-gray-600 font-medium">{stat.label}</span>
            <span className={`font-bold text-lg ${stat.color || 'text-gray-900'}`}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};