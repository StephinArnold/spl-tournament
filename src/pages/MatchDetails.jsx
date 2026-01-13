import { Link, useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { csvParser } from '../utils/csvParser';
import styles from './MatchDetails.module.css';
import Loader from '../components/Loader';

function MatchDetails() {
  const [match, setMatch] = useState([]);
  const [teamA, setTeamA] = useState([]);
  const [teamB, setTeamB] = useState([]);
  const [players, setPlayers] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { matchID } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Matches
        const matchesResponse = await fetch('/matches.csv');
        if (!matchesResponse.ok) {
          throw new Error('Failed to fetch matches');
        }
        const matchesData = await matchesResponse.text();
        const parsedMatches = csvParser(matchesData);
        const currentMatch = parsedMatches.find(m => m.ID === matchID);
        setMatch(currentMatch);

        // Teams
        const teamsResponse = await fetch('/teams.csv');
        if (!teamsResponse.ok) {
          throw new Error('Failed to fetch teams');
        }
        const teamsData = await teamsResponse.text();
        const parsedTeams = csvParser(teamsData);
        setTeamA(parsedTeams.find(t => t.ID === currentMatch.ATeamID));
        setTeamB(parsedTeams.find(t => t.ID === currentMatch.BTeamID));

        // Players
        const playersResponse = await fetch('/players.csv');
        if (!playersResponse.ok) {
          throw new Error('Failed to fetch players');
        }
        const playersData = await playersResponse.text();
        const parsedPlayers = csvParser(playersData);
        setPlayers(parsedPlayers);

        // Records
        const recordsResponse = await fetch('/records.csv');
        if (!recordsResponse.ok) {
          throw new Error('Failed to fetch records');
        }
        const recordsData = await recordsResponse.text();
        const parsedRecords = csvParser(recordsData);
        setRecords(parsedRecords);
      } catch (error) {
        console.error('Error:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [matchID]);

  if (error) return <div>Error: {error}</div>;

  const teamAResult = match.Score?.split('')[1];
  const teamBResult = match.Score?.split('')[3];

  if (!match || !teamA || !teamB) return <div>Loading...</div>;

  function transformFullName(fullName) {
    if (fullName.toLowerCase().includes('captain')) {
      return fullName.replace(/captain/gi, 'C');
    }
    return fullName;
  }

  return (
    <>
      {loading && <Loader />}
      <main className={styles.matchMain}>
        <div className={styles.result}>
          <span>
            {teamA.Name} &nbsp; {teamAResult}
          </span>
          <span>:</span>
          <span>
            {teamBResult} &nbsp; {teamB.Name}
          </span>
        </div>

        <section className={styles.teamsDetailsContainer}>
          <div className={styles.teamColumn}>
            <h3>{teamA.Name}</h3>
            <h4 className={styles.managerName}>Manager: {teamA.ManagerFullName}</h4>
            <table className={styles.teamTable}>
              <thead>
                <tr>
                  <th scope='col'>Number</th>
                  <th scope='col'>Name</th>
                </tr>
              </thead>
              <tbody>
                {players
                  .filter(p => p.TeamID === teamA.ID)
                  .sort((a, b) => {
                    const posOrder = { GK: 1, DF: 2, MF: 3, FW: 4 };
                    return posOrder[a.Position] - posOrder[b.Position];
                  })
                  .slice(0, 8)
                  .map(player => {
                    return (
                      <tr key={player.ID}>
                        <td>{player.TeamNumber}</td>
                        <td>{transformFullName(player.FullName)}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

          <div className={styles.teamColumn}>
            <h3>{teamB.Name}</h3>
            <h4 className={styles.managerName}>Manager: {teamB.ManagerFullName}</h4>
            <table className={styles.teamTable}>
              <thead>
                <tr>
                  <th scope='col'>Number</th>
                  <th scope='col'>Name</th>
                </tr>
              </thead>
              <tbody>
                {players
                  .filter(p => p.TeamID === teamB.ID)
                  .sort((a, b) => {
                    const posOrder = { GK: 1, DF: 2, MF: 3, FW: 4 };
                    return posOrder[a.Position] - posOrder[b.Position];
                  })
                  .slice(0, 8)
                  .map(player => {
                    return (
                      <tr key={player.ID}>
                        <td>{player.TeamNumber}</td>
                        <td>{transformFullName(player.FullName)}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </section>

        <button className={styles.btnBack} onClick={() => navigate(-1)}>
          &larr; Back
        </button>
      </main>
    </>
  );
}

export default MatchDetails;
