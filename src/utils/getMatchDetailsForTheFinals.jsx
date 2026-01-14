export function getMatchDetailsForTheFinals(matches, teams) {
  const teamMap = {};

  for (let i = 0; i < teams.length; i++) {
    const team = teams[i];
    // Handle both ID and id
    const id = team.ID || team.id;
    if (id) {
      teamMap[id] = team;
    }
  }

  const matchesWithDetails = [];

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    // Handle ATeamID/BTeamID (legacy) or potentially teamA/teamB if we update data
    const aID = match.ATeamID || match.teamA;
    const bID = match.BTeamID || match.teamB;

    const teamA = teamMap[aID] || {};
    const teamB = teamMap[bID] || {};

    matchesWithDetails.push({
      ...match,
      TeamA: teamA,
      TeamB: teamB,
      // Ensure mapped teams have Name property accessible even if source is name
      // Actually components use TeamA.Name or TeamA.name?
      // FinalsBracketView uses TeamA.Name.
      // So I might need to normalize Team object here?
      // Or update FinalsBracketView data access.
      // Normalizing here is cleaner for legacy components.
    });
  }

  return matchesWithDetails;
}
