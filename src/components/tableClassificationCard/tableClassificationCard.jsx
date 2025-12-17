import "./tableClassificationCard.scss"
import { getLegendForPosition } from "../../utils/legendHelper";

function tableClassificationCard({ teams, competitionPositions }) {
    return (
        <table className="col-lg-4 col-sm-12 col-md-9 table-classification-card">
            <thead>
                <tr>
                    <th></th>
                    <th></th>
                    <th>Equipo</th>
                    <th>Pts</th>
                    <th>PJ</th>
                    <th>PG</th>
                    <th>PE</th>
                    <th>PD</th>
                    <th>DG</th>
                </tr>
            </thead>
            <tbody>
                {Array.isArray(teams) &&
                    teams.map((team, index) => {
                        const position = index + 1;
                        const legend = getLegendForPosition(position, competitionPositions);

                        return (
                            <tr key={index}>
                                <td><span className={`legend-box ${legend}`}></span></td>
                                <td>{position}</td>
                                <td className="team-cell">
                                    <img src={team.image_url ?? "../../images/signo-de-interrogacion"} alt={team.abbreviated_name ?? "UID"} />
                                    <span>{team.abbreviated_name ?? "UID"}</span>
                                </td>
                                <td>{team.total_points ?? -1}</td>
                                <td>{team.matches_played ?? -1}</td>
                                <td>{(team.local_wins ?? 0) + (team.away_wins ?? 0)}</td>
                                <td>{(team.local_draws ?? 0) + (team.away_draws ?? 0)}</td>
                                <td>{(team.local_defeats ?? 0) + (team.away_defeats ?? 0)}</td>
                                <td>{team.goal_difference ?? -1}</td>
                            </tr>
                        );
                    })}
            </tbody>
            <tfoot>
                <tr>
                    <td colSpan="10">
                        <div className="table-legend">
                            <div className="legend">
                                <span className="legend-box champions"></span>
                                <span>Champions League</span>
                            </div>
                            <div className="legend">
                                <span className="legend-box europa"></span>
                                <span>Europa League</span>
                            </div>
                            <div className="legend">
                                <span className="legend-box conference"></span>
                                <span>Conference League</span>
                            </div>
                            <div className="legend">
                                <span className="legend-box descenso"></span>
                                <span>Descenso Directo</span>
                            </div>
                        </div>
                    </td>
                </tr>
            </tfoot>
        </table>
    );
}

export default tableClassificationCard;