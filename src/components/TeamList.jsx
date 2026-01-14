import React from 'react';
import styles from './TeamList.module.css';

function TeamList({ teams }) {
    if (!teams || teams.length === 0) return null;

    // Function to get first 8 players for a team - REMOVED (using embedded players array)

    return (
        <section className={styles.container}>
            <div className={styles.tableWrapper}>
                <table className={styles.teamTable}>
                    <tbody>
                        {/* Team Names Row */}
                        <tr>
                            <th className={styles.rowHeader}>Team</th>
                            {teams.map((team) => (
                                <td key={`name-${team.id}`} className={styles.teamCell}>
                                    {team.name}
                                </td>
                            ))}
                        </tr>

                        {/* Managers Row */}
                        <tr>
                            <th className={styles.rowHeader}>Manager</th>
                            {teams.map((team) => (
                                <td key={`mgr-${team.id}`} className={styles.managerCell}>
                                    {team.manager}
                                </td>
                            ))}
                        </tr>

                        {/* Players Row */}
                        <tr>
                            <th className={styles.rowHeader}>Players</th>
                            {teams.map((team) => {
                                const teamPlayers = team.players || [];
                                return (
                                    <td key={`players-${team.id}`} className={styles.playersCell}>
                                        <ul className={styles.playerList}>
                                            {teamPlayers.map((player, idx) => (
                                                <li key={idx}>{player}</li>
                                            ))}
                                        </ul>
                                    </td>
                                );
                            })}
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default TeamList;
