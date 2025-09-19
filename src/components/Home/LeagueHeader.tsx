import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { fetchLeagueInfo } from '../../features/clubs';
import type { RootState, AppDispatch } from "../../store";
import { LeagueHeaderLoader } from '../loaders';

const LeagueHeader = () => {
const dispatch = useDispatch<AppDispatch>(); 
 const {league:{loading, data:{name, badge, country}}} = useSelector((state: RootState) => state.clubs);
 const {id} = useParams();
 
 //Fetch League Info
  useEffect(() => {
    if (id) {
      dispatch(fetchLeagueInfo({ activeLeague: id }));
    }
  }, [id]); 


  return (
    <>
    {loading ? <LeagueHeaderLoader/> 
    :
     <section id='league-header' className='relative py-12 md:py-24 bg-[#1a1a1a]'>
      <div className="container flex items-start">
        <div className='flex pl-3'>
           <img src={badge} className='w-[50px] h-[50px] mr-4 md:mr-6' alt="" />
           <div className="translate-y-[-5px]">
                <h1 className="text-2xl sm:text-5xl font-bold mb-1 md:mb-3 uppercase">{name}</h1>
                <p className='text-lg sm:text-2xl'>{country}</p>
           </div>
        </div>
       </div>
    </section>}
    </>
  )
}

export default LeagueHeader
