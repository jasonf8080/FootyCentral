import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import LineupList from './LineupList';
import { LineupLoader } from '../loaders';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { fetchGameLineups } from '../../features/game';


const GameLineups = () => {
    const dispatch = useDispatch<AppDispatch>()
    const {id} = useParams();
    const {gameLineups:{loading, data}, gameInfo:{data: gameInfo}} = useSelector((state: RootState) => state.game)
    

  //Fetch Game Lineups
  useEffect(() => {
   if(id){
    dispatch(fetchGameLineups({gameID: id}))
   }
  }, [id])

  return (
    <section className="container">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            {loading ? 
            <>
             <LineupLoader/> 
             <LineupLoader/> 
            </>
           : 
            <>
            <LineupList lineups={data.filter((item) => item.isHome === true)} team={gameInfo.homeTeam}/>
            <LineupList lineups={data.filter((item) => item.isHome === false)} team={gameInfo.awayTeam}/> 
            </>
            }
        </div>
    </section>
  )
}

export default GameLineups
