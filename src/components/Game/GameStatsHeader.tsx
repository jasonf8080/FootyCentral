import React from 'react'
import { PiSoccerBall } from "react-icons/pi";
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { IoStatsChartOutline } from "react-icons/io5";

const GameStatsHeader = () => {
    const {gameInfo:{data}} = useSelector((state: RootState) => state.game)
  return (
    <header className='grid grid-cols-[1fr,0.5fr,1fr] items-center py-4 text-md md:text-xl rounded-t-lg font-bold'>
        <div className='flex w-full flex-center'>
          <img className='w-[30px] md:w-[50px] h-auto mr-3 md:mr-5' src={data.homeTeam.logo} alt="" />
          <h1 className='hidden md:block'>{data.homeTeam.name}</h1>
          <h1 className='block md:hidden uppercase'>{data.homeTeam.name.slice(0,3)}</h1>
        </div>

        <h1 className='hidden md:block w-full centered'>Summary</h1>
        <span className='block md:hidden w-full flex-center text-2xl'><IoStatsChartOutline/></span>

        <div className='flex w-full flex-center'>
           <h1 className='hidden md:block'>{data.awayTeam.name}</h1>
           <h1 className='block md:hidden uppercase'>{data.awayTeam.name.slice(0,3)}</h1>
          <img  className='w-[30px] md:w-[50px] h-auto ml-3 md:ml-5'  src={data.awayTeam.logo} alt="" />
        </div>

      </header>
  )
}

export default GameStatsHeader
