import { Tabs } from '../components';
import { LeagueHeader } from '../components/Home';
import { LeagueResults } from '../components/Home/Results';
import { Outlet } from 'react-router-dom';
import { Tab } from '../utils/types';

const Home = () => {
  //Home Tabs - Clubs, Standings, Stats
  const homeTabs: Tab[] = [
    {name: 'clubs', link: '.'},
    {name: 'standings', link: 'standings'},
    {name: 'stats', link: 'stats'}
  ]

  return (
    <div>
        <LeagueHeader/>
        <LeagueResults/>
        <Tabs tabData={homeTabs}/>
        <Outlet/> {/* Toggle between Clubs, Standings, Stats Components */}
    </div>
  );
}

export default Home;
