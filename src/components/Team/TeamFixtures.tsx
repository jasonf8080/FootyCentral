import {useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { TeamScheduleLoader } from '../loaders';
import TeamFixtureItem from './TeamFixtureItem';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { fetchTeamFixtures } from '../../features/team';


const TeamFixtures = () => {
   const dispatch = useDispatch<AppDispatch>()
   const {id} = useParams();
   const {teamFixtures:{loading, data}} = useSelector((state: RootState) => state.team)

   useEffect(() => {
    if(id){
      dispatch(fetchTeamFixtures({teamID: id}))
    }
   }, [id])

  return (
    <>
      {loading ? <TeamScheduleLoader/>
      : 
      data.map((teamFixture, index) => {
      return <TeamFixtureItem key={teamFixture.id} {...teamFixture} index={index} length={data.length} />
      })}
   </>
  )
}

export default TeamFixtures


