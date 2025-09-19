import {useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import ClubItem from './ClubItem';
import { ClubCardLoader } from '../../loaders';
import { fetchClubs } from '../../../features/clubs';
import { useParams } from 'react-router-dom';


const Clubs = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {clubs:{loading, data}} = useSelector((state: RootState) => state.clubs);
  const {id} = useParams();
  
  
  //Fetch Clubs
  useEffect(() => {
    if(id){
       dispatch(fetchClubs({ activeLeague: id }));
    }
     
  }, [id])

  return (
    <section id='clubs-section' className="container">
      {/* Clubs Container */}
      {loading ? <ClubCardLoader/>
       : 
       <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 items-stretch">
        {data.map((club) => {
          return <ClubItem key={club.id} {...club}/>
        })}
       </div>
      }
    </section>
  )
}

export default Clubs
