import  {useState} from 'react'
import type { Tab } from '../utils/types'
import { Tabs } from '../components'
import PlayerHeader from '../components/Player/PlayerHeader'
import { Outlet } from 'react-router-dom'

const Player = () => {
  //  const [activeTab, setActiveTab] = useState('about')
  const playerTabs: Tab[] = [
    {name: 'about', link: 'about'},
    {name: 'career', link: 'career'}
]
   
  return (
    <>
      <PlayerHeader/>
      <Tabs tabData={playerTabs}/>
      <Outlet/>
    </>
  )
}

export default Player
