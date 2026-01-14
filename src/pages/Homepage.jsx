import { getMatchDetailsForTheFinals } from '../utils/getMatchDetailsForTheFinals';
import styles from './Homepage.module.css';
import FinalsBracketView from '../components/FinalsBracketView';
import Header from '../components/Header';
import TeamList from '../components/TeamList';
import { TEAMS, MATCHES } from '../data/tournamentData';

function Homepage() {
  const teams = TEAMS;
  const matches = MATCHES;

  const matchesWithDetailsForTheFinals = getMatchDetailsForTheFinals(
    matches,
    teams
  );

  return (
    <>
      <Header />
      <main className={styles.home}>
        <TeamList teams={teams} />

        <FinalsBracketView
          matchesWithDetailsForTheFinals={matchesWithDetailsForTheFinals}
          teams={teams}
          matches={matches}
        />
      </main>
    </>
  );
}

export default Homepage;
