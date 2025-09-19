import { type Tab } from "../utils/types"
import { Tabs } from "../components"
import GameHeader from "../components/Game/GameHeader"
import { Outlet } from "react-router-dom"

const Game = () => {

const gameTabs : Tab[] = [
    {name: 'stats', link: 'stats'},
    {name: 'lineups', link: 'lineups'},
    {name: 'events', link: 'events'}
]

  return (
    <>  
      <GameHeader/>
      <Tabs tabData={gameTabs}/>
      <Outlet/>
    </>
  )
}

export default Game
