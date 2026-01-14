import BracketItem from './BracketItem';
import { isValidDate } from '../utils/isValidDate';
import styles from './FinalsBracketView.module.css';

function FinalsBracketView({ matchesWithDetailsForTheFinals, teams, matches }) {

  // Final rounds matches
  const knockoutMatches = matchesWithDetailsForTheFinals.filter(match => {
    if (!isValidDate(match.Date)) {
      console.error(
        `Invalid date format for match ID ${match.ID}: ${match.Date}`
      );
      return false;
    }
    const [month, day] = match.Date.split('/').map(Number);
    return (month === 6 && day >= 29) || month === 7;
  });

  // Final rounds
  const roundOf16Matches = knockoutMatches.slice(0, 8);
  const quarterFinalsMatches = knockoutMatches.slice(8, 12);
  const semiFinalsMatches = knockoutMatches.slice(12, 14);
  const finalMatch = knockoutMatches.slice(14, 15);

  function sortMatchesByOrder(matchesList) {
    if (!matchesList) return [];
    // Sort if matches have Order property
    if (matchesList.every(m => m.Order)) {
      return [...matchesList].sort((a, b) => Number(a.Order) - Number(b.Order));
    }
    return matchesList;
  }

  // Initial Selection (Round of 24)
  const initialSelectionMatches = [];
  if (teams && teams.length > 0) {
    for (let i = 0; i < teams.length; i += 2) {
      if (i + 1 < teams.length) {
        const teamA = teams[i];
        const teamB = teams[i + 1];
        const teamAId = teamA.id || teamA.ID;
        const teamBId = teamB.id || teamB.ID;

        const actualMatch = matches?.find(m => {
          const mTeamA = m.ATeamID || m.teamA;
          const mTeamB = m.BTeamID || m.teamB;
          return (mTeamA === teamAId && mTeamB === teamBId) ||
            (mTeamA === teamBId && mTeamB === teamAId);
        });

        initialSelectionMatches.push({
          ID: actualMatch ? (actualMatch.id || actualMatch.ID) : `init-${i}`,
          TeamA: teamA,
          TeamB: teamB,
          Score: actualMatch ? (actualMatch.Score || actualMatch.score) : '` - ',
          Date: actualMatch ? (actualMatch.Date || actualMatch.date) : '06/14/2024',
        });
      }
    }
  }

  return (
    <div className={styles.finalsContainer}>
      <h2 id='finals' className={styles.finalHeading}>
        Road to the Final
      </h2>
      <div className={styles.bracket}>
        {/* Round of 24 */}
        <article aria-labelledby='round-24'>
          <h2 id='round-24'>Round of 24</h2>
          <ol>
            {initialSelectionMatches.map(match => {
              const scoreVal = match.Score;
              const scoreParts = scoreVal.split('-');
              const scoreA = scoreParts[0]?.startsWith('`') ? scoreParts[0].slice(1) : scoreParts[0];
              const scoreB = scoreParts[1] || '';
              return (
                <BracketItem
                  key={match.ID}
                  matchID={match.ID}
                  teamA={match.TeamA?.name || match.TeamA?.Name}
                  teamB={match.TeamB?.name || match.TeamB?.Name}
                  teamAScore={scoreA}
                  teamBScore={scoreB}
                  flagAUrl={match.TeamA?.flag || match.TeamA?.Flag}
                  flagBUrl={match.TeamB?.flag || match.TeamB?.Flag}
                  date={match.Date}
                />
              );
            })}
          </ol>
        </article>

        {/* Round of 16 */}
        <article aria-labelledby='round-16'>
          <h2 id='round-16'>Round of 16</h2>
          <ol>
            {sortMatchesByOrder(roundOf16Matches).map(match => (
              <BracketItem
                key={match.id || match.ID}
                matchID={match.id || match.ID}
                teamA={match.TeamA?.name || match.TeamA?.Name}
                teamB={match.TeamB?.name || match.TeamB?.Name}
                teamAScore={match.Score.split('-')[0].replace('`', '')}
                teamBScore={match.Score.split('-')[1]}
                flagAUrl={match.TeamA?.flag || match.TeamA?.Flag}
                flagBUrl={match.TeamB?.flag || match.TeamB?.Flag}
                date={match.Date || match.date}
              />
            ))}
          </ol>
        </article>

        {/* Quarter-finals */}
        <article aria-labelledby='quarter-finals'>
          <h2 id='quarter-finals'>Quarter-finals</h2>
          <ol>
            {sortMatchesByOrder(quarterFinalsMatches).map(match => (
              <BracketItem
                key={match.id || match.ID}
                matchID={match.id || match.ID}
                teamA={match.TeamA?.name || match.TeamA?.Name}
                teamB={match.TeamB?.name || match.TeamB?.Name}
                teamAScore={match.Score.split('-')[0].replace('`', '')}
                teamBScore={match.Score.split('-')[1]}
                flagAUrl={match.TeamA?.flag || match.TeamA?.Flag}
                flagBUrl={match.TeamB?.flag || match.TeamB?.Flag}
                date={match.Date || match.date}
              />
            ))}
          </ol>
        </article>

        {/* Semi-finals */}
        <article aria-labelledby='semi-finals'>
          <h2 id='semi-finals'>Semi-finals</h2>
          <ol>
            {sortMatchesByOrder(semiFinalsMatches).map(match => (
              <BracketItem
                key={match.id || match.ID}
                matchID={match.id || match.ID}
                teamA={match.TeamA?.name || match.TeamA?.Name}
                teamB={match.TeamB?.name || match.TeamB?.Name}
                teamAScore={match.Score.split('-')[0].replace('`', '')}
                teamBScore={match.Score.split('-')[1]}
                flagAUrl={match.TeamA?.flag || match.TeamA?.Flag}
                flagBUrl={match.TeamB?.flag || match.TeamB?.Flag}
                date={match.Date || match.date}
              />
            ))}
          </ol>
        </article>

        {/* Final */}
        <article aria-labelledby='final'>
          <h2 id='final'>Final</h2>
          <ol>
            {finalMatch.map(match => (
              <BracketItem
                key={match.id || match.ID}
                matchID={match.id || match.ID}
                teamA={match.TeamA?.name || match.TeamA?.Name}
                teamB={match.TeamB?.name || match.TeamB?.Name}
                teamAScore={match.Score.split('-')[0].replace('`', '')}
                teamBScore={match.Score.split('-')[1]}
                flagAUrl={match.TeamA?.flag || match.TeamA?.Flag}
                flagBUrl={match.TeamB?.flag || match.TeamB?.Flag}
                date={match.Date || match.date}
              />
            ))}
          </ol>
        </article>
      </div>
    </div>
  );
}

export default FinalsBracketView;
