const API_BASE = 'https://api.soccerdataapi.com';
const API_KEY = process.env.NEXT_PUBLIC_SOCCER_API_KEY;
const PREMIER_LEAGUE_ID = 228;
const LIVERPOOL_TEAM_ID = 4138;

export const soccerdataService = {
  getPremierLeagueStandings: async () => {
    try {
      console.log('Fetching standings from:', `${API_BASE}/standing/?league_id=${PREMIER_LEAGUE_ID}&auth_token=${API_KEY}`);
      
      const response = await fetch(
        `${API_BASE}/standing/?league_id=${PREMIER_LEAGUE_ID}&auth_token=${API_KEY}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept-Encoding': 'gzip'
          }
        }
      );
      
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const data = await response.json();
      console.log('Standings response structure:', {
        hasStage: !!data.stage,
        stageLength: data.stage?.length,
        hasStandings: !!data.stage?.[0]?.standings,
        standingsLength: data.stage?.[0]?.standings?.length
      });
      
      return data;
    } catch (error) {
      console.error('Error fetching standings:', error);
      throw error;
    }
  },

  getTeamInfo: async () => {
    try {
      const response = await fetch(
        `${API_BASE}/team/?team_id=${LIVERPOOL_TEAM_ID}&auth_token=${API_KEY}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept-Encoding': 'gzip'
          }
        }
      );
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching team info:', error);
      throw error;
    }
  },

  getPremierLeagueMatches: async () => {
    try {
      console.log('Fetching matches...');
      const response = await fetch(
        `${API_BASE}/matches/?league_id=${PREMIER_LEAGUE_ID}&auth_token=${API_KEY}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept-Encoding': 'gzip'
          }
        }
      );
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching matches:', error);
      throw error;
    }
  }
};

export const findLiverpoolInStandings = (standingsData) => {
  // sturcutre fra api
  if (!standingsData?.stage?.[0]?.standings) {
    console.log('Standings structure not found, checking response:', standingsData);
    return null;
  }

  const liverpool = standingsData.stage[0].standings.find(team => 
    team.team_id === LIVERPOOL_TEAM_ID || team.team_name.toLowerCase().includes('liverpool')
  );

  console.log('Liverpool found in standings:', liverpool);
  return liverpool;
};

export const filterLiverpoolMatches = (matchesData) => {
  if (!matchesData || !Array.isArray(matchesData)) return { recent: [], upcoming: [] };

  let allMatches = [];
  matchesData.forEach(league => {
    if (league.stage && Array.isArray(league.stage)) {
      league.stage.forEach(stage => {
        if (stage.matches && Array.isArray(stage.matches)) {
          allMatches = allMatches.concat(stage.matches);
        }
      });
    }
  });

  const liverpoolMatches = allMatches.filter(match => {
    const homeTeamId = match.teams?.home?.id;
    const awayTeamId = match.teams?.away?.id;
    return homeTeamId === LIVERPOOL_TEAM_ID || awayTeamId === LIVERPOOL_TEAM_ID;
  });

  console.log('Liverpool matches found:', liverpoolMatches.length);

  const finishedMatches = liverpoolMatches.filter(match => match.status === 'finished');
  const upcomingMatches = liverpoolMatches.filter(match => match.status !== 'finished');

  return {
    recent: finishedMatches.slice(0, 5),
    upcoming: upcomingMatches.slice(0, 3)
  };
};

export const formatMatch = (match) => {
  const isLiverpoolHome = match.teams?.home?.id === LIVERPOOL_TEAM_ID;
  const homeScore = match.goals?.home_ft_goals >= 0 ? match.goals.home_ft_goals : 0;
  const awayScore = match.goals?.away_ft_goals >= 0 ? match.goals.away_ft_goals : 0;
  
  let result = 'D';
  if (match.status === 'finished' && homeScore !== awayScore) {
    result = isLiverpoolHome ? (homeScore > awayScore ? 'W' : 'L') : (awayScore > homeScore ? 'W' : 'L');
  }

  return {
    id: match.id.toString(),
    homeTeam: match.teams?.home?.name || '',
    awayTeam: match.teams?.away?.name || '',
    homeScore,
    awayScore,
    competition: 'Premier League',
    date: match.date,
    time: match.time,
    status: match.status,
    result
  };
};

export const transformLiverpoolData = (standingsData, teamData, matchesData) => {
  const liverpool = findLiverpoolInStandings(standingsData);
  if (!liverpool) throw new Error('Liverpool not found in standings');

  const { recent, upcoming } = filterLiverpoolMatches(matchesData);
  const recentResults = recent.length > 0 ? recent.map(formatMatch) : [];
  
  const nextMatch = upcoming[0];
  let nextMatchInfo = { opponent: 'TBD', date: 'TBD', venue: 'Anfield', competition: 'Premier League', isHome: true };

  if (nextMatch) {
    const isLiverpoolHome = nextMatch.teams?.home?.id === LIVERPOOL_TEAM_ID;
    const opponent = isLiverpoolHome ? nextMatch.teams?.away?.name : nextMatch.teams?.home?.name;
    
    nextMatchInfo = {
      opponent: opponent || 'TBD',
      date: nextMatch.date,
      time: nextMatch.time,
      venue: isLiverpoolHome ? 'Anfield' : 'Away',
      competition: 'Premier League',
      isHome: isLiverpoolHome
    };
  }

  return {
    nextMatch: nextMatchInfo,
    seasonStats: {
      position: liverpool.position,
      points: liverpool.points,
      matchesPlayed: liverpool.games_played,
      wins: liverpool.wins,
      draws: liverpool.draws,
      losses: liverpool.losses,
      goalsFor: liverpool.goals_for,
      goalsAgainst: liverpool.goals_against,
      goalDifference: liverpool.goals_for - liverpool.goals_against,
    },
    recentResults,
    form: recentResults.slice(0, 5).map(match => match.result),
    teamInfo: {
      name: teamData?.name || 'Liverpool',
      stadium: teamData?.stadium?.name || 'Anfield',
      city: teamData?.stadium?.city || 'Liverpool'
    }
  };
};

export const fetchLiverpoolData = async () => {
  try {
    console.log('Starting to fetch all Liverpool data...');
    
    const [standingsData, teamData, matchesData] = await Promise.all([
      soccerdataService.getPremierLeagueStandings(),
      soccerdataService.getTeamInfo(),
      soccerdataService.getPremierLeagueMatches()
    ]);
    
    const liverpoolData = transformLiverpoolData(standingsData, teamData, matchesData);
    
    console.log('All Liverpool data loaded:', {
      position: liverpoolData.seasonStats.position,
      points: liverpoolData.seasonStats.points,
      nextOpponent: liverpoolData.nextMatch.opponent,
      recentMatchesCount: liverpoolData.recentResults.length
    });
    
    return liverpoolData;
  } catch (error) {
    console.error('Error fetching Liverpool data:', error);
    throw error;
  }
};