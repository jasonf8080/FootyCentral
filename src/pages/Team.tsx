import { useState } from 'react'
import TeamHeader from '../components/Team/TeamHeader';
import {Tabs} from '../components';
import { Outlet } from 'react-router-dom';
import { type Tab } from '../utils/types';

const Team = () => {

  const teamTabs: Tab[] = [
  { name: 'schedule', link: 'schedule' },
  { name: 'roster', link: 'roster' }
  ]

  return (
    <>
      <TeamHeader/>
      <Tabs tabData={teamTabs}  />
      <Outlet/>
    </>
  )
}

export default Team
