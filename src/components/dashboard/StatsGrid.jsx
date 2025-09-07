import { StatCard } from '../ui/StatCard';

export const StatsGrid = ({ stats, nextMatch }) => {
  const getOrdinalSuffix = (num) => {
    const suffixes = ['th', 'st', 'nd', 'rd'];
    const value = num % 100;
    return suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <StatCard
        title="League Position"
        value={`${stats.position}${getOrdinalSuffix(stats.position)}`}
        subtitle={`${stats.points} points from ${stats.matchesPlayed} matches`}
        icon="📊"
        trend={stats.position <= 4 ? 'up' : stats.position > 10 ? 'down' : 'neutral'}
      />
      
      <StatCard
        title="Next Fixture"
        value={`vs ${nextMatch?.opponent || 'TBD'}`}
        subtitle={nextMatch?.date ? new Date(nextMatch.date).toLocaleDateString() : 'Date TBD'}
        icon="⚽"
      />
      
      <StatCard
        title="Goals This Season"
        value={stats.goalsFor}
        subtitle={`${stats.goalsAgainst} conceded • +${stats.goalDifference} difference`}
        icon="🥅"
        trend={stats.goalDifference > 5 ? 'up' : stats.goalDifference < 0 ? 'down' : 'neutral'}
      />
    </div>
  );
};