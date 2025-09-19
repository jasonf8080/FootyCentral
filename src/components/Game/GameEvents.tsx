import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { EventsLoader } from '../loaders';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { fetchGameEvents } from '../../features/game';
import GameEventItem from './GameEventItem';
import GameEventHeader from './GameEventHeader';

const GameEvents = () => {
    const dispatch = useDispatch<AppDispatch>()
    const {id} = useParams();
    const {gameEvents:{loading, data}} = useSelector((state: RootState) => state.game)
  

//Fetch Game Events
  useEffect(() => {
    if(id){
      dispatch(fetchGameEvents({gameID: id}))
    }
  }, [id])

  return (
    <section id='game-events' className='-bg--dark-1 container rounded-lg'>
      {loading ? <EventsLoader/> :
      <>
      <GameEventHeader/>
      {data.map((gameEvent, index) => {
        return <GameEventItem key={gameEvent.id} {...gameEvent} index={index} gameEvents={data.length}/>
      })}
       </>
      }
    </section>
  )
}

export default GameEvents
