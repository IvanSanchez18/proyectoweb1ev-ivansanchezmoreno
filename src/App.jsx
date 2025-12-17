import { useEffect, useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import { getTeamsWithStadium, getTeamInformationById, getPlayersByTeamId, getTeamClassification, getCompetitionPositions, getImagesCarousel, getBestStatsPlayers, getColaborators } from './services/apiService';
import './App.scss';

import TableClassificationCard from './components/tableClassificationCard/tableClassificationCard';
import StatsBoxCard from './components/statsBoxCard/statsBoxCard';
import ComparatorCard from './components/comparatorCard/comparatorCard';
import CollaboratorContainer from './components/collaboratorContainer/collaboratorContainer';
import TeamCard from './components_teams/teamCard/teamCard';
import InformationTeam from './components_team_view/information-team/information-team';
import PlayerCard from './components_team_view/player-card/player-card';
import NewsCarousel from './components/newsCarousel/newsCarousel';
import NotFound from './components/notFound/notFound';

import RegisterCard from "./components_auth/register-card/register-card";
import LoginCard from "./components_auth/login-card/login-card";
import AvatarSection from './components_avatar/avatar-section/avatar-section';

function Home() {
  const [classification, setClassification] = useState([]);
  const [competitionPositions, setCompetitionPositions] = useState([]);
  const [carouselData, setCarouselData] = useState([]);
  const [statsPlayers, setStatsPlayers] = useState([]);
  const [colaborators, setColaborators] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getTeamClassification();
      setClassification(data);

      const positions = await getCompetitionPositions();
      setCompetitionPositions(positions);
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getImagesCarousel();
      setCarouselData(data);
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      const stats = await getBestStatsPlayers();
      setStatsPlayers(stats);
    };
    fetchStats();
  }, []);

  useEffect(() => {
    const fetchColaborators = async () => {
      const data = await getColaborators();
      setColaborators(data);
    };
    fetchColaborators();
  }, []);

  return (
    <>
      <NewsCarousel data={carouselData} />
      <div className="container">
        <div className="row row-table">
          <TableClassificationCard teams={classification} competitionPositions={competitionPositions} />
          <div className="col-lg-6 col-md-9 col-sm-12 stats h-100">
            {Array.isArray(statsPlayers) && statsPlayers.map((stat, index) => (
              <StatsBoxCard
                key={index}
                alias={stat.alias}
                description_stat={stat.description_stat}
                stat_number={stat.stat_number}
                nationality={stat.nationality}
                player_image={stat.player_image}
                team_image={stat.team_image}
                flag_image={`https://ivlbixqoumshfchhcwjn.supabase.co/storage/v1/object/public/flags/${stat.nationality.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ñ/g, "n").replace(/\s+/g, "")}.png`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container-comparator">
        <div className="overlay"></div>
        <div className="container h-100">
          <div className="row justify-content-center align-items-stretch h-100 g-4">
            <div className="col-lg-5 col-md-6 col-sm-12 d-flex">
              <ComparatorCard />
            </div>
            <div className="col-lg-5 col-md-6 col-sm-12 d-flex">
              <ComparatorCard />
            </div>
          </div>
        </div>
      </div>
      <div className="container my-5 collaborators-container">
        <div className="row">
          <div className="col-12 text-center">
            <h3>Nuestros Colaboradores</h3>
            <hr />
          </div>
        </div>

        <div className="row justify-content-center text-center">
          {Array.isArray(colaborators) &&
            colaborators.map((colaborator, index) => (
              <CollaboratorContainer
                key={index}
                name={colaborator.name}
                image={colaborator.image_url}
              />
            ))}
        </div>

        <div className="row">
          <div className="col-12 text-center">
            <a href="#" className="see-more">Ver más</a>
          </div>
        </div>
      </div>
    </>
  );
}

function Teams({ data_teams }) {
  return (
    <div className="teams-view">
      {Array.isArray(data_teams) && data_teams.map((team, index) => (
        <Link key={index} to={`/team/${team.id}`} style={{ textDecoration: "none" }}>
          <TeamCard
            name={team.name}
            team_image={team.image_url}
            stadium_render={team.image_url_stadium_render}
            main_color={team.main_color}
            secondary_color={team.secondary_color}
          />
        </Link>
      ))}
    </div>
  );
}

function TeamView() {
  const { id } = useParams();
  const [teamData, setTeamData] = useState(null);
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const fetchTeamData = async () => {
      const team = await getTeamInformationById(id);
      setTeamData(team);
      const playersData = await getPlayersByTeamId(id);
      setPlayers(playersData);
    };
    fetchTeamData();
  }, [id]);

  if (!teamData) return <p>Cargando equipo...</p>;

  return (
    <>
      <InformationTeam {...teamData} />
      <div className="players-view">
        {Array.isArray(players) && players.map((player, index) => (
          <PlayerCard
            key={index}
            name={player.player_name}
            team_name={player.team_name}
            height={player.height}
            weight={player.weight}
            birth_date={player.birth_date}
            nationality={player.nationality}
            player_position={player.position}
            player_image={player.player_image}
            team_image={player.team_image}
            dorsal={player.jersey_number}
            flag_image={`https://ivlbixqoumshfchhcwjn.supabase.co/storage/v1/object/public/flags/${player.nationality.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ñ/g, "n").replace(/\s+/g, "")}.png`}
          />
        ))}
      </div>
    </>
  );
}

function App() {
  const { user, loading, logout } = useAuth();
  const [data_teams, setDataTeams] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const teams = await getTeamsWithStadium();
      setDataTeams(teams);
    };
    fetchData();
  }, []);

  const toggleDropdown = () => setShowDropdown(!showDropdown);
  const closeDropdown = () => setShowDropdown(false);

  return (
    <Router>
      <header>
        <nav className="navbar navbar-expand-lg custom-navbar w-100">
          <div className="container-fluid d-flex align-items-center justify-content-between">
            <button
              className="navbar-toggler btn-hamburger d-lg-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNavbar"
              aria-controls="mainNavbar"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="hamburger-lines"></span>
              <span className="hamburger-lines"></span>
              <span className="hamburger-lines"></span>
            </button>

            <Link className="navbar-brand mx-auto mx-lg-0" to="/">
              <img
                src="../public/images/FueraDelJuego-Logo.png"
                alt="Logo de FueraDelJuego"
                width="50"
                height="50"
              />
            </Link>

            <div className="collapse navbar-collapse justify-content-center" id="mainNavbar">
              <ul className="navbar-nav gap-2">
                <li className="nav-item"><Link className="nav-link" to="/">Tienda</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/">Noticias</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/">Competiciones</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/">Estadísticas</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/">Galería</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/">Entradas</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/">Predicciones</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/teams">Equipos</Link></li>
              </ul>
            </div>

            {loading ? null : user ? (
              <div className="avatar-dropdown ms-lg-auto">
                <img
                  className="avatar"
                  src={user.avatar_url || "..."}
                  alt={user.name || "Usuario"}
                  onClick={toggleDropdown}
                />
                {showDropdown && (
                  <div className="dropdown-menu show">
                    <Link
                      to="/avatar"
                      className="dropdown-item"
                      onClick={closeDropdown}
                    >
                      Cambiar avatar
                    </Link>
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        logout();
                        closeDropdown();
                      }}
                    >
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-login ms-lg-auto">Iniciar sesión</Link>
            )}

          </div>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/teams" element={<Teams data_teams={data_teams} />} />
          <Route path="/team/:id" element={<TeamView />} />
          <Route path="/register" element={<RegisterCard />} />
          <Route path="/login" element={<LoginCard />} />
          <Route path="/avatar" element={<AvatarSection />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <div className="footer-links">
          <Link to="/privacidad">Política de Privacidad</Link>
          <Link to="/terminos">Términos y Condiciones</Link>
          <Link to="/contacto">Contacto</Link>
        </div>
        <p>© 2025 Iván Sánchez Moreno Developer.</p>
      </footer>
    </Router>
  );
}
export default App;