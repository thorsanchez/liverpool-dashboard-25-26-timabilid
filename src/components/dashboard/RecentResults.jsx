import { Card } from '../ui/Card';
import { MatchResult } from '../ui/MatchResult';

export const RecentResults = ({ results }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short'
    });
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">siðustu results</h2>
      
      <div className="space-y-0">
        {results?.map((match, index) => (
          <div 
            key={match.id || index}
            className="flex justify-between items-center py-4 border-b border-gray-200 last:border-b-0"
          >
            <div className="flex-1">
              <div className="font-medium text-gray-900">
                {match.homeTeam} {match.homeScore}-{match.awayScore} {match.awayTeam}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                {match.competition} • {formatDate(match.date)}
              </div>
            </div>
            
            <MatchResult result={match.result} />
          </div>
        ))}
      </div>
    </Card>
  );
};