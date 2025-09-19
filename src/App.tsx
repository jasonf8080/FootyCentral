import { createBrowserRouter, RouterProvider, Navigate} from 'react-router-dom';
import { Navbar } from './components';

//Pages
import { Home, Team, Player, Game, PlayerSearch, Error } from './pages';

//Home Outlets
import Clubs from './components/Home/Clubs/Clubs';
import Standings from './components/Home/Standings/Standings';
import Stats from './components/Home/Stats/Stats';

//Team Outlets
import TeamSchedule from './components/Team/TeamSchedule';
import TeamRoster from './components/TeamRoster';

//Player Outlets
import PlayerBio from './components/Player/PlayerBio';
import PlayerCareer from './components/Player/PlayerCareer';


//Game Outlets
import GameLineups from './components/Game/GameLineups';
import GameStats from './components/Game/GameStats';
import GameEvents from './components/Game/GameEvents';

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navigate to="/league/4328" replace />,
      // errorElement: <h1>Boomerang</h1>
    },

    {
      path: "/league/:id",
      element: (
        <>
          <Navbar />
          <Home />
        </>
      ),
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Clubs />,
          errorElement: <Error />,
        },
        {
          path: "standings",
          element: <Standings />,
        },
        {
          path: "stats",
          element: <Stats />,
        },
      ],
    },

    // Team Page
    {
      path: '/team/:id',
      element: (
        <>
          <Navbar />
          <Team /> 
        </>
      ),
      errorElement: <Error />,
      children: [
        {
          path: 'schedule',
          element: <TeamSchedule />,
          errorElement: <Error />,
        },
        {
          path: 'roster',
          element: <TeamRoster/>,
        },
      ],
    },

    // Player Page
    {
      path: '/player/:id',
      element: (
        <>
          <Navbar />
          <Player /> {/* Player page component */}
        </>
      ),
      errorElement: <Error />,
      children: [
        {
          path: 'about',
          element: <PlayerBio />,
          errorElement: <Error />,
        },
        {
          path: 'career',
          element: <PlayerCareer />,
        },
      ],
    },

    // Game Page
    {
      path: '/game/:id',
      element: (
        <>
          <Navbar />
          <Game /> {/* Player page component */}
        </>
      ),
      errorElement: <Error />,
      children: [
        {
          path: 'stats',
          element: <GameStats />,
          errorElement: <Error />,
        },

        {
          path: 'lineups',
          element: <GameLineups />,
        },

        {
          path: 'events',
          element: <GameEvents />,
        },
      ],
    },

    {
      path: '/matchup/:id',
      element: (
        <>
          <Navbar />
          <h1>Matchup</h1>
        </>
      ),
      errorElement: <Error />
    },


    // Search Page
    {
      path: '/search',
      element: (
        <>
          <Navbar />
          <PlayerSearch />
        </>
      ),
      errorElement: <Error />,
    },
  ]);

  return (
    // Render RouterProvider outside the Navbar component
    <RouterProvider router={router} />
  );
}

export default App;
