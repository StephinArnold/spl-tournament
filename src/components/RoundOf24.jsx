import React from 'react';
import BracketItem from './BracketItem';
import styles from './RoundOf24.module.css';

function RoundOf24({ teams, matches }) {
    const initialSelectionMatches = [];

    if (teams && teams.length > 0) {
        for (let i = 0; i < teams.length; i += 2) {
            if (i + 1 < teams.length) {
                const teamA = teams[i];
                const teamB = teams[i + 1];

                const actualMatch = matches?.find(m =>
                    (m.ATeamID === teamA.ID && m.BTeamID === teamB.ID) ||
                    (m.ATeamID === teamB.ID && m.BTeamID === teamA.ID)
                );

                initialSelectionMatches.push({
                    ID: actualMatch ? actualMatch.ID : `init-${i}`,
                    TeamA: teamA,
                    TeamB: teamB,
                    Score: actualMatch ? actualMatch.Score : '` - ',
                    Date: actualMatch ? actualMatch.Date : '06/14/2024',
                });
            }
        }
    }

    return (
        <section className={styles.container}>
            <h2 className={styles.heading}>Round of 24 - Initial Matches</h2>
            <ul className={styles.grid}>
                {initialSelectionMatches.map(match => {
                    const scoreParts = match.Score.split('-');
                    const scoreA = scoreParts[0]?.startsWith('`') ? scoreParts[0].slice(1) : scoreParts[0];
                    const scoreB = scoreParts[1] || '';
                    return (
                        <BracketItem
                            key={match.ID}
                            matchID={match.ID}
                            teamA={match.TeamA?.Name}
                            teamB={match.TeamB?.Name}
                            teamAScore={scoreA}
                            teamBScore={scoreB}
                            flagAUrl={match.TeamA?.Flag}
                            flagBUrl={match.TeamB?.Flag}
                            date={match.Date}
                        />
                    );
                })}
            </ul>
        </section>
    );
}

export default RoundOf24;
