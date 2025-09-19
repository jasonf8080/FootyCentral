import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../../store'
import LeagueResultItem from './LeagueResultItem'
import { ScheduleLoader } from '../../loaders'
import { fetchResults } from '../../../features/clubs'
import { useParams } from 'react-router-dom'

const LeagueResults = () => {

    const dispatch = useDispatch<AppDispatch>() 
    const {results:{loading, data}} = useSelector((state: RootState) => state.clubs);
    const {id} = useParams();
    
    //Fetch Results
    useEffect(() => {
      if(id){
         dispatch(fetchResults({activeLeague: id }))
      }
    }, [id])


  return (
    <section className='container'>
       <h1 className='section-heading'>Results</h1>

      {/* Results Container */}
      {loading ? <ScheduleLoader/>
        : 
        <>
          <div className="flex max-w-full overflow-scroll pb-4 hide-scroll">
            {data.map((leagueResult) => {
              return (
                <LeagueResultItem key={leagueResult.idEvent} {...leagueResult}/>
              )
            })}
          </div>
        </>
        } 
    </section>
  )
}

export default LeagueResults
