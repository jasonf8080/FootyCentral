import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { TeamScheduleLoader } from '../loaders';
import TeamResultHead from './TeamResultHeader';
import TeamResultItem from './TeamResultItem';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { fetchTeamResults } from '../../features/team';


const TeamResults = () => {
  const {id} = useParams();
  const dispatch = useDispatch<AppDispatch>()

  const {teamResults:{loading, data}} = useSelector((state: RootState) => state.team)
  
 //Fetch Team Results
  useEffect(() => {
    if(id){
      dispatch(fetchTeamResults({teamID: id}))
    }
  }, [id])

  return (
    <>
      <TeamResultHead/>
        {loading ? <TeamScheduleLoader/> :
         data.map((teamResult, index) => {
          return <TeamResultItem key={teamResult.id} {...teamResult} index={index} length={data.length}/>
        })}
    </>
  )
}





export default TeamResults
