import { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import StandingsHead from './StandingsHead';
import StandingItem from './StandingItem';
import { StandingLoader } from '../../loaders';
import { useDispatch } from 'react-redux';
import { fetchStandings } from '../../../features/clubs';
import { useParams } from 'react-router-dom';


const Standings = () => {
  const dispatch = useDispatch<AppDispatch>()
  const {standings:{loading, data}} = useSelector((state: RootState) => state.clubs);
  const {id} = useParams();
  
  //Fetch Standings
  useEffect(() => {
    if(id){
      dispatch(fetchStandings({activeLeague: id }))
    }
  }, [id])

  return (
    <section id="standings-section" className="container">
       
        {loading ? <StandingLoader/>
         :
         <>
            <div className="standings-container">
                <StandingsHead/>
                {data.map((standing, index) => {
                    return <StandingItem key={standing.id} {...standing} index={index} length={data.length}/>
                })}
             </div>
         </>
        }

    </section>
  )
}

export default Standings
