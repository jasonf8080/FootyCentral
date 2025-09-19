import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { GameStatsLoader } from '../loaders'
import GameStatItem from './GameStatItem'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch } from '../../store'
import { RootState } from '../../store'
import { fetchGameStats } from '../../features/game'
import GameStatsHeader from './GameStatsHeader'


const GameStats = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {id} = useParams();
  
  const {gameStats:{loading, data}} = useSelector((state: RootState) => state.game)

//Fetch Game Stats
  useEffect(() => {
    if(id){
      dispatch(fetchGameStats({gameID: id}))
    }
  }, [id])

  
  return (
    <section id='game-stats' className='container -bg--dark-1 rounded-lg'>
      {loading ? <GameStatsLoader/> 
      : 
      <>
        <GameStatsHeader/>
        {data.map((gameStat, index) => {
          return <GameStatItem {...gameStat} index={index} length={data.length}/>
        })}
      </>
    }
    </section>
  )
}

export default GameStats
